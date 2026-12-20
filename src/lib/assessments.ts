import {allTopics,topicHref,type Program,type Topic} from './programs';
export type CourseUnit={id:string;title:string;levelIndex:number;unitIndex:number;topics:Topic[];questions?:Topic[]};
export type Assessment={id:string;title:string;kind:'unit'|'level';levelIndex:number;questions:Topic[];reviewIds:string[]};
// Boundaries preserve published ordering and IDs; labels describe the actual lessons, not future content.
const unitTitles:Record<string,string[][]>={
 russian:[['Sound, greetings and social openings','Requests, replies and communication repair'],['Repair, identity and everyday needs','Requests, time and connected speech'],['Recognizing insults and dismissals','Obscenity, context and firm boundaries']],
 'business-funding':[['Permission, purpose and decision authority','Qualification, consent and discovery close'],['Business funding structures','Receivables, household exposure and consolidation'],['Net proceeds, remittances and cash capacity','Layered obligations and complete outlay'],['Evidence, authority and comparable offers','Objections, informed decisions and follow-through'],['Downside, timing and incremental economics','Disclosure, distress and recommendation capstone']],
 literature:[['Voice, evidence and social perspective','Narrative structure and analytical paragraphs'],['Mediation, style and changing symbols','Context, counterreading and revision']],
 neuroscience:[['Cells, electrical gradients and synapses','Circuit balance, systems and behavior'],['Plasticity, memory and learning','Context and responsible scientific inference']],
 'veterinary-science':[['Observation, roles and safe handling','Systems, welfare and clinical records'],['Escalation, samples and diagnostic limits','Medication safety, monitoring and handover']],
 theology:[['Sources, interpretation and reason','Creation, dignity, grace and doctrinal reading'],['Trinity, incarnation and ecclesial life','Conscience, virtue and charitable dialogue']],
 finance:[['Cash timing, priorities and reserves','Interest, borrowing and financial safeguards'],['Purchasing power, assets and investment risk','Valuation, incentives and investment policy']],
 music:[['Pulse, duration and keyboard landmarks','Pitch names, safe touch and MIDI'],['Intervals, harmony and guitar coordination','Keyboard coordination and production workflow']],
 skincare:[['Barrier-respecting basic care','Ingredient literacy, consistency and scope'],['Active ingredients and tolerance','Formulation, sanitation and routine evaluation']],
 psychiatry:[['Clinical description, context and time course','Assessment, screening and symptom distinctions'],['Differential reasoning and responsive assessment','Treatment literacy, evidence and recovery']],
 philosophy:[['Argument structure and evidential support','Conditions, knowledge and ethical interpretation'],['Ethical approaches, freedom and mind','Identity, justice and argument revision'],['Connectives and conditional inference','Negation, countermodels and quantifiers'],['Justification, defeaters and regress','Testimony, disagreement and epistemic audit'],['Testing theories and interpreting models','Explanation, causation and research design'],['Consequences, duties and intended means','Responsibility, contractualism and public justification']],
calculus:[['Rates, limits and the definition of the derivative','Average and instantaneous change, limits, continuity, and differentiating from first principles'],['Rules of differentiation and where a curve turns','The power, product, quotient and chain rules, second derivatives, extrema, and antiderivatives']],
cryptology:[['Classical secrecy and what security even means','Threat models, substitution ciphers, frequency analysis, the one-time pad and entropy'],['Symmetric machinery that real systems use','Block ciphers, AES, modes of operation, hash functions and message authentication']],
python:[['Values, names and collections','Numbers, strings, lists, tuples, dictionaries and sets as the data a program works on'],['Control flow, functions and errors','Booleans and conditionals, loops, functions, exceptions, modules and the standard library'],['Objects, generators and resources','Classes, data classes, iterators, generators, comprehensions, context managers and files'],['Data, tests and real programs','Testing with pytest, virtual environments and packaging, HTTP and APIs, debugging and a capstone']],
cpp:[['The toolchain, types and expressions','Compiler phases, compiling and linking, fundamental types, operators and type conversions'],['Functions, references and standard containers','Functions and overloading, headers, references and const, strings, vectors, arrays, structs and enums'],['Objects and lifetimes','Classes, constructors, RAII, copy and move semantics, inheritance, polymorphism and templates'],['The STL and real builds','Containers and iterators, algorithms and lambdas, smart pointers, exceptions and CMake']],
unix:[['Files, permissions and processes','The Unix philosophy, filesystem hierarchy, paths, permissions, ownership and processes'],['Pipes, the shell and documentation','Standard streams, redirection, pipes and filters, quoting, the environment and manual pages'],['Text tools and shell scripts','grep and regular expressions, sed, awk, find and xargs, and writing shell scripts'],['Reuse, scheduling and remote work','Shell functions, job control and signals, cron, archives and checksums, SSH and a capstone']],
linux:[['The kernel, the filesystem and boot','Kernel and userland, distributions, boot, the filesystem hierarchy, devices, proc and sys'],['Users, packages, services and the network','Accounts, sudo and permissions, apt and dnf, systemd, logs and networking'],['Services, storage and security','systemd units and timers, disks and fstab, monitoring, SSH and firewalls'],['Builds, containers and recovery','Shell profiles, building from source, containers and namespaces, backups and a capstone']],
pharmacology:[['The body handles the drug: pharmacokinetics','Drug names and targets, absorption, distribution, metabolism, elimination and pharmacokinetics'],['The drug handles the body: pharmacodynamics and routes','Receptors, dose and response, routes of administration and drug interactions'],['System drugs and their targets','Autonomic, cardiovascular, antimicrobial, pain and central nervous system drugs'],['Endocrine, cancer and safety','Endocrine and cancer drugs, adverse reactions, pharmacovigilance, veterinary pharmacology and monitoring']],
c:[['The C language and how it compiles','What C is, compiler phases, types, expressions, operators, conversions and integer arithmetic'],['Functions, pointers and arrays','Control flow, functions and the call stack, pointers, arrays, strings, structs, unions and typedef'],['Memory and the preprocessor','malloc and free, the heap and the stack, macros and includes, scope, linkage and stdio files'],['The standard library and portable C','Bitwise data, the standard library map, undefined behaviour, multiple files and a capstone']],
java:[['The JVM, types and control flow','What Java is, bytecode, the JDK, primitive types, operators, control flow and methods'],['Strings, arrays and objects','Strings, arrays, classes and objects, encapsulation, static, inheritance and interfaces'],['Exceptions, generics and collections','Exceptions, generics, the collections framework, records, enums and streams'],['Files, concurrency and builds','Files and nio, threads and virtual threads, lambdas and streams, Maven and Gradle']],
javascript:[['Values, functions and closures','What JavaScript is, running scripts, types, operators and coercion, strings, arrays, objects, functions and scope'],['The browser and the DOM','Classes and prototypes, the DOM, events, async callbacks, promises, async and await'],['Web APIs, data and storage','Fetch and web APIs, JSON, localStorage, error handling and debugging'],['Modern tooling and capstone','Modern syntax, npm, bundlers and a capstone web app']],
sql:[['SELECT and the relational model','Tables, keys, the relational model, SELECT, WHERE, ordering, limiting, NULL and types'],['Joins, aggregates and subqueries','GROUP BY and aggregates, joins, subqueries, constraints and integrity'],['Design, changes and transactions','Normalisation, DDL and DML, keys and referential actions, views, indexes and ACID transactions'],['Analytic SQL and security','Window functions, CTEs and recursive queries, dates and strings, permissions and injection']],
rust:[['Ownership, types and control flow','What Rust is, Cargo, variables, functions, control flow, structs, enums and pattern matching'],['Borrowing and collections','Ownership, references, borrowing, slices, Vec, String, HashMap and Result'],['Traits, lifetimes and closures','Traits, generics, lifetimes, closures, iterators and modules'],['Smart pointers, threads and async','Box, Rc, RefCell, cargo tooling, custom errors, threads, channels and async']],
go:[['The toolchain, types and packages','What Go is, modules, types, control flow, functions, defer, packages, structs and interfaces'],['Slices, maps and errors','Slices, maps, strings, runes, pointers, errors and wrapping'],['Generics and concurrency','Generics, goroutines, channels, select, worker pools, sync and context'],['Testing, HTTP and profiling','Testing and fuzzing, files and JSON, net/http, profiling, the race detector and a capstone']],
'adhd-autism':[
 ['Foundations and recognition','Definitions, models of disability, prevalence, co-occurrence, lifespan presentation, late diagnosis and masking'],
 ['Biology and cognition','Development, catecholamines, executive function, reward, prediction, double empathy, sensory processing, attention regulation and sleep'],
 ['Assessment','History, scales, observation, differential diagnosis, comorbidity, adult assessment, limited speech, culture and reports'],
 ['Supports','Behaviour as communication, accommodations, externalised executive function, environment design, sleep, communication, social support and independence'],
 ['Treatment evidence','Stimulants and monitoring, non-stimulants, antidepressants, antipsychotics, therapy, judging claims, alternatives and shared decisions'],
 ['Systems and ethics','Rights, health care access, employment, burnout, research ethics, the ABA debate, cure language, media and a capstone audit'],
 ['Specific populations','Girls and women, older adults, intellectual disability, perinatal, gender diversity, culture, anxiety, depression and suicide risk, eating and sleep disorders']
 , ['Systems change and personal practice','School plans, transition, higher education, work, relationships, parenting, money and admin, health advocacy, community and an advocacy plan']
],
chemistry:[
 ['Atoms, moles and reactions','Bonding, mole arithmetic, balancing and stoichiometry'],
 ['Solutions, acids and the chemistry of carbon','Concentration, pH, carbon frames and functional groups'],
 ['Energy, rate and equilibrium','Enthalpy, calorimetry, free energy, rate laws and equilibrium constants'],
 ['Redox, electrochemistry and analysis','Electron transfer, cells, titration, spectrophotometry and measurement error'],
 ['The molecules of life','Carbohydrates, amino acids, protein shape, enzymes, membranes, nucleotides and metabolism'],
 ['Chemistry in the clinic','Blood gases, electrolytes, drug handling, poisons, antiseptics and quality control'],
 ['The quantitative laboratory','Activity, saturable elimination, distribution, oxidative damage, validation, platforms, degradation, antidotes and auditing a result'],
 ['The instruments explained','Chemical potential, buffers, inhibition, absorbance, electrodes, partitioning, freezing point, nuclear chemistry, surfactants and measurement design'],
 ['The arithmetic that changes a decision','ATP free energy, enzyme constants, inhibition, the anion and osmolar gaps, redox potentials, solubility products, shelf life, uncertainty budgets and control rules']
],
statistics:[
 ['Centre, spread and shape','Variables, mean and median, standard deviation, skew and reading a plot'],
 ['Bias and base rates','Correlation, sampling, rates, standardisation and aggregation traps'],
 ['Probability and inference','Probability, conditional probability, normal distributions, standard errors and intervals'],
 ['Tests, errors and effect size','p values, two kinds of error, power, effect size and comparing two groups'],
 ['Design decides the claim','Trials, blinding, cohorts, case control, bias and diagnostic accuracy'],
 ['Thinking in evidence','Causal questions, heterogeneity, Bayesian updating, simulation and auditing a paper'],
 ['Evidence under pressure','Likelihood, regression to the mean, clustering, propensity scores, censoring, missing data, attenuation, priors and subgroups'],
 ['Models and machines','Coefficients, odds and risk, overfitting, diagnostic accuracy, time series, control charts, distribution checks, absolute effects and analysis plans'],
 ['Causal claims and predictions','Potential outcomes, instruments, difference in differences, discontinuity, mediation, interaction, calibration, events per variable and sensitivity analysis']
]
};
export function courseUnits(program:Program):CourseUnit[]{return program.levels.flatMap((level,levelIndex)=>{
 if(level.unitDefinitions)return level.unitDefinitions.map((unit,unitIndex)=>({id:`unit-${levelIndex+1}-${unitIndex+1}`,title:unit.title,levelIndex,unitIndex,topics:unit.topicIds.map(id=>{const topic=level.topics.find(t=>t.id===id);if(!topic)throw new Error(`Unknown lesson ${program.id}/${id}`);return topic;}),questions:unit.questions}));
 const titles=unitTitles[program.id]?.[levelIndex];if(!titles)throw new Error(`Missing authored unit grouping: ${program.id}/${levelIndex}`);
 const split=Math.ceil(level.topics.length/2);
 return titles.map((title,unitIndex)=>({id:`unit-${levelIndex+1}-${unitIndex+1}`,title,levelIndex,unitIndex,topics:unitIndex===0?level.topics.slice(0,split):level.topics.slice(split)}));
});}
export const assessmentHref=(subject:string,id:string)=>`/assess/${subject}/${id}`;
export function courseAssessments(program:Program):Assessment[]{const units=courseUnits(program);return program.levels.flatMap((level,levelIndex)=>[
 ...units.filter(u=>u.levelIndex===levelIndex).map(u=>({id:u.id,title:`Unit quiz: ${u.title}`,kind:'unit' as const,levelIndex,questions:u.questions??u.topics,reviewIds:u.topics.map(t=>t.id)})),
 {id:`level-${levelIndex+1}`,title:`Cumulative level test: ${level.title}`,kind:'level' as const,levelIndex,questions:level.assessmentQuestions??level.topics,reviewIds:level.topics.map(t=>t.id)}
]);}
export function lessonDestination(program:Program,topicId:string){const unit=courseUnits(program).find(u=>u.topics.some(t=>t.id===topicId));
 const topics=allTopics(program);const index=topics.findIndex(t=>t.id===topicId);const next=topics[index+1];
 if(program.id!=='neuroscience'&&unit&&unit.topics.at(-1)?.id===topicId)return {url:assessmentHref(program.id,unit.id),position:`assessment:${unit.id}`,title:`Unit quiz: ${unit.title}`};
 return {url:next?topicHref(program.id,next.id):`/subjects/${program.id}`,position:next?.id??null,title:next?`Next lesson: ${next.title}`:`Review ${program.title}`};
}
export function assessmentDestination(program:Program,assessment:Assessment){
 const units=courseUnits(program).filter(u=>u.levelIndex===assessment.levelIndex);const unit=units.find(u=>u.id===assessment.id);
 if(unit&&unit.unitIndex<units.length-1){const next=units[unit.unitIndex+1].topics[0];return {url:topicHref(program.id,next.id),position:next.id,title:`Next lesson: ${next.title}`};}
 if(unit){const id=`level-${assessment.levelIndex+1}`;return {url:assessmentHref(program.id,id),position:`assessment:${id}`,title:'Continue to cumulative level test'};}
 const nextLevel=program.levels.slice(assessment.levelIndex+1).find(level=>!level.supplemental);const next=nextLevel?.topics[0];
 return {url:next?topicHref(program.id,next.id):`/subjects/${program.id}`,position:next?.id??null,title:next?`Next level: ${next.title}`:`Review ${program.title} department`};
}
export const PASS_PERCENT=80;
export function gradeAssessment(assessment:Assessment,answers:Record<string,string>){const correct=assessment.questions.filter(q=>answers[q.id]===q.answer).length;const total=assessment.questions.length;return {correct,total,passed:total>0&&correct/total*100>=PASS_PERCENT};}