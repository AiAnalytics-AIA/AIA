"""Deep Research runs of a research Study: freeze, start, read, cancel, and the bundle.

ADR 0017 as amended (plan decisions I-8 and I-9). :meth:`DeepResearchRuns.start`
freezes everything a run depends on -- the Design Revision, the subjects, the brief,
the questionnaire the leakage screen reads, the approved Client Knowledge the Study
may see and the client terms -- into one
:class:`~aia_core.domain.deep_research.contracts.DeepResearchRequest`, and enqueues
the ``deep_research`` graph on the Study's owned design project. From then on a
knowledge approval or a design edit changes nothing about the job. A later pass is a
new run over a new request, and reuses what did not change through its track
fingerprints.

A run is found only through the Study's design project and its type, as research
runs are (ADR 0016): a run of another Study, or of another type, is
:class:`DeepResearchRunNotFound`, whatever its id says. Its bundle and snapshots are
read only through the run.

**Purpose, target and frozen lineage** (ADR 0021). A governed run is started from a
:class:`~aia_core.domain.deep_research.integration.DeepResearchRunSpec`: *why*
(``DESIGN_RESEARCH`` before the methodology freeze, ``INTERPRETATION_RESEARCH`` over
results that exist), *what* (a typed target) and *which immutable state* (the Design
Revision's hash; for interpretation every artifact of the producing research run the
target rests on, pinned by id and SHA256). The spec is the run's identity and is stored
with the run; a design run's engine request inside it, and so every engine fingerprint, is
the one this module froze before ADR 0021. :meth:`freeze_design` is the design-side freeze;
:meth:`freeze_interpretation` the result-side one, whose engine request researches the
target's **mission** (``domain/deep_research/interpretation.py``, plan
``deep-research-web-search.md`` chunk 30): subjects built by code from the pinned
specification and the Design Revision the producing run executed, never from a respondent
number. :meth:`_enqueue`, where every run is created, refuses a spec whose request does not
research its own target (:class:`InterpretationMissionMismatch`), so a run is never labelled
as interpreting a result while researching the design's subjects (OI-88). A run stored before
the contract reads as ``legacy-unversioned``: nothing is back-filled.

**Registered and parked by default.** The API route (``routers/deep_research.py``) calls
this service, and the worker's default registry holds the six executors; the worker
composes a runtime only with ``AIA_DEEP_RESEARCH_ENABLED`` (off on develop), and a run
parks without one. ``deep_research`` is not a ``WORKFLOW_TYPES`` template: the run is
created from the domain's own step graph.

**A study's spend limit asks first** (ADR 0019 gate 2, plan
``deep-research-web-search.md`` chunk 22), as a research run's start does: when the
Study has a limit and a start would create a run, the run's cost ceiling is worked out
here from the frozen request, its preset and the prices the caller states
(:func:`~aia_core.domain.run_cost.deep_research_cost_ceiling`), never taken from the
request. A ceiling at or above the limit needs ``confirm_cost_usd`` to cover it, and
the yes is recorded once, in the approval ledger, with the run; a ceiling that cannot
be worked out is not let by.
"""

from __future__ import annotations

from collections.abc import Callable, Collection, Sequence
from dataclasses import dataclass
from enum import StrEnum
from typing import Any, Final

from pydantic import BaseModel, ConfigDict
from sqlalchemy.orm import Session

from ..domain.client_rules import DataPosture
from ..domain.client_sources import ReadingOutcome, SourceFamily
from ..domain.deep_research.budgets import (
    ROUTE_ALLOWANCES,
    CallKind,
    ResearchMode,
    track_counts,
)
from ..domain.deep_research.bundle import EvidenceBundle
from ..domain.deep_research.contracts import (
    HARNESS_VERSION,
    Channel,
    DeepResearchRequest,
    FrozenKnowledge,
    ResearchSubject,
    SourceSnapshot,
    SubjectKind,
    digest,
    subject_key,
)
from ..domain.deep_research.coverage import CoverageLedger, coverage_ledger
from ..domain.deep_research.integration import (
    AGGREGATE_ARTIFACT,
    DATASET_ARTIFACT,
    LEGACY_UNVERSIONED,
    RUN_SPEC_CONTRACT,
    SPECIFICATION_ARTIFACT,
    AnalysisModuleTarget,
    ArtifactPin,
    DeepResearchProvenance,
    DeepResearchPurpose,
    DeepResearchRunSpec,
    DesignLineage,
    DesignRevisionTarget,
    FrozenLineage,
    InterpretationLineage,
    PurposeSource,
    ResearchTargetRef,
    ResultBatteryObjectTarget,
    ResultQuestionTarget,
    SociomapObjectTarget,
    SociomapRelationshipTarget,
    SociomapTarget,
    run_spec_identity,
    target_node,
)
from ..domain.deep_research.interpretation import (
    InterpretationMissionMismatch,
    MissionTargetInvalid,
    interpretation_mission,
    require_interpretation_mission,
)
from ..domain.deep_research.knowledge_access import (
    ITEM_TEXT_CHARS,
    DocumentReader,
    DocumentText,
    client_terms,
    freeze_knowledge,
)
from ..domain.deep_research.planning import (
    PRESET_TABLE_VERSION,
    brief_digest,
    extract_subjects,
    preset,
    screen_questions,
)
from ..domain.deep_research.settings import (
    EffectiveSettings,
    pin,
    read_pin,
    route_allowances,
)
from ..domain.deep_research.tooling import TOOL_EVENT_KINDS, ToolUsageEvent
from ..domain.deep_research.workflow import DEEP_RESEARCH, deep_research_steps
from ..domain.item_ids import list_ids, with_item_ids
from ..domain.knowledge import KnowledgeItem, KnowledgeKind, source_ref
from ..domain.money import ThresholdVerdict, threshold_verdict
from ..domain.research import phase_of, retryable
from ..domain.run_cost import (
    CeilingUnknown,
    DeepResearchCeiling,
    DeepResearchPrices,
    deep_research_cost_ceiling,
)
from ..domain.scope import Permission, StudyContext
from ..domain.source_proposals import NotExtractable, require_extractable
from ..domain.workflow import StepRunStatus, WorkflowRunStatus
from ..infrastructure.artifact_repository import ArtifactNotFound, ArtifactStatus
from ..infrastructure.client_knowledge_repository import ClientKnowledgeRepository
from ..infrastructure.client_source_repository import ClientSourceRepository, StudySource
from ..infrastructure.deep_research_settings_repository import (
    settings_in_force_for_study,
    test_approval_receipt_for_study,
)
from ..infrastructure.scope_repository import ScopeRepository
from ..infrastructure.storage import ArtifactStore
from ..infrastructure.study_design_repository import StudyDesignRepository
from ..infrastructure.workflow_repository import WorkflowNotFound, WorkflowRepository
from .research import (
    CostCeilingUnknown,
    CostConfirmationRequired,
    ResearchRunNotFound,
    ResearchRuns,
    lift_study_budget_waits,
    research_artifacts,
    resume_runtime_parks,
)
from .workflows import StartedRun

__all__ = [
    "BundleNotReady",
    "DeepResearchQuote",
    "DeepResearchRunNotFound",
    "DeepResearchRunNotRetryable",
    "DeepResearchRuns",
    "FrozenStart",
    "GovernedRecord",
    "InterpretationMissionMismatch",
    "LineageChanged",
    "LiveNotApproved",
    "NothingToResearch",
    "ResearchTargetInvalid",
    "ResearchTargetNotFound",
    "RunNotGoverned",
    "RunSpecCorrupt",
    "StartVerdict",
    "ceiling_metadata",
    "governed_record",
    "run_settings",
    "run_spec_metadata",
]


#: The event type a step's progress (tool journal entries included) is written under.
_PROGRESS_EVENT: Final = "STEP_PROGRESS"
#: Events read per page when the journal is gathered.
_EVENT_PAGE: Final = 2000


