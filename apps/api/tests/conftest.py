"""API test fixtures.

Each test gets an app with its own database and a provisioned organization,
clients, studies and users at every role, so tests exercise the same
authentication and authorisation path production does.

Authentication uses ``TestIdentityProvider`` with opaque tokens: the Cognito JWT
contract is verified separately in ``test_identity.py`` against real signed
tokens, so tests that merely need *an* authenticated caller do not each pay for
crypto.
"""

from __future__ import annotations

import os
from collections.abc import Callable, Iterator
from dataclasses import dataclass
from typing import Any

import pytest
from aia_core.application.population_double import (
    PopulationDouble,
    PopulationDoubleNames,
    population_double,
)
from aia_core.application.scope import AuthenticatedPrincipal, ScopeResolver
from aia_core.infrastructure.db import create_session_factory
from aia_core.infrastructure.scope_repository import ScopeRepository
from aia_core.infrastructure.tables import Base, ProjectArtifactRow
from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlalchemy import Engine, create_engine, select, text

from aia_api.config import Environment, Settings
from aia_api.main import create_app

API = "/api/v1"


@pytest.fixture
def settings() -> Settings:
    """Test settings: an isolated database and the deterministic identity provider."""
    return Settings(
        env=Environment.TEST,
        database_url=os.environ.get("DATABASE_URL", "sqlite+pysqlite:///:memory:"),
        identity_provider="test",
        log_level="WARNING",
        log_format="console",
    )


def _empty_every_table(engine: Engine) -> None:
    """Delete every row and restart every sequence: an empty schema, as if freshly built.

    Building and dropping the 78-table schema around every test cost about 0.6 s a test
    locally and about 2 s on CI's PostgreSQL, which made the API suite 35 of a pull
    request's 85 minutes. Emptying the tables costs about 0.03 s. A sequence is restarted
    too, so an autoincrement key a test reads starts at 1 as it did on a new schema.
    """
    with engine.begin() as connection:
        for table in reversed(Base.metadata.sorted_tables):
            connection.execute(table.delete())
        if connection.dialect.name == "postgresql":
            sequences = connection.execute(
                text(
                    "SELECT c.oid::regclass::text FROM pg_class c "
                    "JOIN pg_namespace n ON n.oid = c.relnamespace "
                    "WHERE c.relkind = 'S' AND n.nspname = current_schema()"
                )
            ).scalars()
            for sequence in sequences:
                connection.execute(text("SELECT setval(:s, 1, false)"), {"s": sequence})


@pytest.fixture(scope="session", autouse=True)
def _schema_is_dropped_at_the_end() -> Iterator[None]:
    """Leave the database as the suite found it: the schema is dropped once, after the last test."""
    yield
    url = os.environ.get("DATABASE_URL", "")
    if url.startswith("postgresql"):
        engine = create_engine(url)
        try:
            Base.metadata.drop_all(engine)
        finally:
            engine.dispose()


@pytest.fixture
def app(settings: Settings) -> Iterator[FastAPI]:
    """An application over an empty schema.

    The schema is built once and kept: ``create_all`` only creates the tables that are
    missing (all of them on a new in-memory SQLite database, or after a test that dropped
    them itself), and every row is deleted before and after each test.
    """
    application = create_app(settings)
    with TestClient(application):
        engine = application.state.engine
        Base.metadata.create_all(engine)
        _empty_every_table(engine)
        try:
            yield application
        finally:
            _empty_every_table(engine)


