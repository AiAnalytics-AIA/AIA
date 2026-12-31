// what a person may paste, and what the page makes of it
import fs from 'fs'; import vm from 'vm'; const src=fs.readFileSync('/tmp/aia/site/js/lab.js','utf8'); const w={AIA_TEXT:{lab:{cols:[],rows:[],cells:[[1]]}}}; w.AIA={T:{lab:{cols:['a'],rows:['r'],cells:[[1]]},lang:0},B:{table:{}},h(){},svg(){},icon(){},mount(){},on(){},t:(a)=>a,tp:p=>p[0],clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),calm:{},cache:new Map(),toast(){}}; const c={window:w,document:{},matchMedia:()=>({matches:false})}; vm.createContext(c); vm.runInContext(src,c); const P=w.AIA.labParse;
const say=(n,s)=>{const r=P(s); console.log(n.padEnd(26), r.fault? 'FAULT '+r.fault : `${r.cols.length}x${r.cells.length} scale ${r.lo}..${r.hi} step ${r.step} cols=${r.cols.join('/')} rows=${r.rows.slice(0,3).join('/')} first=${JSON.stringify(r.cells[0])} left=${r.left}`)};
const row=(n,f)=>Array.from({length:n},(_,i)=>f(i));
say('excel, names both ways', '\tA\tB\tC\tD\tE\r\nr1\t1\t2\t3\t4\t5\r\nr2\t7\t8\t9\t1\t2\r\nr3\t7\t8\t9\t1\t2\r\nr4\t7\t8\t9\t1\t2\r\n');
say('no names', '1\t2\t3\t4\t5\n5\t4\t3\t2\t1\n1\t2\t3\t4\t5\n5\t4\t3\t2\t2');
say('czech csv, decimals', 'Skupina;Alfa;Beta;Gama;Delta;Eta\nRodiny;7,5;8;6,5;3;2\nStudenti;9;8;7;2;1\nSenioři;1;2;3;4;5\nŠkoly;5;5;6;7;8');
say('english csv', 'Group,Alpha,Beta,Gamma,Delta,Eta\nFamilies,7.5,8,6.5,3,2\nStudents,9,8,7,2,1\nSeniors,1,2,3,4,5\nSchools,5,5,6,7,8');
say('percent and gaps', '\tA\tB\tC\tD\tE\nx\t45 %\t20 %\t\t80 %\t10 %\ny\t40 %\t–\t30 %\t70 %\t20 %\nz\t45 %\t20 %\t1 %\t80 %\t10 %\nq\t45 %\t20 %\t99 %\t80 %\t10 %');
say('thousands', '\tA\tB\tC\tD\tE\nx\t1 200\t950\t3 400\t800\t700\ny\t1,250.5\t900\t3 300\t820\t710\nz\t1.250,5\t900\t3 300\t820\t710\nq\t1 100\t900\t3 300\t820\t710');
say('years on top', '\t2021\t2022\t2023\t2024\t2025\nx\t1\t2\t3\t4\t5\ny\t2\t3\t4\t5\t1\nz\t3\t4\t5\t1\t2\nq\t3\t4\t5\t1\t2');
say('an average column blank', '\tA\tB\tC\tD\tE\t\nx\t1\t2\t3\t4\t5\t\ny\t2\t3\t4\t5\t1\t\nz\t3\t4\t5\t1\t2\t\nq\t3\t4\t5\t1\t2\t');
say('spaces', 'x 1 2 3 4 5\ny 2 3 4 5 1\nz 3 4 5 1 2\nq 5 5 5 1 2'); say('three columns', '\tA\tB\tC\nx\t1\t2\t3\ny\t2\t3\t4\nz\t3\t4\t5\nq\t3\t4\t5'); say('one row', '\tA\tB\tC\tD\tE\nx\t1\t2\t3\t4\t5'); say('words only', 'ahoj\nsvěte'); say('empty', ''); say('all the same', '\tA\tB\tC\tD\tE\nx\t3\t3\t3\t3\t3\ny\t3\t3\t3\t3\t3\nz\t3\t3\t3\t3\t3\nq\t3\t3\t3\t3\t3');
say('15 x 70', ['',...row(15,i=>'c'+i)].join('\t')+'\n'+row(70,r=>['r'+r,...row(15,i=>(r*i)%10+1)].join('\t')).join('\n'));