class DeepResearchRunNotFound(LookupError):
    """No Deep Research run with this id in the Study in scope."""


class DeepResearchRunNotRetryable(Exception):
    """Only a failed or cancelled run may be started again."""

    def __init__(self, status: WorkflowRunStatus) -> None:
        super().__init__(f"a {status.value} run cannot be retried")
        self.status = status


class NothingToResearch(Exception):
    """The Design Revision holds no research question, goal or tracked object."""


class FocusUnknown(ValueError):
    """A focus names a research question the Design Revision does not hold (``focus_unknown``,
    lead-orchestration LO5a.1, Q45); ``unknown`` names each id."""

    reason: Final = "focus_unknown"

    def __init__(self, unknown: Sequence[str]) -> None:
        super().__init__("the design holds no research question " + ", ".join(unknown))
        self.unknown = tuple(unknown)


def focused_subjects(
    focus: Sequence[str],
) -> Callable[[dict[str, Any], FrozenKnowledge], tuple[ResearchSubject, ...]]:
    """The subjects of a design focused on the research questions ``focus`` names, by the ids the
    design gives them (``item_ids``): only those questions, no object, none of the rest. Every id
    is checked against the revision before anything is built (:class:`FocusUnknown`)."""
    wanted = list(dict.fromkeys(focus))

    def subjects_of(
        content: dict[str, Any], knowledge: FrozenKnowledge
    ) -> tuple[ResearchSubject, ...]:
        plan = with_item_ids(content)[0].get("research_plan")
        plan = plan if isinstance(plan, dict) else {}
        ids = list_ids(plan, "research_questions", "research_question_ids") or []
        unknown = [i for i in wanted if i not in ids]
        if unknown:
            raise FocusUnknown(unknown)
        texts = plan.get("research_questions") or []
        keys = {
            subject_key(SubjectKind.QUESTION, " ".join(str(texts[ids.index(i)]).split()))
            for i in wanted
        }
        return tuple(
            s
            for s in extract_subjects(content, knowledge)
            if s.kind is SubjectKind.QUESTION and s.key in keys
        )

    return subjects_of


class ResearchTargetNotFound(LookupError):
    """The target, or an artifact it rests on, is not this Study's (or does not exist)."""


class ResearchTargetInvalid(ValueError):
    """The target does not fit its purpose, or names something its artifact does not hold."""


class LineageChanged(Exception):
    """A retry would no longer rest on the exact artifacts its run was anchored to."""


class LiveNotApproved(Exception):
    """A run would use a priced live route and its organization has not approved every
    setting live needs (ADR 0022 decision 6). ``missing`` names each key."""

    def __init__(self, missing: Sequence[str], *, kinds: Sequence[str]) -> None:
        super().__init__(
            "Deep Research's live settings are not all approved: " + ", ".join(missing)
        )
        self.missing = tuple(missing)
        self.kinds = tuple(kinds)


class RunSpecCorrupt(ValueError):
    """A stored run spec no longer hashes to the fingerprint stored with it."""


class RunNotGoverned(Exception):
    """A run stored before ADR 0021: it has no purpose, target or lineage to cite."""


class BundleNotReady(Exception):
    """The run has not published a bundle (yet), or what it stored is not one."""

    def __init__(self, message: str, *, status: WorkflowRunStatus | None = None) -> None:
        super().__init__(message)
        self.status = status


class StartVerdict(StrEnum):
    """What a start of a quoted spec would answer, in :meth:`DeepResearchRuns._enqueue`'s order."""

    #: The run exists: a start returns it and spends and asks nothing.
    EXISTS = "exists"
    #: A priced live route with a live setting not approved: 409 ``live_settings_unapproved``.
    LIVE_SETTINGS_UNAPPROVED = "live_settings_unapproved"
    #: A threshold is set and the ceiling cannot be worked out: 409 ``cost_ceiling_unknown``.
    CEILING_UNKNOWN = "ceiling_unknown"
    #: The ceiling reaches the threshold: the start asks for ``confirm_cost_usd`` >= it.
    CONFIRM = "confirm"
    #: No threshold, or the ceiling is below it: the start creates the run.
    START = "start"


@dataclass(frozen=True, slots=True)
class StartAdmission:
    """What a start checks before it creates a run (:meth:`DeepResearchRuns._admit`)."""

    key: str
    existing_run_id: str | None
    in_force: EffectiveSettings
    #: ``None`` only when the caller stated no prices.
    ceiling: DeepResearchCeiling | None
    paid_routes: tuple[CallKind, ...]
    live_missing: tuple[str, ...]
    threshold_usd: float | None

    def verdict(self) -> StartVerdict:
        """The answer a start with no confirmation would give, in :meth:`_enqueue`'s order."""
        if self.existing_run_id is not None:
            return StartVerdict.EXISTS
        if self.live_missing:
            return StartVerdict.LIVE_SETTINGS_UNAPPROVED
        total = None if self.ceiling is None else self.ceiling.total_usd
        verdict = threshold_verdict(total, self.threshold_usd)
        if verdict is ThresholdVerdict.CEILING_UNKNOWN:
            return StartVerdict.CEILING_UNKNOWN
        if verdict is ThresholdVerdict.ASK:
            return StartVerdict.CONFIRM
        return StartVerdict.START


@dataclass(frozen=True, slots=True)
class DeepResearchQuote:
    """A start's price and answer, before it is made (:meth:`DeepResearchRuns.quote`)."""

    purpose: DeepResearchPurpose
    preset: str
    #: The most the run can cost, by kind; ``None`` when no prices were stated.
    ceiling: DeepResearchCeiling | None
    #: The priced live routes the run would use (Brave's search, Common Crawl's index).
    paid_routes: tuple[CallKind, ...]
    #: The live settings those routes still need approved (ADR 0022 decision 6).
    live_missing: tuple[str, ...]
    threshold_usd: float | None
    existing_run_id: str | None
    verdict: StartVerdict
    #: The digest of the settings in force, which the run would pin.
    settings_digest: str
    #: ``WorkflowRepository.budget_position``; ``None`` without ``VIEW_COSTS``.
    budget: dict[str, float] | None


def ceiling_metadata(ceiling: DeepResearchCeiling | None) -> dict[str, Any]:
    """What a new run stores of its ceiling, threshold or not (F-DRL-2).

    ``cost_ceiling_usd`` is the total or ``None`` (a price missing, or no prices stated),
    never 0 for unknown; an unknown one names the kinds whose price is missing.
    """
    if ceiling is None:
        return {
            "cost_ceiling_usd": None,
            "cost_ceiling_unknown": CeilingUnknown.DEEP_RESEARCH_PRICE_MISSING.value,
        }
    out: dict[str, Any] = {
        "cost_ceiling_usd": ceiling.total_usd,
        "cost_ceiling_mode": ceiling.mode.value,
    }
    if ceiling.total_usd is None:
        assert ceiling.unknown is not None
        out["cost_ceiling_unknown"] = ceiling.unknown.value
        out["cost_ceiling_unknown_kinds"] = [k.value for k in ceiling.unknown_kinds]
    return out


@dataclass(frozen=True, slots=True)
class FrozenStart:
    """A Deep Research start frozen and not yet enqueued: the spec, how its purpose was stated,
    the run it retries and the focus it records. What :meth:`DeepResearchRuns.start_frozen`
    enqueues, after the caller has quoted the same spec."""

    spec: DeepResearchRunSpec
    purpose_source: PurposeSource = PurposeSource.EXPLICIT
    retry_of: str | None = None
    focus: tuple[str, ...] = ()