@dataclass(frozen=True)
class World:
    """A provisioned organization, two clients, three studies and users at every role.

    Two clients exist deliberately: the isolation tests that matter are the ones
    crossing a client boundary, and a single-client fixture cannot express them.
    """

    organization_id: str
    clients: dict[str, Any]
    studies: dict[str, Any]
    users: dict[str, str]
    tokens: dict[str, str]

    def study_id(self, name: str = "primary") -> str:
        return self.studies[name].study_id

    def client_id(self, name: str = "primary") -> str:
        return self.clients[name].client_id

    def design(
        self, c: Any, content: Any, *, study: str = "primary", source_stage: str = "run"
    ) -> Any:
        """Submit ``content`` as a Design Revision the way the browser does (ADR 0026 d5).

        The working copy is saved as ``content`` first and the design names that working
        revision; a save the caller may not make leaves the design route to refuse it, with the
        status it answers. Returns the design route's response.
        """
        base = f"/api/v1/studies/{self.study_id(study)}"
        number = 1
        if isinstance(content, dict) and content:
            now = c.get(f"{base}/workspace/content")
            current = now.json().get("revision") if now.status_code == 200 else None
            saved = c.put(
                f"{base}/workspace/content", json={"content": content, "base_revision": current}
            )
            if saved.status_code == 200:
                number = saved.json()["revision"]
        return c.post(
            f"{base}/design/revisions",
            json={"content": content, "source_stage": source_stage, "workspace_revision": number},
        )


@pytest.fixture
def world(app: FastAPI) -> World:
    """Provision the scope graph and register a token per user."""
    factory = create_session_factory(app.state.engine)
    provider = app.state.identity_provider

    with factory() as session:
        scope_repo = ScopeRepository(session)
        resolver = ScopeResolver(session)

        org, owner = scope_repo.create_organization(
            slug="aia",
            name="AI Analytics",
            owner_email="owner@art-chain.io",
            owner_name="Owner",
        )
        admin = resolver.organization_context(
            AuthenticatedPrincipal(user_id=owner.user_id, organization_id=org.organization_id)
        )

        primary = scope_repo.create_client(admin, slug="acme", name="Acme Corp")
        other = scope_repo.create_client(admin, slug="globex", name="Globex Inc")

        studies = {
            "primary": scope_repo.create_study(
                admin,
                client_id=primary.client_id,
                slug="brand-2026",
                name="Acme brand",
                budget_usd=500.0,
            ),
            "sibling": scope_repo.create_study(
                admin,
                client_id=primary.client_id,
                slug="pricing-2026",
                name="Acme pricing",
                budget_usd=200.0,
            ),
            "other_client": scope_repo.create_study(
                admin,
                client_id=other.client_id,
                slug="brand-2026",
                name="Globex brand",
                budget_usd=300.0,
            ),
        }

        # ADR 0019: one role. The labels are kept so the tests that name one still
        # read; every one holds the same Researcher grant. They collapse with the grants.
        users = {"owner": owner.user_id}
        for label in ("lead", "researcher", "reviewer", "viewer"):
            member = scope_repo.add_member(admin, email=f"{label}@art-chain.io")
            users[label] = member.user_id

        other_lead = scope_repo.add_member(admin, email="other-lead@art-chain.io")
        users["other_lead"] = other_lead.user_id

        # A member of the organization holding no client grant at all.
        outsider = scope_repo.add_member(admin, email="outsider@art-chain.io")
        users["outsider"] = outsider.user_id

        session.commit()

        # Bind a token per user. The subject matches the email, which is what the
        # provisioned user record was keyed on.
        tokens: dict[str, str] = {}
        for label in users:
            email = (
                "owner@art-chain.io"
                if label == "owner"
                else f"{label.replace('_', '-')}@art-chain.io"
            )
            token = f"token-{label}"
            provider.register(token, subject=email, email=email, display_name=label)
            tokens[label] = token

        return World(
            organization_id=org.organization_id,
            clients={"primary": primary, "other": other},
            studies=studies,
            users=users,
            tokens=tokens,
        )


@pytest.fixture
def client(app: FastAPI) -> Iterator[TestClient]:
    """An unauthenticated client."""
    with TestClient(app) as c:
        yield c


@pytest.fixture
def as_user(app: FastAPI, world: World):
    """Return a factory for clients authenticated as a provisioned user."""

    def build(label: str) -> TestClient:
        c = TestClient(app)
        c.headers.update({"Authorization": f"Bearer {world.tokens[label]}"})
        return c

    return build


@pytest.fixture
def lead(as_user: Any) -> TestClient:
    """A client authenticated as a LEAD on the primary client."""
    return as_user("lead")


