import { humanities, type Row } from './humanities';
import { calculusLevels } from './calculus-course';
import { cryptologyLevels } from './cryptology-course';
import { chemistryLevels } from './chemistry-course';
import { statisticsLevels } from './statistics-course';
import { adhdAutismLevels } from './adhd-autism-course';
import { pythonLevels } from './python-course';
import { cppLevels } from './cpp-course';
import { unixLevels } from './unix-course';
import { linuxLevels } from './linux-course';
import { pharmacologyLevels } from './pharmacology-course';
import { cLevels } from './c-course';
import { javaLevels } from './java-course';
import { javascriptLevels } from './javascript-course';
import { sqlLevels } from './sql-course';
import { rustLevels } from './rust-course';
import { goLevels } from './go-course';
import { courseReadings } from './course-readings';
import { expandTopic } from './lesson-expansion';
import { philosophyContinuation } from './philosophy-continuation';
import { sciences } from './sciences';
import { practical } from './practical';
import { music, musicPractice } from './music-program';
import { russian, russianItems } from './russian-program';
import { fundingProgram } from './funding';
import { attachCoursePacks } from './course-pack';
import { reviewedCoursePacks } from './course-pack-registry';
export type LanguageItem={text:string;latin:string;meaning:string};
export type Topic = {id:string;title:string;explanation:string;example:string;question:string;answer:string;distractor:string;correction:string;practice?:string;russian?:LanguageItem;russianItems?:LanguageItem[];depth?:import('./lesson-depth').LessonDepth;readings?:{title:string;url:string;note:string}[];visual?:{title:string;description:string;steps:string[]};reviewLessonIds?:string[];tips?:import('./lesson-extras').ProfessorTip[];objectives?:string[];selfCheck?:{question:string;answer:string;explanation:string}[];narration?:string};
export type Program = {id:string;title:string;description:string;levels:{title:string;supplemental?:boolean;mature?:boolean;topics:Topic[];unitDefinitions?:{title:string;topicIds:string[];questions:Topic[]}[];assessmentQuestions?:Topic[]}[]};
export type AuthoredLesson = {id:string;title:string;explanation:string;example:string;question:string;answer:string;distractor:string;correction:string;depth:import('./lesson-depth').LessonDepth;readings?:{title:string;url:string;note:string}[];visual?:{title:string;description:string;steps:string[]};tips?:import('./lesson-extras').ProfessorTip[];objectives?:string[];selfCheck?:{question:string;answer:string;explanation:string}[];narration?:string};
/* Programming, systems and pharmacology are authored as lesson modules in the same shape as
   calculus and cryptology. One mapping keeps every module on the same Topic fields, so a
   missing reading or visual can never be silently filled with a placeholder. */