@dataclass(frozen=True, slots=True)
class _StudyDocuments:
    """A DOCUMENT or SOURCE item's file text, as a run enqueued from the study freezes it
    (client-knowledge-lifecycle K8b): its source's row read in the study's scope (one query for
    every item, at enqueue), its size from that row, its reading fetched only when asked and
    verified against the row's hash. Only what may be sent to a model is read
    (``require_extractable``): a DATASET-family source never, nor one without text; a DATASET
    item is not asked. Segments are joined only up to what the item bound can hold."""

    scope: StudyContext
    sources: ClientSourceRepository
    found: dict[str, StudySource]

    @classmethod
    def of(
        cls, scope: StudyContext, sources: ClientSourceRepository, items: Sequence[KnowledgeItem]
    ) -> _StudyDocuments:
        named: dict[str, str] = {}
        for item in items:
            if item.kind not in (KnowledgeKind.DOCUMENT, KnowledgeKind.SOURCE):
                continue
            try:
                ref = source_ref(item.kind, item.content)
            except ValueError:
                continue  # a source id stored before the check: held as it was, never refused
            if ref is not None:
                named[item.item_id] = ref
        rows = sources.for_study(scope, sorted(set(named.values())))
        # What the row already says holds no text is never fetched; the reading, once fetched,
        # is still held to require_extractable.
        return cls(
            scope,
            sources,
            {
                item_id: rows[ref]
                for item_id, ref in named.items()
                if ref in rows
                and rows[ref].family is SourceFamily.DOCUMENT
                and rows[ref].outcome in (ReadingOutcome.READ, ReadingOutcome.PARTIAL)
                and rows[ref].segments > 0
                and rows[ref].reading_sha256 is not None
            },
        )

    def _source(self, item: KnowledgeItem) -> StudySource | None:
        return self.found.get(item.item_id)

    def size(self, item: KnowledgeItem) -> int | None:
        found = self._source(item)
        return found.characters if found is not None else None

    def read(self, item: KnowledgeItem) -> DocumentText | None:
        found = self._source(item)
        if found is None or found.reading_sha256 is None:
            return None
        reading = self.sources.study_reading(
            self.scope, found.source_id, reading_sha256=found.reading_sha256
        )
        if reading is None:
            return None
        try:
            require_extractable(found.family, reading)
        except NotExtractable:
            return None
        parts: list[str] = []
        length = 0
        for segment in reading.segments:
            if length > 2 * ITEM_TEXT_CHARS:
                break
            parts.append(segment.text)
            length += len(segment.text) + 1
        return DocumentText(
            text="\n".join(parts),
            reading_sha256=found.reading_sha256,
            internal=found.internal,
            complete=len(parts) == len(reading.segments),
        )


