import Link from "next/link";
import { ProgramPath } from "@/components/Learning";
import { SubjectIcon } from "@/components/SubjectIcon";
import { CipherWheel } from "./CipherWheel";
import { CurriculumHorizon } from "./CurriculumHorizon";

const rooms = {
  russian: {
    title: "Russian", code: "RU",
    description: "A structured beginner pathway from Cyrillic literacy to practical, independent conversation.",
    opening: "We will build Russian deliberately: sound before speed, useful speech before obscure grammar, retrieval before confidence.",
    units: [
      ["01", "Foundations: sound, script, and first speech", "Weeks 1 to 4 · Cyrillic, stress, greetings, introductions, numbers, and simple questions."],
      ["02", "Everyday life and description", "Weeks 5 to 8 · Present tense, people, family, routines, adjectives, and places."],
      ["03", "Food, movement, and transactions", "Weeks 9 to 12 · Ordering, shopping, prices, transport, destinations, and practical requests."],
      ["04", "Past, future, and experience", "Weeks 13 to 16 · Tell a short story, discuss plans, and express needs and preferences."],
      ["05", "Building independence", "Weeks 17 to 20 · Weather, comparisons, advice, practical messages, and longer conversations."],
      ["06", "Consolidation and real use", "Weeks 21 to 24 · Integrate grammar, use conversation-repair strategies, and complete an A2-style review."],
    ],
    start: "/subjects/russian/alphabet-foundations",
  },
  neuroscience: {
    title: "Neuroscience", code: "NS", description: "From neurons and synapses to cognition, emotion, and behavior.",
    opening: "The nervous system rewards patient study: structure first, mechanism second, interpretation last.",
    units: [["01", "Neural foundations", "Cells, electrical signaling, synapses, and the organization of the nervous system."], ["02", "Sensation and movement", "How brains receive information, construct perception, and guide action."], ["03", "Learning, memory, and attention", "Plasticity, memory systems, attention, and the science of practice."], ["04", "Emotion and motivation", "Stress, reward, affective circuits, and decision-making."], ["05", "Clinical and cognitive neuroscience", "Brain injury, neurodevelopment, psychiatric frameworks, and responsible interpretation."]], start: "/subjects/neuroscience",
  },
  "veterinary-science": {
    title: "Veterinary Science", code: "VT", description: "Foundations for anatomy, physiology, pharmacology, and compassionate clinical care.",
    opening: "A future veterinary technician learns to observe precisely before acting decisively.",
    units: [["01", "Clinical foundations", "Professional roles, safety, medical language, and careful observation."], ["02", "Comparative anatomy", "Major body systems and the meaningful similarities and differences among species."], ["03", "Physiology and pathology", "How healthy systems function and what changes in disease."], ["04", "Pharmacology and diagnostics", "Medication principles, sample handling, laboratory basics, and error prevention."], ["05", "Patient care and veterinary practice", "Nursing care, communication, ethics, and preparation for vet-tech training."]], start: "/subjects/veterinary-science",
  },
  theology: {
    title: "Theology", code: "TH", description: "Catholic doctrine, Scripture, Church history, and philosophical theology.",
    opening: "Faith seeks understanding; disciplined inquiry need not be the enemy of reverence.",
    units: [["01", "How theology reasons", "Revelation, Scripture, Tradition, reason, and the proper use of sources."], ["02", "God, creation, and the human person", "Classical theism, creation, soul, freedom, sin, and grace."], ["03", "Christ and salvation", "The person of Christ, the Incarnation, redemption, and discipleship."], ["04", "Church, sacraments, and moral life", "Ecclesiology, sacramental theology, virtue, conscience, and social teaching."], ["05", "History, philosophy, and contested questions", "Councils, major thinkers, apologetics, and charitable engagement with objections."]], start: "/subjects/theology",
  },
  finance: {
    title: "Finance", code: "FN", description: "Capital, markets, risk, and the disciplined use of money.",
    opening: "Sound finance begins by distinguishing what feels valuable from what can be measured.",
    units: [["01", "Personal financial foundations", "Cash flow, budgeting, emergency reserves, banking, and credit."], ["02", "Debt, interest, and risk", "Loans, credit cards, interest mechanics, insurance, and consumer safeguards."], ["03", "Investing fundamentals", "Asset classes, diversification, compounding, accounts, and long-term decision-making."], ["04", "Markets and valuation", "Stocks, bonds, funds, macroeconomic forces, and price versus value."], ["05", "Independent financial judgment", "Reading claims critically, avoiding scams, taxes, goals, and a personal financial plan."]], start: "/subjects/finance",
  },
  calculus: {
    title: "Calculus", code: "CA",
    description: "Limits, derivatives and accumulation built from first principles, with an equation to solve in every lesson.",
    opening: "We will build calculus the way it was built the first time: start with change you can measure, ask what happens as the interval shrinks, and only then reach for a rule. No step assumes the one after it.",
    units: [
      ["01", "Rates of change and the derivative", "Functions, average rate of change, secant lines, limits, continuity, and the derivative from its definition."],
      ["02", "Rules, shape and accumulation", "The power, product, quotient and chain rules, then where a curve rises, falls and turns, and finally antiderivatives."],
    ], start: "/learn/calculus/01",
  },
  cryptology: {
    title: "Cryptology", code: "CR",
    description: "Secrecy from substitution ciphers to post-quantum encryption, with the mathematics that decides what is breakable and what is safe.",
    opening: "Nothing here asks you to trust a claim that a system is secure. We start by defining what an attacker can do, then build ciphers, then break them, and only then ask what survives an adversary with a quantum computer.",
    units: [
      ["01", "Classical secrecy and the making of modern ciphers", "Threat models, substitution and polyalphabetic ciphers, the one-time pad, entropy, block ciphers, AES, modes of operation, hash functions and message authentication."],
      ["02", "Public keys, attacks and the quantum adversary", "RSA, Diffie-Hellman, elliptic curves, signatures and trust, cryptanalysis, Shor, Grover, the post-quantum standards and the migration underway now."],
    ], start: "/learn/cryptology/01",
  },
  chemistry: {
    title: "Chemistry", code: "CH",
    description: "Atoms to organic molecules, measurement at the bench and the chemistry a clinic runs on, built for veterinary practice.",
    opening: "Chemistry here starts by counting real particles and ends by auditing a clinic procedure. Every level assumes only the one before it, and every reaction is something you could check with a balance, a burette or a blood gas report.",
    units: [
      ["01", "Matter, measurement and reactions", "Atoms, isotopes, ions, covalent bonds, the mole, molar mass, balancing, stoichiometry, solutions, acids and pH."],
      ["02", "Organic molecules and the chemistry of life", "Carbon frames, alkanes and alkenes, functional groups, isomers, polarity, catalysis, equilibrium, buffers and chirality."],
      ["03", "Energy, speed and balance", "Enthalpy, calorimetry, entropy, free energy, rate laws, temperature dependence, equilibrium constants and titration curves."],
      ["04", "Measurement at the bench", "Redox, electrochemistry, titration, spectrophotometry, chromatography, measurement error and clinical calculations."],
      ["05", "The molecules life is built from", "Carbohydrates, amino acids, protein shape, enzyme kinetics, membranes, nucleotides, energy coupling and metabolism."],
      ["06", "Chemistry in the clinic", "Blood gases, electrolytes, drug absorption and metabolism, renal handling, poisons, antiseptics, antibiotics and quality control."],
      ["07", "The quantitative laboratory", "Activity instead of concentration, saturable elimination, redistribution, apparent volume, oxidative damage, method validation, platforms, degradation, antidotes and auditing a report."],
      ["08", "The instruments explained", "Chemical potential and water movement, buffer design, inhibition read from curves, absorbance and its limits, electrodes, partitioning, freezing point, nuclear decay, surfactants and measurement design."],
      ["09", "The arithmetic that changes a decision", "ATP free energy with numbers, Michaelis and Menten constants, competitive inhibition and its constant, the anion gap, the osmolar gap, the redox ladder, a stone forming, heat and shelf life, an uncertainty budget and quality control rules."],
    ], start: "/learn/chemistry/01",
  },
  statistics: {
    title: "Statistics", code: "ST",
    description: "Describing data honestly, stating uncertainty, judging study design and reading evidence about brains and medicine.",
    opening: "This course is for reading evidence, not for producing tables. Each method is introduced with the question it answers and the question it quietly leaves open, so a claim can be judged rather than merely quoted.",
    units: [
      ["01", "Describing data honestly", "Variable types, centre and spread, skew, reading plots, correlation, sampling, base rates and aggregation traps."],
      ["02", "Uncertainty made honest", "Probability, conditional probability, the normal distribution, standard errors, intervals, p values, power and effect size."],
      ["03", "Design decides the claim", "Randomised trials, blinding, cohorts, case control studies, bias, confounding control and diagnostic accuracy."],
      ["04", "Reading the evidence that reaches you", "Multiple comparisons, replication, power planning, regression, risk measures, survival analysis and critical appraisal."],
      ["05", "Measurement and the laboratory", "Reliability, method agreement, control charts, reference intervals, distributions, transformation and time series."],
      ["06", "Thinking in evidence", "Counterfactuals, mediation and interaction, heterogeneity, Bayesian updating, simulation and common fallacies."],
      ["07", "Evidence under pressure", "Likelihood instead of p values, regression to the mean, clustering, propensity scores, censoring, missing data, attenuation, priors, subgroups and a full review of one paper."],
      ["08", "Models and machines", "Regression coefficients as comparisons, odds and risk, overfitting and validation, diagnostic accuracy studies, time series, control chart rules, distribution checks, absolute effects, multiplicity and writing an analysis plan."],
      ["09", "Causal claims and predictions", "Potential outcomes, instrumental variables, difference in differences, regression discontinuity, mediation, interaction, prediction models and calibration, events per variable, sensitivity analysis and a causal claim audit."],
    ], start: "/learn/statistics/01",
  },
  'adhd-autism': {
    title: "Psychiatry: ADHD and Autism", code: "ND",
    description: "A dedicated psychiatry course on ADHD and autism: recognition, assessment, supports, medication evidence and the systems around them.",
    opening: "Two conditions that are commonly missed, commonly confused with each other and commonly described by people who have not read the evidence. This course is written for the person living with one or both, and for the family and clinician around them.",
    units: [
      ["01", "Foundations, language and recognition", "Definitions without the cartoon, the models of disability, neurodiversity, prevalence, co-occurrence, presentation across the lifespan, late diagnosis and masking."],
      ["02", "Biology and cognition, with the caveats", "Development and pruning, catecholamines, executive function and its limits, reward and delay, prediction, double empathy, sensory processing, attention as regulation, coordination and sleep."],
      ["03", "Assessment from first appointment to report", "What an assessment gathers, rating scales, observation, differential diagnosis, comorbidity, adult assessment, limited speech, culture and language, what a report should contain."],
      ["04", "Supports that work", "Behaviour as communication, accommodations with evidence, externalising executive function, environmental design, sleep treatment, communication aids, social support, carer support, independence and disclosure."],
      ["05", "Medication and treatment evidence", "Stimulants, their safety and monitoring, non-stimulants, antidepressants, antipsychotic overprescribing, therapy, judging an intervention, alternative treatments, monitoring and shared decisions."],
      ["06", "Systems, ethics and advocacy", "Rights and law, health care access, employment, autistic burnout, research ethics, the behavioural intervention debate, cure and prevention, media and self diagnosis, a personal plan and a capstone audit."],
      ["07", "Specific populations and presentations", "Girls and women in depth, older adults, autism with intellectual disability, pregnancy and the postpartum period, gender diversity, culture, anxiety, depression and suicide risk, avoidant eating and the sleep disorders that mimic the condition."],
      ["08", "Systems change and personal practice", "School plans that are implemented, the transition cliff, higher education, workplace adjustments, relationships and consent, parenting, money and admin, health advocacy, community spaces and an advocacy plan with evidence."],
    ], start: "/learn/adhd-autism/01",
  },
  python: {
    title: "Python", code: "PY",
    description: "Programming from the first line: values, control flow and functions, then objects, modules and working programs, with runnable examples in every lesson.",
    opening: "We will write real code from the first lesson: read a small program, predict what it prints, run it, then change it and see what happens. Every example is self-contained and needs nothing beyond Python itself.",
    units: [
      ["01", "Values, control flow and functions", "The interpreter, types and names, strings, lists, dictionaries, conditions, loops, functions, exceptions and modules."],
      ["02", "Objects, modules and working programs", "Classes, data classes, iterators, generators, comprehensions, context managers, files, pytest, environments, HTTP and a capstone."],
    ], start: "/learn/python/01",
  },
  cpp: {
    title: "C++", code: "C++",
    description: "Modern C++ from the first compile: types, functions and references, then classes, templates and the standard library.",
    opening: "C++ rewards precision. We start by understanding what the compiler and linker actually do to your text, then build types, functions and containers with a reason behind every rule. Every lesson compiles with a current g++ or clang++.",
    units: [
      ["01", "From source to executable", "Compiler phases, compiling and linking, types, operators, control flow, functions, headers, references, the standard containers, structs and enums."],
      ["02", "Classes, templates and the standard library", "Constructors, RAII, copy and move semantics, inheritance and virtual functions, templates, STL containers and algorithms, smart pointers, exceptions and CMake."],
    ], start: "/learn/cpp/01",
  },
  unix: {
    title: "Unix", code: "UX",
    description: "The Unix model and the shell: files, processes, pipes and permissions, then text tools and automation.",
    opening: "Unix is a handful of ideas repeated everywhere: files, processes, streams and small programs joined at the pipe. We will use a real terminal from the first lesson and take each tool apart until the command line reads like plain English.",
    units: [
      ["01", "The Unix model", "History and design, filesystem hierarchy, paths and file commands, permissions, processes, redirection, pipes, quoting, environment and manual pages."],
      ["02", "Text, tools and automation", "grep and regular expressions, sed, awk, find and xargs, shell scripting, functions, job control and signals, cron, archives, checksums, SSH and a capstone."],
    ], start: "/learn/unix/01",
  },
  linux: {
    title: "Linux", code: "LX",
    description: "How a Linux system works from kernel to userland: boot, filesystems, packages and systemd, then running a real machine.",
    opening: "This course opens the hood. You will follow a Linux machine from the power button to a login prompt, then run its services, storage, network and security yourself, so that a broken system becomes a puzzle with an order of steps.",
    units: [
      ["01", "How Linux works", "Kernel and userland, distributions and packages, boot, the filesystem hierarchy, devices, proc and sys, users and sudo, apt and dnf, systemd, logs and networking."],
      ["02", "Running a Linux system", "Writing systemd units and timers, disks and fstab, monitoring, SSH, firewalls and hardening, shell profiles, building from source, containers, backups and a capstone."],
    ], start: "/learn/linux/01",
  },
  pharmacology: {
    title: "Pharmacology", code: "RX",
    description: "How drugs move through the body and act on it: pharmacokinetics and pharmacodynamics, then system drugs, safety and monitoring.",
    opening: "Pharmacology is the study of what the body does to a drug and what the drug does to the body. We begin with first principles you can reason from, then apply them drug class by drug class, always keeping the evidence and the safety limit in view.",
    units: [
      ["01", "How drugs move and work", "Drug names and targets, pharmacokinetics, absorption, distribution, metabolism, elimination, pharmacodynamics, dose and response, routes of administration and interactions."],
      ["02", "Drugs in practice and safety", "Autonomic, cardiovascular, antimicrobial, pain, CNS, endocrine and cancer drugs, adverse drug reactions, veterinary pharmacology and therapeutic drug monitoring."],
    ], start: "/learn/pharmacology/01",
  },
  c: {
    title: "C", code: "C",
    description: "The C language that Unix and most operating systems are built in: types, pointers and arrays, then memory management, files and portable programs.",
    opening: "C is the language that sits closest to the machine without being assembly. We will start at the smallest program that runs, then take the memory model apart pointer by pointer, so that the bugs that frighten beginners become rules you can see.",
    units: [
      ["01", "The C language and the memory model", "What C is and how it compiles, types and expressions, operators and conversions, control flow, functions and the call stack, pointers, arrays, strings, structs, unions and typedef."],
      ["02", "Memory, systems and robust programs", "malloc and free, the heap and the stack, the preprocessor, scope and linkage, stdio files, bitwise operations, the standard library, undefined behaviour, multiple files and a capstone."],
    ], start: "/learn/c/01",
  },
  java: {
    title: "Java", code: "JV",
    description: "Java from the JVM up: types, control flow and classes, then interfaces, collections, streams and concurrency.",
    opening: "Java runs on a virtual machine, and that single fact explains almost everything about how it is written and why it lasts. We will read the code the machine executes, then build objects, collections and concurrent programs the way a working Java developer does.",
    units: [
      ["01", "Java fundamentals and the JVM", "What Java is and how bytecode runs, setting up the JDK, primitive types and literals, operators and casts, control flow, methods, strings, arrays, classes and objects, encapsulation and static."],
      ["02", "Objects, collections and the Java library", "Inheritance and polymorphism, interfaces and sealed types, exceptions, generics, the collections framework, records and enums, lambdas and streams, files and nio, threads and virtual threads, Maven or Gradle."],
    ], start: "/learn/java/01",
  },
  javascript: {
    title: "JavaScript", code: "JS",
    description: "The language of the browser: values, functions and the DOM, then events, promises, fetch and a small web app.",
    opening: "JavaScript is the one language every computer already runs. We start with values, functions and closures, then move into the browser itself: the DOM, events, promises, fetch and the tools that turn a script into an application.",
    units: [
      ["01", "JavaScript on the web and in Node", "What JavaScript is and where it runs, the console and scripts, values and types, operators and coercion, strings, arrays, objects, functions and closures, control flow, modules."],
      ["02", "Applications, async and the browser", "Classes and prototypes, the DOM, events, callbacks and promises, async and await, fetch and web APIs, JSON and storage, debugging, modern syntax, npm and bundlers, and a capstone web app."],
    ], start: "/learn/javascript/01",
  },
  sql: {
    title: "SQL", code: "DB",
    description: "Querying and designing relational databases: SELECT, joins and aggregates, then schema design, transactions and window functions.",
    opening: "Every table you have ever seen in an app is a relation, and SQL is the language that asks it questions. We begin with SELECT and work up to joins, aggregates, transactions and window functions, always against a real database engine.",
    units: [
      ["01", "Querying relational data", "Tables, rows and keys, the relational model, SELECT, WHERE and its operators, sorting and limiting, aggregates and GROUP BY, joins, subqueries, NULL and three-valued logic, types and constraints."],
      ["02", "Design, changes and real schemas", "Normalisation, INSERT and UPDATE and DELETE, keys and referential actions, views and indexes, transactions and isolation, window functions, common table expressions, dates and strings, security and injection, a capstone database."],
    ], start: "/learn/sql/01",
  },
  rust: {
    title: "Rust", code: "RS",
    description: "Systems programming with ownership and safety: borrowing, structs and enums, then traits, lifetimes, smart pointers and async.",
    opening: "Rust makes the compiler your first reviewer. We will learn ownership and borrowing as ideas rather than rules to memorise, then write programs that are fast like C and safe by construction, ending with threads and async.",
    units: [
      ["01", "Rust's core ideas", "What Rust is, Cargo and crates, variables and types, functions and control flow, ownership, references and borrowing, structs and methods, enums and pattern matching, collections, errors and Result."],
      ["02", "Traits, lifetimes and real programs", "Traits and generics, lifetimes, closures and iterators, smart pointers, modules and project layout, testing and cargo tooling, custom errors, threads and channels, async Rust, and a capstone command-line tool."],
    ], start: "/learn/rust/01",
  },
  go: {
    title: "Go", code: "GO",
    description: "Go from the toolchain up: packages, interfaces and slices, then goroutines, channels, HTTP services and testing.",
    opening: "Go was designed to make large programs easy to read and concurrent programs easy to write. We will learn the small language completely, then spend the second half on goroutines, channels, context and a tested HTTP service.",
    units: [
      ["01", "Go's foundations", "What Go is and how it is built, modules and go run, variables and types, operators and control flow, functions and defer, packages, structs, methods and interfaces, slices and maps, strings and runes, pointers."],
      ["02", "Concurrency, services and testing", "Errors and wrapping, generics, goroutines and channels, select and sync, context and timeouts, testing and fuzzing, files and JSON, HTTP servers and clients, profiling and the race detector, a capstone web service."],
    ], start: "/learn/go/01",
  },
} as const;