const moduleLevels=(levels:readonly {title:string;lessons:readonly AuthoredLesson[]}[])=>levels.map(level=>({title:level.title,topics:level.lessons.map((lesson):Topic=>({id:lesson.id,title:lesson.title,explanation:lesson.explanation,example:lesson.example,question:lesson.question,answer:lesson.answer,distractor:lesson.distractor,correction:lesson.correction,depth:lesson.depth,readings:lesson.readings,visual:lesson.visual,tips:lesson.tips,objectives:lesson.objectives,selfCheck:lesson.selfCheck,narration:lesson.narration}))}));
const catalog: [string,string,string,string,string][] = [
 ['literature','Literature','Close reading, English-language classics and critical argument.','Reading with evidence','Interpretation and argument'],
 ['russian','Russian','Sound, practical speech and grammar, with an optional strong-language unit.','Sound and first exchanges','Connected speech'],
 ['neuroscience','Neuroscience','Cells and circuits, learning and responsible scientific inference.','Cells to behavior','Learning and interpreting evidence'],
 ['veterinary-science','Veterinary Science','Observation, animal welfare and safe clinical reasoning.','Animal care foundations','Supervised clinical reasoning'],
 ['theology','Theology','Catholic doctrine, Scripture, philosophical inquiry and charitable disagreement.','Sources and foundational concepts','Doctrine and ethical interpretation'],
 ['finance','Finance','Cash flow, risk, investing and independent financial judgment.','Personal financial foundations','Investing and evaluating claims'],
 ['music','Music','Pulse, guitar, keyboard and music production through tiny physical practices.','Pulse, instruments and touch','Coordination and composition'],
 ['skincare','Skincare','Barrier-respecting care, ingredient literacy and professional boundaries.','Gentle care foundations','Evaluation and routine design'],
 ['psychiatry','Psychiatry','Mental-health concepts, contextual assessment and person-centered care.','Clinical concepts','Reasoning, evidence and recovery'],
 ['philosophy','Philosophy','Arguments, knowledge, ethics and rigorous disagreement.','Tools for clear reasoning','Ethics, mind and critical synthesis'],
 ['calculus','Calculus','Limits, derivatives and accumulation built from first principles, with equations to solve at every step.','Rates of change and the derivative','Rules, shape and accumulation'],
 ['cryptology','Cryptology','Secrecy from substitution ciphers to post-quantum encryption, with the mathematics that decides what is breakable and what is safe.','Classical secrecy and the making of modern ciphers','Public keys, attacks and the quantum adversary'],
 ['chemistry','Chemistry','Atoms to organic molecules, measurement at the bench and the chemistry a clinic runs on, built for veterinary practice.','Matter, measurement and reactions','Chemistry in the clinic'],
 ['statistics','Statistics','Describing data honestly, stating uncertainty, judging study design and reading evidence about brains and medicine.','Describing data honestly','Thinking in evidence'],
 ['adhd-autism','Psychiatry: ADHD and Autism','A dedicated psychiatry course on ADHD and autism: recognising both, assessing them honestly, supporting them at home, school and work, and judging what treatments actually deliver.','Foundations, language and recognition','Systems, ethics and advocacy'],
 ['python','Python','Programming from the first line: values, control flow and functions, then objects, modules and working programs, with runnable examples in every lesson.','Values, control flow and functions','Objects, modules and working programs'],
 ['cpp','C++','Modern C++ from the first compile: types, functions and references, then classes, templates and the standard library.','From source to executable','Classes, templates and the standard library'],
 ['unix','Unix','The Unix model and the shell: files, processes, pipes and permissions, then text tools and automation.','The Unix model','Text, tools and automation'],
 ['linux','Linux','How a Linux system works from kernel to userland: boot, filesystems, packages and systemd, then running a real machine.','How Linux works','Running a Linux system'],
 ['pharmacology','Pharmacology','How drugs move through the body and act on it: pharmacokinetics and pharmacodynamics, then system drugs, safety and monitoring.','How drugs move and work','Drugs in practice and safety'],
 ['c','C','The C language that Unix and most operating systems are built in: types, pointers and arrays, then memory management, files and portable programs.','The C language and the memory model','Memory, systems and robust programs'],
 ['java','Java','Java from the JVM up: types, control flow and classes, then interfaces, collections, streams and concurrency.','Java fundamentals and the JVM','Objects, collections and the Java library'],
 ['javascript','JavaScript','The language of the browser: values, functions and the DOM, then events, promises, fetch and a small web app.','JavaScript on the web and in Node','Applications, async and the browser'],
 ['sql','SQL','Querying and designing relational databases: SELECT, joins and aggregates, then schema design, transactions and window functions.','Querying relational data','Design, changes and real schemas'],
 ['rust','Rust','Systems programming with ownership and safety: borrowing, structs and enums, then traits, lifetimes, smart pointers and async.','Rust\'s core ideas','Traits, lifetimes and real programs'],
 ['go','Go','Go from the toolchain up: packages, interfaces and slices, then goroutines, channels, HTTP services and testing.','Go\'s foundations','Concurrency, services and testing'],
];
const rows:Record<string,Row[]>={...humanities,...sciences,...practical,music,russian};
export const programs:Program[]=catalog.map(([id,title,description,first,second])=>{
/* Calculus is authored as its own module rather than as seven-field tuples, because
   each lesson carries a depth set and a note set and a tuple cannot say so. Its
   levels are already grouped, so it skips the slice-by-twenty construction below. */
 if(id==='cryptology')return {id,title,description,levels:cryptologyLevels.map(level=>({title:level.title,topics:level.lessons.map((lesson):Topic=>({
  id:lesson.id,title:lesson.title,explanation:lesson.explanation,example:lesson.example,
  question:lesson.question,answer:lesson.answer,distractor:lesson.distractor,correction:lesson.correction,
  depth:lesson.depth,readings:lesson.readings,visual:lesson.visual,tips:lesson.tips
 }))}))};
 if(id==='calculus')return {id,title,description,levels:calculusLevels.map(level=>({title:level.title,topics:level.lessons.map((lesson):Topic=>({
  id:lesson.id,title:lesson.title,explanation:lesson.explanation,example:lesson.example,
  question:lesson.question,answer:lesson.answer,distractor:lesson.distractor,correction:lesson.correction,
  depth:lesson.depth,readings:lesson.readings,visual:lesson.visual,tips:lesson.tips
 }))}))};
/* Chemistry and Statistics are authored as their own modules in seven levels each, the
   same way Calculus and Cryptology are, so their lessons carry the full depth set and
   an authored tip set rather than being sliced out of the tuple tables above. */
 if(id==='chemistry')return {id,title,description,levels:chemistryLevels.map(level=>({title:level.title,topics:level.topics.map((lesson):Topic=>({
  id:lesson.id,title:lesson.title,explanation:lesson.explanation,example:lesson.example,
  question:lesson.question,answer:lesson.answer,distractor:lesson.distractor,correction:lesson.correction,
  depth:lesson.depth,readings:courseReadings[`chemistry/${lesson.id}`],tips:lesson.tips
 }))}))};
 if(id==='adhd-autism')return {id,title,description,levels:adhdAutismLevels.map(level=>({title:level.title,topics:level.topics.map((lesson):Topic=>({
  id:lesson.id,title:lesson.title,explanation:lesson.explanation,example:lesson.example,
  question:lesson.question,answer:lesson.answer,distractor:lesson.distractor,correction:lesson.correction,
  depth:lesson.depth,readings:courseReadings[`adhd-autism/${lesson.id}`],tips:lesson.tips
 }))}))};
 if(id==='statistics')return {id,title,description,levels:statisticsLevels.map(level=>({title:level.title,topics:level.topics.map((lesson):Topic=>({
  id:lesson.id,title:lesson.title,explanation:lesson.explanation,example:lesson.example,
  question:lesson.question,answer:lesson.answer,distractor:lesson.distractor,correction:lesson.correction,
  depth:lesson.depth,readings:courseReadings[`statistics/${lesson.id}`],tips:lesson.tips
 }))}))};
/* Programming, systems and pharmacology are authored lesson modules in the same shape as
   Calculus and Cryptology: two levels of ten, each lesson with depth, readings, a study
   sequence and professor notes written alongside it. */
 if(id==='python')return {id,title,description,levels:moduleLevels(pythonLevels)};
 if(id==='cpp')return {id,title,description,levels:moduleLevels(cppLevels)};
 if(id==='unix')return {id,title,description,levels:moduleLevels(unixLevels)};
 if(id==='linux')return {id,title,description,levels:moduleLevels(linuxLevels)};
 if(id==='pharmacology')return {id,title,description,levels:moduleLevels(pharmacologyLevels)};
 if(id==='c')return {id,title,description,levels:moduleLevels(cLevels)};
 if(id==='java')return {id,title,description,levels:moduleLevels(javaLevels)};
 if(id==='javascript')return {id,title,description,levels:moduleLevels(javascriptLevels)};
 if(id==='sql')return {id,title,description,levels:moduleLevels(sqlLevels)};
 if(id==='rust')return {id,title,description,levels:moduleLevels(rustLevels)};
 if(id==='go')return {id,title,description,levels:moduleLevels(goLevels)};
 const topics=rows[id].map(([title,explanation,example,question,answer,distractor,correction],i):Topic=>({
  id:String(i+1).padStart(2,'0'),title,explanation,example,question,answer,distractor,correction,
  ...(id==='music'?{practice:musicPractice[i]}:{}),
  ...(id==='russian'?{russian:{text:russianItems[i][0],latin:russianItems[i][1],meaning:russianItems[i][2]}}:{})
 })).map(topic=>expandTopic(id,topic));
 return {id,title,description,levels:[{title:first,topics:topics.slice(0,10)},{title:second,topics:topics.slice(10,20)},...(id==='philosophy'?philosophyContinuation.map((level,levelIndex)=>({title:level.title,topics:level.rows.map(([title,explanation,example,question,answer,distractor,correction],index)=>({id:String(21+levelIndex*10+index).padStart(2,'0'),title,explanation,example,question,answer,distractor,correction})).map(topic=>expandTopic('philosophy',topic))})):[]),...(id==='russian'?[{title:'Russian swearing & strong language',supplemental:true,mature:true,topics:topics.slice(20)}]:[])]};
});
// Shared priority order drives dashboard, desktop and mobile navigation.
const russianIndex=programs.findIndex(p=>p.id==='russian');
const [russianPriority]=programs.splice(russianIndex,1);
programs.unshift(russianPriority,fundingProgram);
// Pre-pack catalog snapshot for validators and audits: authored pack content must be
// checked against the original course inventory, never against itself.
export const basePrograms:Program[]=programs.map(program=>({...program,levels:[...program.levels]}));
// Append reviewed continuation levels after priority ordering; originals stay unmutated.
programs.splice(0,programs.length,...attachCoursePacks(programs,reviewedCoursePacks));
export const getProgram=(id:string)=>programs.find(p=>p.id===id);
export const allTopics=(p:Program)=>p.levels.flatMap(l=>l.topics);
export const topicHref=(subject:string,topic:string)=>`/learn/${subject}/${topic}`;
export const requestedLevels=(subject:string)=>subject==='russian'?100:50;
// Current target is units, not the superseded historical level count above.
export const requestedUnits=()=>100;