@dataclass(frozen=True, slots=True)
class DeepResearchRuns:
    """The Deep Research runs of the Study in scope. The caller owns the transaction.

    ``document_store``: where a DOCUMENT or SOURCE item's source reading is read from, so a
    run freezes the file's text and its "Interní dokument" mark (client-knowledge-lifecycle
    K8b); the API passes it only under ``AIA_DEEP_RESEARCH_DOCUMENT_TEXT``. ``None``: no
    document text is read, and the frozen request is the one it always was.
    """

    session: Session
    scope: StudyContext
    document_store: ArtifactStore | None = None

    def _designs(self) -> StudyDesignRepository:
        return StudyDesignRepository(self.session, self.scope)

    def _workflows(self) -> WorkflowRepository:
        return WorkflowRepository(self.session, self.scope)

    # -- freeze and start -------------------------------------------------------

    def spend_limit(self) -> float | None:
        """The study's limit above which starting a run asks for confirmation; ``None``: never."""
        return ScopeRepository(self.session).get_study(self.scope).spend_confirm_usd

    @staticmethod
    def cost_ceiling(
        request: DeepResearchRequest,
        *,
        prices: DeepResearchPrices,
        modes: Collection[ResearchMode] = tuple(ResearchMode),
        settings: EffectiveSettings | None = None,
    ) -> DeepResearchCeiling:
        """The most a run of ``request`` can cost: its preset's bounds, priced.

        ``modes`` are the modes the deployment may research in; every mode, the highest
        ceiling, when the caller does not know the composition's switches. ``settings`` are
        the ones the run pins (ADR 0022): their route allowances bound its calls; ``None``,
        the code's table.
        """
        depth = preset(request.preset)
        return deep_research_cost_ceiling(
            depth,
            track_counts(request, depth),
            prices,
            modes=modes,
            allowances=ROUTE_ALLOWANCES if settings is None else route_allowances(settings),
        )

    def freeze(
        self,
        *,
        design_revision_id: str,
        preset_name: str,
        channels: Sequence[Channel] = (Channel.INTERNAL, Channel.WEB),
        focus: Sequence[str] = (),
        retry_of: str | None = None,
    ) -> DeepResearchRequest:
        """The request a run over this revision would be frozen to. Writes nothing.

        ``focus``: the research questions' ids the run is limited to (Q45); empty, the whole
        design. Raises ``DesignRevisionNotFound`` for a revision that is not this Study's,
        :class:`FocusUnknown` for a focus id the revision does not hold,
        :class:`~aia_core.domain.deep_research.planning.UnknownPreset` for a depth
        that does not exist (there is no default depth, DR-5), and
        :class:`NothingToResearch` for a design with no subject yet.
        """
        return self._frozen_request(
            design_revision_id=design_revision_id,
            preset_name=preset_name,
            channels=channels,
            subjects_of=focused_subjects(focus) if focus else extract_subjects,
            nothing="the design has no research question, goal or tracked object",
            retry_of=retry_of,
        )

    def _frozen_request(
        self,
        *,
        design_revision_id: str,
        preset_name: str,
        channels: Sequence[Channel],
        subjects_of: Callable[[dict[str, Any], FrozenKnowledge], tuple[ResearchSubject, ...]],
        nothing: str,
        retry_of: str | None = None,
    ) -> DeepResearchRequest:
        """The engine request over one revision, with the subjects ``subjects_of`` builds.

        Everything but the subjects -- the brief, the questionnaire the leakage screen
        reads, the Study's approved knowledge and the client terms -- is the revision's,
        whichever purpose the run serves. No subject is :class:`NothingToResearch`.
        """
        depth = preset(preset_name)
        designs = self._designs()
        revision = designs.get(design_revision_id)
        content = designs.content(revision.revision_id)
        # The study's own client's approved knowledge, never another's (ADR 0015):
        # the client comes from the issued scope, not from any argument.
        items = ClientKnowledgeRepository(self.session).for_study(self.scope)
        knowledge = freeze_knowledge(items, self._documents(items))
        subjects = subjects_of(content, knowledge)
        if not subjects:
            raise NothingToResearch(nothing)
        scopes = ScopeRepository(self.session)
        client = scopes.client_of_study(self.scope)
        study = scopes.get_study(self.scope)
        return DeepResearchRequest(
            harness_version=HARNESS_VERSION,
            design_revision_id=revision.revision_id,
            design_revision=revision.revision,
            preset=depth.name,
            channels=tuple(channels),
            brief=brief_digest(content),
            subjects=subjects,
            questionnaire=screen_questions(content),
            knowledge=knowledge,
            client_terms=client_terms(
                identity=[
                    ("client.name", client.name),
                    ("client.slug", client.slug),
                    ("study.name", study.name),
                    ("study.slug", study.slug),
                ],
                knowledge=knowledge,
            ),
            # Harness 3: the approved method settings are part of what the run is, so a
            # changed one is another request, another run, and reuses nothing of the old.
            settings_method=settings_in_force_for_study(self.session, self.scope).approved_method(),
            # ADR 0032 decision 2: the client's posture, in the request a retry re-freezes; a
            # retry keeps its original's, never the client row's now.
            posture="OPEN" if self._posture(retry_of) == DataPosture.OPEN.value else None,
        )

    def _documents(self, items: Sequence[KnowledgeItem]) -> DocumentReader | None:
        """What ``freeze_knowledge`` asks of an item's file text; ``None`` without a document
        store (the switch off)."""
        if self.document_store is None:
            return None
        sources = ClientSourceRepository(self.session, self.document_store)
        return _StudyDocuments.of(self.scope, sources, items)

    def freeze_design(
        self,
        *,
        design_revision_id: str,
        preset_name: str,
        channels: Sequence[Channel] = (Channel.INTERNAL, Channel.WEB),
        title: str | None = None,
        focus: Sequence[str] = (),
        retry_of: str | None = None,
    ) -> DeepResearchRunSpec:
        """The ``DESIGN_RESEARCH`` spec over one Design Revision. Writes nothing.

        The engine request is exactly :meth:`freeze`'s; the target is the revision and the
        lineage its id, number and content hash. Running it changes no design: what it
        finds can only become a proposal a person accepts into a new revision. A ``focus``
        is in the engine request's subjects, so a focused run is a request and a spec of its
        own and never reuses the whole design's run (its tracks still reuse by fingerprint).
        """
        request = self.freeze(
            design_revision_id=design_revision_id,
            preset_name=preset_name,
            channels=channels,
            focus=focus,
            retry_of=retry_of,
        )
        revision = self._designs().get(request.design_revision_id)
        return DeepResearchRunSpec(
            contract_version=RUN_SPEC_CONTRACT,
            purpose=DeepResearchPurpose.DESIGN_RESEARCH,
            target=DesignRevisionTarget(
                kind="DESIGN_REVISION", design_revision_id=revision.revision_id
            ),
            lineage=DesignLineage(
                kind="DESIGN",
                design_revision_id=revision.revision_id,
                design_revision=revision.revision,
                design_content_sha256=revision.content_sha256,
            ),
            engine_request=request,
            title=title,
        )

    def freeze_interpretation(
        self,
        *,
        target: ResearchTargetRef,
        preset_name: str,
        store: ArtifactStore,
        channels: Sequence[Channel] = (Channel.INTERNAL, Channel.WEB),
        title: str | None = None,
        retry_of: str | None = None,
    ) -> DeepResearchRunSpec:
        """The ``INTERPRETATION_RESEARCH`` spec over one result of this Study. Writes nothing.

        The target's research run is found only through this Study
        (:class:`~aia_core.application.research.ResearchRuns`); its ``compile``, ``run`` and
        ``aggregate`` outputs and the target's own artifact are pinned by id and SHA256,
        each read and verified now, and the target's entity must be in the artifact it
        names. The engine request is frozen from the Design Revision that run executed, its
        subjects the target's mission (:func:`~aia_core.domain.deep_research.interpretation.
        interpretation_mission`): built from the pinned specification and that revision,
        never from the aggregate, the analysis or the Sociomap, so no respondent number is
        in a subject. The brief, questionnaire, knowledge and client terms are the
        revision's, as for a design run.

        Raises :class:`ResearchTargetInvalid` for a design target or an entity its
        artifact (or the pinned specification) does not hold, :class:`ResearchTargetNotFound`
        for a run or an artifact that is not this Study's, or not the one the run produced,
        :class:`NothingToResearch` for an empty mission, and lets the store's
        ``IntegrityError`` / ``ObjectNotFound`` through for corrupt bytes (the caller
        commits the ``CORRUPT`` mark, ``artifacts.md`` § Read protocol). Never the latest
        result: exactly the artifact named, or nothing.
        """
        lineage, payloads = self._interpretation_lineage(target, store=store)
        try:
            mission = interpretation_mission(
                target,
                specification=payloads["compile"]["specification"],
                design=self._designs().content(lineage.design.design_revision_id),
            )
        except (MissionTargetInvalid, KeyError, TypeError) as exc:
            raise ResearchTargetInvalid(str(exc)) from exc
        request = self._frozen_request(
            design_revision_id=lineage.design.design_revision_id,
            preset_name=preset_name,
            channels=channels,
            subjects_of=lambda _content, _knowledge: mission,
            nothing=f"{target.kind}: the target's result has nothing to research",
            retry_of=retry_of,
        )
        return DeepResearchRunSpec(
            contract_version=RUN_SPEC_CONTRACT,
            purpose=DeepResearchPurpose.INTERPRETATION_RESEARCH,
            target=target,
            lineage=lineage,
            engine_request=request,
            title=title,
        )

    def _interpretation_lineage(
        self, target: ResearchTargetRef, *, store: ArtifactStore
    ) -> tuple[InterpretationLineage, dict[str, Any]]:
        """The target's lineage, and each pinned node's verified payload by node key."""
        node = target_node(target)
        if node is None:
            raise ResearchTargetInvalid("Interpretation Research targets a result, not a design")
        target_key, target_artifact_id, target_type = node
        assert not isinstance(target, DesignRevisionTarget)
        try:
            run = ResearchRuns(self.session, self.scope).get(target.research_run_id)
        except ResearchRunNotFound as exc:
            raise ResearchTargetNotFound(target.research_run_id) from exc
        steps = {s["node_key"]: s for s in run["steps"]}
        expected = {
            "compile": SPECIFICATION_ARTIFACT,
            "run": DATASET_ARTIFACT,
            "aggregate": AGGREGATE_ARTIFACT,
            target_key: target_type,
        }
        repo = research_artifacts(self.session, self.scope, store)
        pins: list[ArtifactPin] = []
        payloads: dict[str, Any] = {}
        for node_key in sorted(expected):
            step = steps.get(node_key)
            output = (step or {}).get("output") or {}
            artifact_id = output.get("artifact_id")
            if step is None or step["status"] is not StepRunStatus.SUCCEEDED or not artifact_id:
                raise ResearchTargetNotFound(f"the run produced no {node_key} result")
            if node_key == target_key and artifact_id != target_artifact_id:
                # The target names an artifact this run's step did not produce: never
                # reinterpreted as the one it did, whatever is newer.
                raise ResearchTargetNotFound(target_artifact_id)
            try:
                artifact = repo.get(str(artifact_id))
            except ArtifactNotFound as exc:
                raise ResearchTargetNotFound(str(artifact_id)) from exc
            if artifact.artifact_type != expected[node_key]:
                raise ResearchTargetInvalid(f"{artifact_id} is not a {expected[node_key]}")
            if artifact.status is not ArtifactStatus.VALID:
                raise ResearchTargetInvalid(f"{artifact_id} is {artifact.status.value}")
            payloads[node_key] = repo.read_json(artifact.artifact_id)  # verified: SHA256
            pins.append(
                ArtifactPin(
                    node_key=node_key,
                    artifact_id=artifact.artifact_id,
                    artifact_type=artifact.artifact_type,
                    sha256=artifact.sha256,
                )
            )
        _require_entity(target, payloads[target_key])
        revision = self._designs().get(str(run["metadata"]["design_revision_id"]))
        lineage = InterpretationLineage(
            kind="INTERPRETATION",
            research_run_id=run["run_id"],
            design=DesignLineage(
                kind="DESIGN",
                design_revision_id=revision.revision_id,
                design_revision=revision.revision,
                design_content_sha256=revision.content_sha256,
            ),
            artifacts=tuple(pins),
        )
        return lineage, payloads

    def start(
        self,
        *,
        design_revision_id: str,
        preset_name: str,
        channels: Sequence[Channel] = (Channel.INTERNAL, Channel.WEB),
        retry_of: str | None = None,
        prices: DeepResearchPrices | None = None,
        modes: Collection[ResearchMode] = tuple(ResearchMode),
        confirm_cost_usd: float | None = None,
        purpose_source: PurposeSource = PurposeSource.EXPLICIT,
        title: str | None = None,
        focus: Sequence[str] = (),
    ) -> StartedRun:
        """Start ``DESIGN_RESEARCH`` over one Design Revision (:meth:`freeze_design`), on the
        research questions ``focus`` names, or the whole design.

        ``purpose_source`` records how the purpose was stated: the deployed start API
        names none, and a new request through it is Design Research by ADR 0021's
        compatibility rule (``LEGACY_DEFAULT``). It is recorded, never identity.
        """
        self.scope.require(Permission.RUN_WORKFLOW)
        self.scope.require_open_study()
        spec = self.freeze_design(
            design_revision_id=design_revision_id,
            preset_name=preset_name,
            channels=channels,
            title=title,
            focus=focus,
            retry_of=retry_of,
        )
        return self._enqueue(
            spec,
            purpose_source=purpose_source,
            retry_of=retry_of,
            prices=prices,
            modes=modes,
            confirm_cost_usd=confirm_cost_usd,
            focus=focus,
        )

    def start_interpretation(
        self,
        *,
        target: ResearchTargetRef,
        preset_name: str,
        store: ArtifactStore,
        channels: Sequence[Channel] = (Channel.INTERNAL, Channel.WEB),
        retry_of: str | None = None,
        prices: DeepResearchPrices | None = None,
        modes: Collection[ResearchMode] = tuple(ResearchMode),
        confirm_cost_usd: float | None = None,
        title: str | None = None,
    ) -> StartedRun:
        """Start ``INTERPRETATION_RESEARCH`` over one result of this Study.

        The target, its scope, its lineage and its mission are resolved first
        (:meth:`freeze_interpretation`): a target of another Study, a missing entity or a
        corrupt artifact fails there. Then :meth:`_enqueue`, as for a design run: idempotent
        per spec, the study's spend limit, the cost ceiling and the confirmation unchanged.
        """
        self.scope.require(Permission.RUN_WORKFLOW)
        self.scope.require_open_study()
        spec = self.freeze_interpretation(
            target=target,
            preset_name=preset_name,
            store=store,
            channels=channels,
            title=title,
            retry_of=retry_of,
        )
        return self._enqueue(
            spec,
            purpose_source=PurposeSource.EXPLICIT,
            retry_of=retry_of,
            prices=prices,
            modes=modes,
            confirm_cost_usd=confirm_cost_usd,
        )

    def _enqueue(
        self,
        spec: DeepResearchRunSpec,
        *,
        purpose_source: PurposeSource,
        retry_of: str | None,
        prices: DeepResearchPrices | None,
        modes: Collection[ResearchMode],
        confirm_cost_usd: float | None,
        focus: Sequence[str] = (),
    ) -> StartedRun:
        """Enqueue a run of ``spec``, idempotently.

        ``focus``: the research questions a Design Research spec was frozen to, recorded in the
        run's metadata (only when given) so a retry freezes the same focus again; it is in the
        spec's subjects already, and never part of the run's identity beyond them.

        Idempotent per spec: the same purpose, target, lineage and engine request start
        one run, so a double submission gets the run that exists; an approval in between
        is a different engine request and a new run, and so is a different purpose or
        target over the same request. Each step's fingerprint stays the engine request's,
        so the engine's reuse across runs is unchanged.

        The run's cost ceiling is worked out from ``prices`` (the deployment's, never the
        request's) over ``modes`` by :meth:`_admit`, the admission :meth:`quote` reads too,
        and stored with every new run, threshold or not (plan chunk 55, F-DRL-2).
        When the Study has a spend limit and this would create a run, a ceiling at or above
        the limit needs ``confirm_cost_usd`` to cover it
        (:class:`~aia_core.application.research.CostConfirmationRequired` otherwise) and the
        yes is recorded in the approval ledger with the run. No prices, or a price the run
        needs missing, is
        :class:`~aia_core.application.research.CostCeilingUnknown`: not let by. A start
        that finds its run already there spends nothing and asks nothing. When ``prices``
        name a priced live route (``DeepResearchPrices.paid_routes``), a new run needs every
        setting live needs approved in this organization, or :class:`LiveNotApproved`.

        **The one enqueue boundary.** Every run is created here, and a spec whose engine
        request does not research its own purpose's subjects is refused before anything is
        read, priced or written (:class:`InterpretationMissionMismatch`): an
        ``INTERPRETATION_RESEARCH`` request must hold only its target's mission -- never the
        design's subjects under an interpretation label (OI-88) -- and a ``DESIGN_RESEARCH``
        one no interpretation subject. The check reads only the spec.
        """
        require_interpretation_mission(spec)
        request = spec.engine_request
        project_id = self._designs().project_id()
        assert project_id is not None  # a revision exists, so its design project does
        request_fingerprint = request.fingerprint()
        steps = deep_research_steps()
        # The same admission a quote reads (:meth:`quote`): the settings in force now (ADR
        # 0022 decision 4, pinned on the run), the idempotency key, the ceiling, the priced
        # routes and the threshold. An approval after this changes only later runs.
        admission = self._admit(spec, retry_of=retry_of, prices=prices, modes=modes)
        in_force = admission.in_force
        settings_pin = pin(in_force)
        test_approval = test_approval_receipt_for_study(self.session, self.scope)
        key = admission.key
        workflows = self._workflows()
        existing = admission.existing_run_id
        if existing is None and admission.live_missing:
            # ADR 0022 decision 6 (chunk 44): a priced live route needs every live setting
            # approved in this organization; the worker checks the pin again.
            raise LiveNotApproved(
                admission.live_missing, kinds=[k.value for k in admission.paid_routes]
            )
        confirmation: tuple[float, float] | None = None
        ceiling = admission.ceiling
        limit = admission.threshold_usd
        if limit is not None and existing is None:
            if ceiling is None:
                raise CostCeilingUnknown(
                    CeilingUnknown.DEEP_RESEARCH_PRICE_MISSING, limit_usd=limit
                )
            if ceiling.total_usd is None:
                assert ceiling.unknown is not None
                raise CostCeilingUnknown(
                    ceiling.unknown,
                    limit_usd=limit,
                    kinds=tuple(k.value for k in ceiling.unknown_kinds),
                )
            # The confirmation threshold's one rule (domain/money.py; ADR 0019 gate 2); the
            # unknown ceiling is refused above, with the kinds whose price is missing.
            verdict = threshold_verdict(ceiling.total_usd, limit, confirm_cost_usd)
            if verdict is ThresholdVerdict.ASK:
                raise CostConfirmationRequired(ceiling_usd=ceiling.total_usd, limit_usd=limit)
            if verdict is ThresholdVerdict.CONFIRMED:
                confirmation = (ceiling.total_usd, limit)
        run_id = workflows.create_run(
            project_id=project_id,
            project_revision=request.design_revision,
            workflow_type=DEEP_RESEARCH,
            steps=steps,
            idempotency_key=key,
            metadata={
                **({"test_policy_approval": test_approval} if test_approval is not None else {}),
                "design_revision_id": request.design_revision_id,
                "design_revision": request.design_revision,
                "request_fingerprint": request_fingerprint,
                "harness_version": HARNESS_VERSION,
                "preset": request.preset,
                "channels": [c.value for c in request.channels],
                "subjects": len(request.subjects),
                **({"focus": list(focus)} if focus else {}),
                "knowledge_items": len(request.knowledge.items),
                "omitted_knowledge_ids": list(request.knowledge.omitted_ids),
                "preset_table": PRESET_TABLE_VERSION,
                "settings_pin": settings_pin,
                # The client's data posture at enqueue (settings-backends SB7): what the run
                # was started under; a retry keeps the original's, as with its settings.
                "client_posture": (
                    DataPosture.OPEN if request.open_posture else DataPosture.CLASSIFIED
                ).value,
                # ADR 0021: why, what and on which immutable state. The engine request
                # itself is the plan step's input, below.
                **run_spec_metadata(spec, purpose_source=purpose_source),
                # Always stored, threshold or not (F-DRL-2): the most this run can cost, or
                # null with the kinds whose price is missing -- never 0 for unknown.
                **ceiling_metadata(ceiling),
                **({"retry_of": retry_of} if retry_of else {}),
            },
            # Each step's fingerprint is the engine request's: a re-run after a crash is
            # the same work, and the artifacts it stored are found by their own.
            fingerprints={s.node_key: request_fingerprint for s in steps},
            step_inputs={
                "plan": {"request": request.model_dump(mode="json"), "settings": settings_pin}
            },
        )
        if confirmation is not None and existing is None:
            assert confirm_cost_usd is not None
            workflows.record_spend_confirmation(
                run_id,
                ceiling_usd=confirmation[0],
                limit_usd=confirmation[1],
                confirmed_usd=confirm_cost_usd,
            )
        return StartedRun(
            run_id=run_id,
            project_id=project_id,
            project_revision=request.design_revision,
            workflow_type=DEEP_RESEARCH,
            created=existing is None,
            run=workflows.get_run(run_id),
        )

    def _admit(
        self,
        spec: DeepResearchRunSpec,
        *,
        retry_of: str | None,
        prices: DeepResearchPrices | None,
        modes: Collection[ResearchMode],
    ) -> StartAdmission:
        """What :meth:`_enqueue` checks before it creates a run, read without writing.

        The one place a start and a quote are priced (plan chunk 55, DRL-0): the settings in
        force, the run's idempotency key and whether its run exists, the ceiling over
        ``prices`` (always, threshold or not; ``None`` only with no prices), the priced live
        routes and the live settings they still miss, and the study's threshold.
        """
        in_force = settings_in_force_for_study(self.session, self.scope)
        key = f"{DEEP_RESEARCH}:spec:{spec.fingerprint()}"
        if retry_of:
            key += f":retry:{retry_of}"
        existing = self._workflows().find_run_by_idempotency_key(key)
        ceiling: DeepResearchCeiling | None = None
        paid: tuple[CallKind, ...] = ()
        missing: tuple[str, ...] = ()
        if prices is not None:
            ceiling = self.cost_ceiling(
                spec.engine_request, prices=prices, modes=modes, settings=in_force
            )
            paid = prices.paid_routes()
            missing = tuple(in_force.missing_for_live()) if paid else ()
        return StartAdmission(
            key=key,
            existing_run_id=existing,
            in_force=in_force,
            ceiling=ceiling,
            paid_routes=paid,
            live_missing=missing,
            threshold_usd=self.spend_limit(),
        )

    def require_start(self) -> None:
        """What a start requires before anything is frozen or read: ``RUN_WORKFLOW`` and an
        open study (:meth:`start`, :meth:`start_interpretation`). A quote asks it first too, so
        a closed study is refused before any artifact is verified."""
        self.scope.require(Permission.RUN_WORKFLOW)
        self.scope.require_open_study()

    def quote(
        self,
        spec: DeepResearchRunSpec,
        *,
        prices: DeepResearchPrices | None,
        modes: Collection[ResearchMode] = tuple(ResearchMode),
        retry_of: str | None = None,
    ) -> DeepResearchQuote:
        """What starting ``spec`` would cost and what its start would answer. Writes nothing.

        Read from :meth:`_admit`, the admission :meth:`_enqueue` acts on, so a quote and the
        start it describes cannot disagree: the start asks with exactly this ceiling. Nothing
        is reserved, recorded or created. Needs ``RUN_WORKFLOW`` and an open study, as a
        start does. The budget position is shown only to a caller with ``VIEW_COSTS``.
        """
        self.require_start()
        require_interpretation_mission(spec)
        # A retry's run is keyed with the run it retries (``_admit``): quoted under the same key.
        admission = self._admit(spec, retry_of=retry_of, prices=prices, modes=modes)
        budget = (
            self._workflows().budget_position() if self.scope.has(Permission.VIEW_COSTS) else None
        )
        return DeepResearchQuote(
            purpose=spec.purpose,
            preset=spec.engine_request.preset,
            ceiling=admission.ceiling,
            paid_routes=admission.paid_routes,
            live_missing=admission.live_missing,
            threshold_usd=admission.threshold_usd,
            existing_run_id=admission.existing_run_id,
            verdict=admission.verdict(),
            settings_digest=admission.in_force.digest(),
            budget=budget,
        )

    def _posture(self, retry_of: str | None) -> str:
        """The posture a new run pins: a retry's original's, else the client's now (CLASSIFIED
        when never set, never open).

        A retry's is what its original's engine request carried (ADR 0032 decision 2), the
        posture its egress ran under, never the client row now and never the run's metadata
        label: a run frozen before chunk 53 carries none, ran CLASSIFIED, and retries
        CLASSIFIED whatever its client was set to since."""
        if retry_of is not None:
            self.get(retry_of)  # the original is this Study's, or not found
            stored = self._workflows().step_input(retry_of, "plan") or {}
            request = stored.get("request")
            pinned = request.get("posture") if isinstance(request, dict) else None
            return (DataPosture.OPEN if pinned == "OPEN" else DataPosture.CLASSIFIED).value
        return ScopeRepository(self.session).client_posture(self.scope).value

    def retry(
        self,
        run_id: str,
        *,
        prices: DeepResearchPrices | None = None,
        modes: Collection[ResearchMode] = tuple(ResearchMode),
        confirm_cost_usd: float | None = None,
        store: ArtifactStore | None = None,
    ) -> StartedRun:
        """Start a failed or cancelled run again, as a new run linked to it: the spec
        :meth:`retry_spec` freezes, enqueued as :meth:`start_frozen` enqueues it."""
        return self.start_frozen(
            self.retry_spec(run_id, store=store),
            prices=prices,
            modes=modes,
            confirm_cost_usd=confirm_cost_usd,
        )

    def retry_spec(self, run_id: str, *, store: ArtifactStore | None = None) -> FrozenStart:
        """What a retry of ``run_id`` would start, frozen now. Writes nothing.

        Frozen afresh, as before ADR 0021: what changed since -- an approval, a revoked
        item -- is in the new engine request, and what the earlier run stored is found
        by fingerprint, so a track, a snapshot or a verification it completed is not
        bought again. The *target* is never re-chosen: a design run retries over its
        revision, on the focus it recorded. A run stored before ADR 0021 retries as a new
        Design Research run through the legacy rule. An ``INTERPRETATION_RESEARCH`` run
        re-freezes its **stored target** with ``store`` (required for it): the stored lineage
        is resolved first, pin for pin (:meth:`resolve_lineage`), and the fresh freeze's
        lineage must equal it, or the retry is :class:`LineageChanged` and starts nothing. A
        retry can spend again, so its start asks again, as :meth:`start` does. A Lead card
        quotes this spec before it is enqueued (lead-orchestration LO5a.2).
        """
        run = self.get(run_id)
        if not retryable(run["status"]):
            raise DeepResearchRunNotRetryable(run["status"])
        self.require_start()
        metadata = run["metadata"]
        record = governed_record(metadata)
        channels = [Channel(c) for c in metadata["channels"]]
        if record is not None and record.purpose is DeepResearchPurpose.INTERPRETATION_RESEARCH:
            if store is None:
                raise ValueError(
                    "an Interpretation Research retry re-reads its pinned results: "
                    "the artifact store is required"
                )
            self.resolve_lineage(run_id, store=store)  # every pin read and verified, or refused
            spec = self.freeze_interpretation(
                target=record.target,
                preset_name=str(metadata["preset"]),
                store=store,
                channels=channels,
                title=record.title,
                retry_of=run_id,
            )
            if spec.lineage != record.lineage:
                raise LineageChanged(f"{run_id}'s target no longer freezes to its stored lineage")
            return FrozenStart(spec, purpose_source=record.purpose_source, retry_of=run_id)
        # A focused run retries on the same research questions, never the whole design
        # (review of #925): its focus is the one it recorded.
        focus = tuple(str(f) for f in metadata.get("focus") or ())
        spec = self.freeze_design(
            design_revision_id=str(metadata["design_revision_id"]),
            preset_name=str(metadata["preset"]),
            channels=channels,
            title=record.title if record is not None else None,
            focus=focus,
            retry_of=run_id,
        )
        return FrozenStart(
            spec,
            purpose_source=(
                PurposeSource.LEGACY_DEFAULT
                if record is None
                else PurposeSource(str(metadata.get("purpose_source", "EXPLICIT")))
            ),
            retry_of=run_id,
            focus=focus,
        )

    def start_frozen(
        self,
        frozen: FrozenStart,
        *,
        prices: DeepResearchPrices | None = None,
        modes: Collection[ResearchMode] = tuple(ResearchMode),
        confirm_cost_usd: float | None = None,
    ) -> StartedRun:
        """Enqueue exactly the spec ``frozen`` holds, as :meth:`start`,
        :meth:`start_interpretation` and :meth:`retry` do after freezing it: so the spec a
        caller quoted (:meth:`quote`) is the one that runs, never one frozen again
        (lead-orchestration LO5a.2). Needs ``RUN_WORKFLOW`` on an open Study."""
        self.require_start()
        require_interpretation_mission(frozen.spec)
        return self._enqueue(
            frozen.spec,
            purpose_source=frozen.purpose_source,
            retry_of=frozen.retry_of,
            prices=prices,
            modes=modes,
            confirm_cost_usd=confirm_cost_usd,
            focus=frozen.focus,
        )

    def cancel(self, run_id: str, *, reason: str = "researcher") -> WorkflowRunStatus:
        """Cancel a run of this Study. Needs ``CANCEL_WORKFLOW``."""
        self.scope.require(Permission.CANCEL_WORKFLOW)
        self.get(run_id)
        return self._workflows().request_cancel(run_id, reason=reason)

    def resume(self, run_id: str) -> dict[str, Any]:
        """Offer this run's steps parked for the AI runtime to a worker again
        (``application.research.resume_runtime_parks``, which states the rule): a run whose
        plan parked before Deep Research was composed, once it is. The run keeps its frozen
        spec, settings pin and confirmed ceiling; nothing already bought is bought again."""
        run = self.get(run_id)
        resume_runtime_parks(self.session, self.scope, run["steps"])
        return self.get(run_id)

    def lift_budget_wait(self, run_id: str, *, budget_usd: float, note: str = "") -> dict[str, Any]:
        """Raise the study's budget and let every step of this run stopped at the cap go on
        (``application.research.lift_study_budget_waits``). A priced tool call or a model
        request held against the study's budget stops its step in ``AWAITING_BUDGET``; a
        fanned-out run may have several such steps, and one lift lets them all go on, one
        approval in the ledger for the run. The cap stays hard."""
        run = self.get(run_id)
        lift_study_budget_waits(
            self.session, self.scope, run_id, run["steps"], budget_usd=budget_usd, note=note
        )
        return self.get(run_id)

    # -- read -------------------------------------------------------------------

    def get(self, run_id: str) -> dict[str, Any]:
        """One Deep Research run of this Study, in full, with its phase."""
        project_id = self._designs().project_id()
        try:
            run = self._workflows().get_run(run_id)
        except WorkflowNotFound as exc:
            raise DeepResearchRunNotFound(run_id) from exc
        # Scope already confined the run to this Study; the design project and the
        # type confine it to this Study's Deep Research.
        if project_id is None or run["project_id"] != project_id:
            raise DeepResearchRunNotFound(run_id)
        if run["workflow_type"] != DEEP_RESEARCH:
            raise DeepResearchRunNotFound(run_id)
        run["attempted"] = any(s["attempts"] for s in run["steps"])
        run["phase"] = phase_of(run["status"], attempted=run["attempted"])
        run["retryable"] = retryable(run["status"])
        return run

    def runs(
        self, *, limit: int = 20, statuses: Collection[WorkflowRunStatus] | None = None
    ) -> list[dict[str, Any]]:
        """This Study's Deep Research runs, newest first, with their phases; ``statuses`` keeps
        only runs in those states, in the query, before the limit."""
        project_id = self._designs().project_id()
        if project_id is None:
            return []
        runs = self._workflows().list_runs(
            project_id=project_id,
            limit=limit,
            workflow_type=DEEP_RESEARCH,
            statuses=None if statuses is None else tuple(statuses),
        )
        for r in runs:
            r["phase"] = phase_of(r["status"], attempted=r["attempted"])
            r["retryable"] = retryable(r["status"])
        return runs

    def events(self, run_id: str, *, since: int = 0, limit: int = 500) -> list[dict[str, Any]]:
        """The run's append-only events after ``since``: tool calls and counts included."""
        self.get(run_id)
        return self._workflows().events(run_id, since=since, limit=limit)

    def bundle(self, run_id: str, *, store: ArtifactStore) -> EvidenceBundle:
        """The sealed evidence bundle this run published, verified against its seal.

        Raises :class:`BundleNotReady` while the run has not published one, and when
        what it stored no longer hashes to its seal.
        """
        self.scope.require(Permission.VIEW_RESULTS)
        run = self.get(run_id)
        publish = next(s for s in run["steps"] if s["node_key"] == "publish")
        artifact_id = (publish.get("output") or {}).get("artifact_id")
        if not artifact_id:
            raise BundleNotReady("the run has published no bundle", status=run["status"])
        payload = research_artifacts(self.session, self.scope, store).read_json(str(artifact_id))
        bundle = EvidenceBundle.model_validate(payload["bundle"])
        if not bundle.verify():
            raise BundleNotReady("the stored bundle does not hash to its seal")
        if bundle.request_fingerprint != run["metadata"].get("request_fingerprint"):
            raise BundleNotReady("the stored bundle is not this run's request")
        return bundle

    def frozen_request(self, run_id: str, *, store: ArtifactStore) -> DeepResearchRequest:
        """The engine request this run was frozen to, as its plan step stored it.

        Read through the run, as the bundle is: the plan step's artifact, whose request must
        be the one the run was created for (its fingerprint, the run's ``request_fingerprint``).
        What a review composed afterwards needs of it that the bundle does not keep -- the
        client terms -- is read here. Raises :class:`BundleNotReady` while the run has planned
        nothing, and when what it stored is not this run's request.
        """
        self.scope.require(Permission.VIEW_RESULTS)
        run = self.get(run_id)
        plan = next(s for s in run["steps"] if s["node_key"] == "plan")
        artifact_id = (plan.get("output") or {}).get("artifact_id")
        if not artifact_id:
            raise BundleNotReady("the run has planned nothing", status=run["status"])
        payload = research_artifacts(self.session, self.scope, store).read_json(str(artifact_id))
        request = DeepResearchRequest.model_validate(payload["request"])
        if request.fingerprint() != run["metadata"].get("request_fingerprint"):
            raise BundleNotReady("the stored plan is not this run's request")
        return request

    def coverage(self, run_id: str, *, store: ArtifactStore) -> CoverageLedger:
        """What the run looked at: found, opened, refused, set aside, by reason (chunk 47).

        Computed on read from the sealed bundle and the run's own tool journal; nothing
        new is stored and the bundle's seal does not move.
        """
        bundle = self.bundle(run_id, store=store)
        kinds = set(TOOL_EVENT_KINDS.values())
        journal: list[ToolUsageEvent] = []
        since = 0
        while True:
            page = self._workflows().events(run_id, since=since, limit=_EVENT_PAGE)
            journal.extend(
                ToolUsageEvent.model_validate(e["payload"])
                for e in page
                if e["event_type"] == _PROGRESS_EVENT and e["message"] in kinds
            )
            if len(page) < _EVENT_PAGE:
                return coverage_ledger(bundle, journal)
            since = int(page[-1]["event_id"])

    def snapshot(self, run_id: str, snapshot_id: str, *, store: ArtifactStore) -> SourceSnapshot:
        """One source a finding of this run rests on, as it was captured.

        Only a snapshot the run's own bundle lists: a snapshot id from anywhere
        else reads nothing, whatever it names.
        """
        bundle = self.bundle(run_id, store=store)
        ref = next((s for s in bundle.snapshots if s.snapshot_id == snapshot_id), None)
        if ref is None:
            raise DeepResearchRunNotFound(snapshot_id)
        payload = research_artifacts(self.session, self.scope, store).read_json(ref.artifact_id)
        snapshot = SourceSnapshot.model_validate(payload["snapshot"])
        if snapshot.snapshot_id != ref.snapshot_id or snapshot.text_sha256 != ref.text_sha256:
            raise BundleNotReady("the stored snapshot is not the one the bundle cites")
        return snapshot

    # -- purpose, target and lineage (ADR 0021) ----------------------------------

    def provenance(self, run_id: str, *, store: ArtifactStore) -> DeepResearchProvenance:
        """What a governed run's evidence cites: purpose, target, lineage and the bundle.

        The bundle is read and verified against its seal (:meth:`bundle`); the envelope
        names it by its artifact id and the row's SHA256 beside the seal, and changes
        nothing in it. The stored spec's fingerprint is recomputed from what is stored
        and must match. A run stored before ADR 0021 is :class:`RunNotGoverned`.
        """
        run = self.get(run_id)
        record = governed_record(run["metadata"])
        if record is None:
            raise RunNotGoverned(f"{run_id} was started before ADR 0021 ({LEGACY_UNVERSIONED})")
        bundle = self.bundle(run_id, store=store)
        publish = next(s for s in run["steps"] if s["node_key"] == "publish")
        artifact_id = str((publish.get("output") or {})["artifact_id"])
        artifact = research_artifacts(self.session, self.scope, store).get(artifact_id)
        return DeepResearchProvenance(
            contract_version=RUN_SPEC_CONTRACT,
            run_id=run["run_id"],
            purpose=record.purpose,
            target=record.target,
            lineage=record.lineage,
            run_spec_fingerprint=record.run_spec_fingerprint,
            engine_request_fingerprint=record.engine_request_fingerprint,
            evidence_bundle_artifact_id=artifact.artifact_id,
            evidence_bundle_artifact_sha256=artifact.sha256,
            evidence_bundle_seal=bundle.sha256,
        )

    def resolve_lineage(
        self, run_id: str, *, store: ArtifactStore
    ) -> InterpretationLineage | DesignLineage:
        """A governed run's lineage, re-resolved now: every pin read, verified and compared.

        Design lineage: the revision still has the stored number and content hash.
        Interpretation lineage: each pinned artifact is this Study's, ``VALID``, of the
        pinned type, and its bytes still hash to the pinned SHA256. Any difference is
        :class:`LineageChanged`; corrupt bytes raise from the store.
        """
        run = self.get(run_id)
        record = governed_record(run["metadata"])
        if record is None:
            raise RunNotGoverned(f"{run_id} was started before ADR 0021 ({LEGACY_UNVERSIONED})")
        lineage = record.lineage
        design = lineage if isinstance(lineage, DesignLineage) else lineage.design
        revision = self._designs().get(design.design_revision_id)
        if (revision.revision, revision.content_sha256) != (
            design.design_revision,
            design.design_content_sha256,
        ):
            raise LineageChanged(f"{design.design_revision_id} no longer reads as pinned")
        if isinstance(lineage, InterpretationLineage):
            repo = research_artifacts(self.session, self.scope, store)
            for pinned in lineage.artifacts:
                try:
                    artifact = repo.get(pinned.artifact_id)
                except ArtifactNotFound as exc:
                    raise LineageChanged(f"{pinned.artifact_id} is gone") from exc
                if (artifact.artifact_type, artifact.sha256, artifact.status) != (
                    pinned.artifact_type,
                    pinned.sha256,
                    ArtifactStatus.VALID,
                ):
                    raise LineageChanged(f"{pinned.artifact_id} is not the artifact pinned")
                repo.read(pinned.artifact_id)  # its bytes still hash to the pin
        return lineage