const neuroscienceLessonPaths = [
  "neural-foundations",
  "sensation-and-movement",
  "learning-memory-attention",
  "emotion-and-motivation",
  "clinical-and-cognitive-neuroscience",
] as const;

const financeLessonPaths = [
  "cash-flow-basics",
  "debt-interest-and-risk",
  "investing-fundamentals",
  "markets-and-valuation",
  "independent-financial-judgment",
] as const;

export type SubjectSlug = keyof typeof rooms;

/* The departments this route answers for. Exported so the page can tell a static
   build which addresses to write, instead of that list being copied somewhere and
   quietly going stale the day a department is added. */
export const SUBJECT_SLUGS = Object.keys(rooms) as SubjectSlug[];
const veterinaryLessonLinks = ["clinical-foundations", "comparative-anatomy", "physiology-pathology", "pharmacology-diagnostics", "patient-care-practice"] as const;
export function isSubjectSlug(value: string): value is SubjectSlug { return Object.hasOwn(rooms, value); }

export function SubjectRoom({ subject }: { subject: SubjectSlug }) {
  const room = rooms[subject];
  return <main className="subject-room-page"><div className="subject-room-orbit" aria-hidden="true" />
    <header className="lesson-topbar"><Link href="/professorcitachka" className="back-link"><span aria-hidden="true">←</span> Professor’s Study</Link><span className="room-state">Department established</span></header>
    <article className="subject-room-content"><div className="room-code" aria-hidden="true"><SubjectIcon subject={subject} /></div><p className="eyebrow">Professor Citachka · Department</p><h1>{room.title}</h1><ProgramPath subject={subject} /><p className="room-description">{room.description}</p><blockquote>{room.opening}</blockquote>
      <section className="study-map" aria-labelledby="study-map-title"><p className="eyebrow">Your pathway</p><h2 id="study-map-title">Study Map</h2><p>Each unit builds on the one before it. We advance through demonstrated understanding, not mere completion.</p><ol>{room.units.map(([number, title, detail], index) => <li data-testid="study-map-unit" key={number}><span>{number}</span><div><h3>{title}</h3><p>{detail}</p>{subject === "neuroscience" && <Link className="study-map-lesson-link" href={`/subjects/neuroscience/${neuroscienceLessonPaths[index]}`}>{index === 0 ? "Begin Unit 1: Neural Foundations" : `Continue to Lesson ${number}: ${title}`}</Link>}{subject === "finance" && <Link className="study-map-lesson-link" href={`/subjects/finance/${financeLessonPaths[index]}`}>{index === 0 ? "Begin Unit 1: Cash Flow Basics" : `Continue to Lesson ${number}: ${title}`}</Link>}{subject === "veterinary-science" && <Link className="study-map-lesson-link" href={`/subjects/veterinary-science/${veterinaryLessonLinks[index]}`}>{index === 0 ? "Begin Unit 1: Clinical Foundations" : `Continue to Lesson ${number}: ${title}`}</Link>}</div></li>)}</ol></section>
      {subject === "cryptology" && <CipherWheel />}
      {subject !== "russian" && <CurriculumHorizon subject={subject} />}
      {subject === "russian" ? <Link className="primary-action" href={room.start}>Begin Unit 1: Alphabet Foundations <span aria-hidden="true">→</span></Link> : subject === "neuroscience" ? <Link className="primary-action" href={`/subjects/neuroscience/${neuroscienceLessonPaths[0]}`}>Begin Unit 1: Neural Foundations <span aria-hidden="true">→</span></Link> : subject === "finance" ? <Link className="primary-action" href={`/subjects/finance/${financeLessonPaths[0]}`}>Start Finance curriculum <span aria-hidden="true">→</span></Link> : subject === "veterinary-science" ? <Link className="primary-action" href="/subjects/veterinary-science/clinical-foundations">Begin Unit 1: Clinical Foundations <span aria-hidden="true">→</span></Link> : subject === "calculus" ? <Link className="primary-action" href="/learn/calculus/01">Begin Unit 1: Rates of Change <span aria-hidden="true">→</span></Link> : subject === "cryptology" ? <Link className="primary-action" href="/learn/cryptology/01">Begin Unit 1: What Secrecy Means <span aria-hidden="true">→</span></Link> : subject === "chemistry" ? <Link className="primary-action" href="/learn/chemistry/01">Begin Unit 1: Counting Particles <span aria-hidden="true">→</span></Link> : subject === "statistics" ? <Link className="primary-action" href="/learn/statistics/01">Begin Unit 1: Describing Data <span aria-hidden="true">→</span></Link> : subject === "adhd-autism" ? <Link className="primary-action" href="/learn/adhd-autism/01">Begin Unit 1: Foundations and Recognition <span aria-hidden="true">→</span></Link> : subject === "python" ? <Link className="primary-action" href="/learn/python/01">Begin Unit 1: Running Python <span aria-hidden="true">→</span></Link> : subject === "cpp" ? <Link className="primary-action" href="/learn/cpp/01">Begin Unit 1: What a Compiler Does <span aria-hidden="true">→</span></Link> : subject === "unix" ? <Link className="primary-action" href="/learn/unix/01">Begin Unit 1: What Unix Is <span aria-hidden="true">→</span></Link> : subject === "linux" ? <Link className="primary-action" href="/learn/linux/01">Begin Unit 1: What Linux Is <span aria-hidden="true">→</span></Link> : subject === "pharmacology" ? <Link className="primary-action" href="/learn/pharmacology/01">Begin Unit 1: What a Drug Is <span aria-hidden="true">→</span></Link> : subject === "c" ? <Link className="primary-action" href="/learn/c/01">Begin Unit 1: What C Is <span aria-hidden="true">→</span></Link> : subject === "java" ? <Link className="primary-action" href="/learn/java/01">Begin Unit 1: What Java Is <span aria-hidden="true">→</span></Link> : subject === "javascript" ? <Link className="primary-action" href="/learn/javascript/01">Begin Unit 1: What JavaScript Is <span aria-hidden="true">→</span></Link> : subject === "sql" ? <Link className="primary-action" href="/learn/sql/01">Begin Unit 1: What a Relational Database Is <span aria-hidden="true">→</span></Link> : subject === "rust" ? <Link className="primary-action" href="/learn/rust/01">Begin Unit 1: What Rust Is <span aria-hidden="true">→</span></Link> : subject === "go" ? <Link className="primary-action" href="/learn/go/01">Begin Unit 1: What Go Is <span aria-hidden="true">→</span></Link> : <Link className="primary-action" href="/professorcitachka">Return to the Professor’s Study <span aria-hidden="true">→</span></Link>}
    </article></main>;
}