@pytest.fixture
def researcher(as_user: Any) -> TestClient:
    """A client authenticated as a RESEARCHER on the primary client."""
    return as_user("researcher")


@pytest.fixture
def reviewer(as_user: Any) -> TestClient:
    """The person once labelled REVIEWER; a Researcher like everyone else (ADR 0019)."""
    return as_user("reviewer")


@pytest.fixture
def viewer(as_user: Any) -> TestClient:
    """The person once labelled VIEWER; a Researcher like everyone else (ADR 0019)."""
    return as_user("viewer")


@pytest.fixture
def other_client_lead(as_user: Any) -> TestClient:
    """A LEAD on a *different* client, for cross-client isolation tests."""
    return as_user("other_lead")


@pytest.fixture
def outsider(as_user: Any) -> TestClient:
    """An organization member with no client grant."""
    return as_user("outsider")


@pytest.fixture
def owner(as_user: Any) -> TestClient:
    """The organization OWNER: may administer, but holds no client grant."""
    return as_user("owner")


@pytest.fixture
def damage_artifact(app: FastAPI) -> Callable[[str, str], None]:
    """Damage an artifact's stored object behind the database's back.

    ``"tampered"`` replaces the bytes, so they no longer match the recorded
    SHA-256; ``"missing"`` deletes the object. The key comes from the artifact's
    row, so this works on whichever store the app was built with.
    """

    def damage(artifact_id: str, how: str) -> None:
        with create_session_factory(app.state.engine)() as session:
            key = session.scalars(
                select(ProjectArtifactRow.storage_key).where(
                    ProjectArtifactRow.artifact_id == artifact_id
                )
            ).one()
        if how == "tampered":
            app.state.artifact_store.put(key, b'{"tampered": true}')
        elif how == "missing":
            app.state.artifact_store.delete(key)
        else:  # pragma: no cover - a typo in a test
            raise ValueError(f"unknown damage {how!r}")

    return damage


@pytest.fixture
def artifact_status(app: FastAPI) -> Callable[[str], str]:
    """The status the database holds for an artifact, read in a session of its own.

    Not through the API: a response can say CORRUPT while the row it came from is
    rolled back, which is exactly what the durable-mark tests are about.
    """

    def read(artifact_id: str) -> str:
        with create_session_factory(app.state.engine)() as session:
            status: str = session.scalars(
                select(ProjectArtifactRow.status).where(
                    ProjectArtifactRow.artifact_id == artifact_id
                )
            ).one()
        return status

    return read


@pytest.fixture
def api_prefix() -> str:
    """The versioned API prefix."""
    return API


@pytest.fixture
def projects_url(world: World):
    """Return a function building the projects URL for a named study.

    Exposed as a fixture rather than an importable helper because the two test
    packages in this repository are both called ``tests``, so relative imports
    between them collide under a single pytest invocation.
    """

    def build(study: str = "primary") -> str:
        return f"{API}/studies/{world.study_id(study)}/projects"

    return build


# --------------------------------------------------------------------------- #
# A fictional LIVE population, for the audience preview (panel-grounded 6c)
# --------------------------------------------------------------------------- #
# The population double (aia_core.application.population_double, RQC10) under this suite's
# names: the sampler's fictional rows (3,000 rows on 400 donors, every quota field) with the
# joint certificate and persona companions, imported and established LIVE through
# PopulationRuntime as an operator would; the previewer over it is what the API composes -- the
# production one reads the v17 contract, which these rows cannot meet.

LIVE = "GROUNDED_LIVE"
_GROUNDED = PopulationDoubleNames(
    contract_id="grounded_population/v1",
    dataset_id="grounded_population",
    live=LIVE,
    static="GROUNDED_STATIC",
    imported_by="importer",
)


@pytest.fixture
def fictional_live(app: FastAPI) -> PopulationDouble:
    """The fictional LIVE population in this app's database."""
    double = population_double(Environment.TEST, names=_GROUNDED)
    with create_session_factory(app.state.engine)() as session:
        double.establish(session)
        session.commit()
    return double