def run_settings(metadata: dict[str, Any]) -> EffectiveSettings | None:
    """The settings a run pinned at enqueue, verified; ``None`` for a run enqueued before
    runs pinned them. A pin that does not hash to itself raises
    :class:`~aia_core.domain.deep_research.settings.SettingsPinCorrupt`, never a default."""
    stored = metadata.get("settings_pin")
    return None if stored is None else read_pin(stored)


def run_spec_metadata(
    spec: DeepResearchRunSpec, *, purpose_source: PurposeSource
) -> dict[str, Any]:
    """What a run's metadata holds of its spec (ADR 0021): read back by :func:`governed_record`.

    The engine request is not here: it is the plan step's input, and its fingerprint is
    the metadata's ``request_fingerprint``.
    """
    return {
        "integration_contract": spec.contract_version,
        "purpose": spec.purpose.value,
        "purpose_source": purpose_source.value,
        "target": spec.target.model_dump(mode="json"),
        "lineage": spec.lineage.model_dump(mode="json"),
        "run_spec_fingerprint": spec.fingerprint(),
        **({"title": spec.title} if spec.title is not None else {}),
    }


@dataclass(frozen=True, slots=True)
class GovernedRecord:
    """A governed run's purpose, target and lineage, as stored with the run."""

    purpose: DeepResearchPurpose
    purpose_source: PurposeSource
    target: ResearchTargetRef
    lineage: InterpretationLineage | DesignLineage
    run_spec_fingerprint: str
    engine_request_fingerprint: str
    title: str | None


def governed_record(metadata: dict[str, Any]) -> GovernedRecord | None:
    """The stored purpose, target and lineage of a run; None for a run stored before them.

    The stored run-spec fingerprint is recomputed from the stored parts and the engine
    request's fingerprint; a mismatch is not quietly accepted (:class:`RunSpecCorrupt`).
    """
    if metadata.get("integration_contract") != RUN_SPEC_CONTRACT:
        return None
    spec = _StoredSpec.model_validate(
        {
            "purpose": metadata["purpose"],
            "target": metadata["target"],
            "lineage": metadata["lineage"],
        }
    )
    engine = str(metadata["request_fingerprint"])
    stored = str(metadata["run_spec_fingerprint"])
    recomputed = digest(run_spec_identity(spec.purpose, spec.target, spec.lineage, engine))
    if recomputed != stored:
        raise RunSpecCorrupt("the stored run spec does not hash to its fingerprint")
    title = metadata.get("title")
    return GovernedRecord(
        purpose=spec.purpose,
        purpose_source=PurposeSource(str(metadata.get("purpose_source", "EXPLICIT"))),
        target=spec.target,
        lineage=spec.lineage,
        run_spec_fingerprint=stored,
        engine_request_fingerprint=engine,
        title=str(title) if title is not None else None,
    )


class _StoredSpec(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)

    purpose: DeepResearchPurpose
    target: ResearchTargetRef
    lineage: FrozenLineage


def _require_entity(target: ResearchTargetRef, payload: Any) -> None:
    """The target's entity is in the artifact it names, or the target is refused."""
    try:
        if isinstance(target, ResultQuestionTarget):
            found = target.question_id in payload["aggregate"]["questions"]
        elif isinstance(target, ResultBatteryObjectTarget):
            battery = payload["aggregate"]["batteries"].get(target.battery_id)
            found = battery is not None and target.object_id in battery["objects"]
        elif isinstance(target, AnalysisModuleTarget):
            found = payload["module_id"] == target.module_id.value
        elif isinstance(target, SociomapTarget | SociomapObjectTarget | SociomapRelationshipTarget):
            battery = next(
                (
                    b
                    for b in payload["sociomap"]["batteries"]
                    if b["battery_id"] == target.battery_id
                ),
                None,
            )
            objects = {o["id"] for o in battery["objects"]} if battery is not None else set()
            if isinstance(target, SociomapObjectTarget):
                found = target.object_id in objects
            elif isinstance(target, SociomapRelationshipTarget):
                found = {target.source_object_id, target.target_object_id} <= objects
            else:
                found = battery is not None
        else:
            found = False
    except (KeyError, TypeError, AttributeError) as exc:
        raise ResearchTargetInvalid("the artifact does not have the shape of its type") from exc
    if not found:
        raise ResearchTargetInvalid(f"{target.kind}: the artifact holds no such entity")
