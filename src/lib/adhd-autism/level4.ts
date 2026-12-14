import type {AdhdAutismLesson} from './level1';

/**
 * Level four: supports that work, in school, at home and at work.
 *
 * Behaviour as communication, accommodations with evidence, externalising executive
 * function, environmental design, sleep treatment, communication without inference,
 * social support that is not normalisation, carer support, independence routines and
 * the disclosure decision.
 */
export const adhdAutismLevel4: AdhdAutismLesson[] = [
 {
  id: "31",
  title: "Behaviour is communication, and consequences do not teach skills",
  explanation: "Objective: by the end of this lesson you should be able to identify the function of a behaviour, explain why punishment fails to teach a missing skill, and describe what to do instead. Behaviour occurs because it works: it ends a demand, obtains something, gains attention, or provides sensory regulation. When the underlying need is not met, the behaviour is the most efficient option available. Consequences can suppress a behaviour, but suppression is not learning, and the need remains. That is why the same behaviour returns in a new form or in a new setting.",
  example: "Consider a child who screams at assembly and is removed. Removal ends the noise, which is precisely the outcome the child needed, so the behaviour is reinforced. Now consider the same child given ear defenders and permission to leave before the noise becomes intolerable, with a signal to use. The screaming reduces because the need is met, and a skill has been learned. The difference is not severity; it is whether the plan addressed the function.",
  question: "Why does punishment often fail to change behaviour in the long term?",
  answer: "Because it suppresses the behaviour without teaching the skill or meeting the need that produced it",
  distractor: "Because people with ADHD and autism do not respond to consequences at all",
  correction: "They respond to consequences, often strongly, which is why immediate and consistent ones work better than delayed ones. The failure of punishment is educational rather than motivational: it removes a signal without supplying a replacement. The behaviour returns when the punishment is absent, which is why plans that rely on consequences only work while someone is watching.",
  depth: {
   definitions: "Function is the purpose a behaviour serves. Reinforcement increases a behaviour; punishment reduces it. Extinction is the withdrawal of reinforcement. Replacement behaviour is a taught alternative that meets the same need.",
   mechanism: "If a behaviour reliably produces an outcome, it is maintained by that outcome. Removing the outcome produces an extinction burst, a temporary increase in intensity, which is often mistaken for the plan failing. Teaching a replacement first avoids the burst, which is why good plans build the alternative before removing the old route.",
   secondExample: "Consider an adult who cancels appointments. Read as avoidance, the function may be reducing the overwhelming admin of rescheduling. A plan that offers a text based reschedule and a reminder reduces cancellations without any discussion of motivation.",
   mistake: "The usual errors are treating behaviour as defiance, removing a behaviour without a replacement, and using delayed consequences. A fourth is ignoring the sensory function, which no amount of reward will satisfy.",
   application: "This is the foundation of every behaviour support plan you will meet. It also applies to yourself: if a habit keeps returning, the function is still being served, and a replacement is the way out.",
   summary: "Behaviour serves a function: escape, attention, access or sensory regulation. Punishment suppresses without teaching. Extinction produces a burst unless a replacement exists. Find the function before designing the plan.",
  },
  tips: [
   {kind: 'key', text: "Ask what the behaviour achieves, not what it looks like. The function is the lever."},
   {kind: 'warning', text: "A plan that only works while someone is watching has not taught anything."},
   {kind: 'relevance', text: "This applies to your own habits. The behaviour that keeps returning is still doing a job."},
  ]
 },
 {
  id: "32",
  title: "Accommodations that have evidence behind them",
  explanation: "Objective: by the end of this lesson you should be able to name the accommodations with the strongest support for ADHD and autism, and distinguish them from popular measures with weak evidence. The best supported accommodations reduce unnecessary demand and externalise structure: predictable routines, visual schedules, written instructions, reduced sensory load, movement breaks, extra time, a quiet space, and explicit expectations. The weakest include generic awareness training with no environmental change, and strategies that require the person to compensate more.",
  example: "Consider a classroom with one autistic and one ADHD student. A visual timetable at the front helps both. A written instruction sheet helps both. A quiet corner with headphones helps one and is neutral for the other. A teacher repeating try harder helps neither. The pattern is that accommodations change the environment and the information format, not the person's effort.",
  question: "What do the most effective accommodations have in common?",
  answer: "They change the environment or the format of information rather than demanding more effort from the person",
  distractor: "They are expensive and require specialist staff, which is why only well funded schools can use them",
  correction: "Most of the strongest accommodations cost little or nothing: a written list, a predictable sequence, a seat away from a doorway, a five minute warning. Cost is not the barrier; awareness and consistency are. Expensive interventions exist, and their price does not correlate with their effect.",
  depth: {
   definitions: "An accommodation changes how a task is done without changing what is assessed. A modification changes the task itself. Universal design builds accessibility in for everyone. Scaffolding is temporary support removed as competence grows.",
   mechanism: "Accommodations work by removing a barrier that is unrelated to the skill being tested. Extra time does not make a student smarter; it removes a speed constraint that was measuring processing speed rather than knowledge. That is why an accommodation is legitimate only when the barrier is irrelevant to the construct, which is also the principle used to decide exam access arrangements.",
   secondExample: "Consider a maths exam. A calculator is an accommodation for arithmetic but a modification for mental arithmetic, so whether it is allowed depends on what is being assessed. The same distinction applies in a workplace: a written brief is an accommodation; doing the job for the person is not.",
   mistake: "The usual errors are providing accommodations without consistency, using them to avoid teaching a skill that is genuinely required, and assuming that a diagnosis automatically justifies every request. A fourth is treating a cheap accommodation as less credible than an expensive one.",
   application: "This is what to ask for at school, university or work: specific, tied to a mechanism, and proportional to the barrier. A clear request with a reason is far more likely to be granted than a general appeal for understanding.",
   summary: "Effective accommodations change the environment or information format, and most are cheap. Extra time removes an irrelevant speed barrier. Accommodations differ from modifications. Specific requests with a mechanism are more likely to succeed.",
  },
  tips: [
   {kind: 'key', text: "State the barrier, then the adjustment. The reasoning is what gets it approved."},
   {kind: 'warning', text: "An accommodation that removes the skill being assessed is a modification, and it can harm the person later."},
   {kind: 'relevance', text: "A written list and a five minute warning are free and among the most effective things that exist."},
  ]
 },
 {
  id: "33",
  title: "Externalising the executive function",
  explanation: "Objective: by the end of this lesson you should be able to describe the principle of externalising executive function, and to build a workable system for starting, tracking and finishing tasks. The principle is that a function the person cannot reliably perform internally can be performed by the environment: a list holds the plan, a timer holds the time, a visible board holds the sequence, another person holds the start. The aim is not to strengthen willpower but to remove the moment at which it is required.",
  example: "Consider a student who cannot start an essay. Told to plan better, they produce nothing. Given a visible outline with three headings and a timer set for ten minutes on the first heading, they start. The outline performed the planning and the timer performed the initiation. Once started, the task sustained itself, which is the pattern: initiation is the bottleneck more often than continuation.",
  question: "Why is externalising more effective than trying harder?",
  answer: "Because it removes the reliance on the function that is unreliable, rather than asking that function to perform under pressure",
  distractor: "Because people with ADHD cannot learn internal strategies at all, so only external tools work",
  correction: "Internal strategies can be learned and do help, but they consume the same limited capacity that is already strained. External tools are more reliable under stress and fatigue, which is exactly when internal strategies fail. The two are complementary, and the external one is the floor rather than the ceiling.",
  depth: {
   definitions: "Externalising means representing a mental function in the environment. Task initiation is starting without external pressure. Working memory is holding information in mind. A checklist is an external sequence.",
   mechanism: "Executive functions are capacity limited and degrade with fatigue, stress and competing demands. An external representation does not degrade, which is why a list works at ten at night when planning does not. That is also why systems fail when they depend on maintaining the system, which is why the system must be minimal.",
   secondExample: "Consider an adult who forgets medication. An alarm helps until they dismiss it and forget. Keeping the tablets next to the kettle links the action to an existing routine, which requires no memory at all. The second design outperforms the first because it relies on context rather than intention.",
   mistake: "The usual errors are building elaborate systems that require maintenance, relying on memory for the system itself, and treating a lapse as a personal failure. A fourth is choosing a tool that is satisfying to set up and annoying to use.",
   application: "This is the practical core of the course: one list, one timer, one visible place. Keep it small enough to survive a bad week, and treat its failure as a design flaw rather than a character flaw.",
   summary: "Externalise the function that is unreliable rather than demanding more effort. External tools do not degrade with fatigue. The system must be minimal enough to maintain. A lapse is a design problem, not a moral one.",
  },
  tips: [
   {kind: 'key', text: "Design for your worst day, not your best. Systems that only work when rested are decoration."},
   {kind: 'warning', text: "If maintaining the system takes effort, it will be abandoned. Simplify until it survives."},
   {kind: 'relevance', text: "One timer and one list will do more than a dozen apps."},
  ]
 },
 {
  id: "34",
  title: "Designing a tolerable environment",
  explanation: "Objective: by the end of this lesson you should be able to identify the environmental factors that most affect concentration and regulation, and to make changes in order of cost and effect. The largest factors are sound, light, temperature, visual clutter, smell, and the predictability of what will happen. Each can be modified, and the cheapest changes usually come first: a different seat, a lamp instead of overhead lighting, a door that closes, a schedule on the wall.",
  example: "Consider an office worker who cannot concentrate in the afternoon. Moving the desk away from the corridor and the printer removes intermittent noise, and concentration improves without any other change. Now consider a student who cannot work under fluorescent light with a flicker. A desk lamp and a seat by the window changes the task from impossible to manageable. Neither change required a diagnosis or a budget.",
  question: "Which environmental change should be tried first?",
  answer: "The cheapest change that removes a barrier, such as moving a seat or changing a light source",
  distractor: "A full sensory room, because it addresses every sense at once",
  correction: "A sensory room is useful for recovery but does not fix the environment where the work happens, and it can become a place to escape rather than a place to function. Removing the specific barrier at the point of work is more effective and more sustainable. Start with the single change that costs nothing and can be tested this week.",
  depth: {
   definitions: "Sensory load is the total demand on processing from the environment. An accommodation is an environmental change. Recovery space is a place to reduce load after overload. Predictability is knowing what will happen next.",
   mechanism: "Processing capacity is finite, so background demand competes with the task. Removing a demand frees capacity without any change in the person. That is why a change of seat can have a large effect, and why an unfamiliar environment can make a competent person appear impaired.",
   secondExample: "Consider a clinic waiting room with a television, bright lights and a queue. For one patient this is fine, for another it is the hardest twenty minutes of the week, and by the time they are called they cannot describe their symptoms. Reducing the screen and offering a quiet corner improves the clinical encounter as well as the experience.",
   mistake: "The usual errors are buying equipment before removing the obvious barrier, applying one fix to everyone, and treating a need for quiet as fragility. A fourth is designing recovery spaces that are only available after a crisis.",
   application: "This applies to bedrooms, classrooms, offices and clinics. Audit the space against each sense, change one thing, and check whether it helped. That is a testable process rather than a preference.",
   summary: "Sound, light, clutter, smell, temperature and predictability dominate environmental load. Remove the specific barrier where the work happens. Cheapest first. Recovery space is not a substitute for a workable environment.",
  },
  tips: [
   {kind: 'key', text: "Change one thing this week and check whether concentration improved. Environment is testable."},
   {kind: 'warning', text: "A sensory room does not fix the room where you actually work."},
   {kind: 'relevance', text: "Clinics are often the least tolerable buildings their patients visit. That is a design failure, not a patient failure."},
  ]
 },
 {
  id: "35",
  title: "Sleep: what actually works",
  explanation: "Objective: by the end of this lesson you should be able to describe the behavioural and pharmacological interventions for sleep problems in ADHD and autism, and to judge their evidence. The best supported intervention is behavioural: a fixed wake time, light control, a predictable wind down, and a consistent response to night waking. Melatonin has reasonable evidence for sleep onset in autism and is used in ADHD, with a modest effect and a good safety profile in the short term. Sedating medication is used but carries more risk and less evidence for this purpose.",
  example: "Consider a family who have tried everything and describe bedtime as a two hour battle. The plan begins with a fixed wake time for a week, then moves lights down an hour before bed, then introduces a visual sequence with a clear end, and only then addresses bedtime itself. Conflict falls because the child is genuinely tired at the new time. Compare this with starting at bedtime, where the child is not tired and the negotiation has no basis.",
  question: "Why does a fixed wake time come before a fixed bedtime?",
  answer: "Because the circadian clock is set by morning light and the timing of waking, so the wake time determines when sleep becomes possible",
  distractor: "Because it is easier for parents to enforce, so compliance is higher",
  correction: "Compliance is a benefit, not the mechanism. Light in the morning advances the clock, so a consistent early wake time makes earlier sleep possible. Starting with bedtime asks a person to sleep when their clock says they are not ready, which is why it fails and produces conflict.",
  depth: {
   definitions: "Circadian rhythm is the internal clock. Melatonin is a hormone signalling biological night. Sleep hygiene is the behavioural set that supports sleep. Sleep restriction is a deliberate reduction in time in bed to consolidate sleep.",
   mechanism: "Morning light is the strongest signal for setting the clock, and evening light delays it. That is why screens in the evening matter and why morning daylight is therapeutic. Melatonin shifts the clock when taken at the right time and has a modest sleep onset effect; timing is as important as dose.",
   secondExample: "Consider an adult who takes melatonin at midnight and finds it useless. Taken two hours before the intended sleep time it acts as a clock signal; taken when already lying awake it does much less. The failure was timing, not the molecule.",
   mistake: "The usual errors are starting with bedtime, using screens to wind down, taking melatonin at the wrong time, and ignoring snoring. A fourth is continuing a sedative for years without review.",
   application: "This is the highest yield plan in the course for most people: fix the wake time, control light, build a sequence, treat breathing if present. It is also the first thing to check when symptoms appear to worsen.",
   summary: "Behavioural treatment comes first: fixed wake time, light control, predictable wind down. Melatonin has modest evidence and its timing matters. Sedatives carry more risk. Check breathing before attributing everything to the condition.",
  },
  tips: [
   {kind: 'key', text: "Fix the wake time for a week before changing anything else. The clock follows the morning."},
   {kind: 'warning', text: "Melatonin taken at the wrong hour is a placebo with a side effect profile."},
   {kind: 'relevance', text: "Snoring plus daytime sleepiness can look exactly like ADHD and is treatable."},
  ]
 },
 {
  id: "36",
  title: "Communication that does not depend on inference",
  explanation: "Objective: by the end of this lesson you should be able to identify where communication breaks down for literal and non speaking communicators, and to adapt your own language. Much everyday communication relies on implication: please could you, it would be good if, we will see. For a person who takes language literally, those phrases are information, not instructions. The fix is not to make the person infer better but to say what is meant, and to offer a communication method that does not require speech under pressure.",
  example: "Consider a teacher who says we will see about the trip. The autistic student plans for the trip and is devastated when it does not happen. The teacher believed they had declined; the student received an ambiguous statement and resolved it in the direction of hope. Now consider a workplace instruction that could be done by Friday. The employee hears a deadline and works late; the manager meant a preference. Both breakdowns are produced by ambiguity, not by misunderstanding of tone.",
  question: "What is the most reliable communication adjustment?",
  answer: "Say the instruction explicitly and confirm understanding, rather than relying on implication and hoping it is inferred",
  distractor: "Speak more slowly and loudly, since processing difficulty is mainly about speed",
  correction: "Volume and speed may help some listeners but they do not address inference. The barrier is the gap between what is said and what is meant. Explicit wording closes it, and confirmation checks that it landed. That is also the reason written instructions outperform verbal ones in noisy or high demand settings.",
  depth: {
   definitions: "Literal interpretation takes words at face value. Implicature is meaning conveyed without being stated. AAC is augmentative and alternative communication. Processing time is the time needed to understand and respond.",
   mechanism: "Inference depends on shared context and on rapid prediction, both of which are effortful under sensory load. When capacity is consumed by noise, pain or social demand, inference degrades first, which is why a person can understand plain language and miss a hint in the same conversation.",
   secondExample: "Consider a meeting where the chair says we should probably revisit this. The literal reading is that revisiting is optional. The intended reading is that it will be revisited. For one participant the difference changes whether they prepare. Writing the decision down removes the ambiguity for everyone.",
   mistake: "The usual errors are raising volume instead of removing ambiguity, assuming comprehension from a nod, and treating a request for written instructions as a demand. A fourth is speaking about a person rather than to them when they use a communication device.",
   application: "This improves every clinical interaction. Say what you mean, confirm, write it down, and allow processing time. Those four habits cover most of the barrier.",
   summary: "Ambiguity, not volume, is the usual barrier. Literal interpretation is a consistent profile, not a failure of attention. Explicit wording and written confirmation close the gap. Allow processing time and address the person directly.",
  },
  tips: [
   {kind: 'key', text: "Replace hints with statements. It costs nothing and prevents most misunderstandings."},
   {kind: 'warning', text: "A nod is not evidence of comprehension. Confirm what was understood."},
   {kind: 'relevance', text: "Written instructions are an accommodation that helps almost everyone."},
  ]
 },
 {
  id: "37",
  title: "Social support: what helps and what does not",
  explanation: "Objective: by the end of this lesson you should be able to distinguish social skills training that helps from programmes that teach masking, and to describe the supports with better evidence. Social difficulty is partly a two way problem, so support should target the environment and the mismatch as well as the person. Programmes that teach explicit rules can help where rules are genuinely unclear. Programmes that reward appearing typical can increase masking and distress. Peer mediated approaches, structured activities around shared interests, and supported friendships have better outcomes than classroom instruction in social skills.",
  example: "Consider a lunchtime club built around a shared interest, with an adult who structures participation and protects it from disruption. Attendance is voluntary and the activity is the point. Compare that with a pull out group where children practise greetings with an adult. The first produces friendships; the second produces performance in a room. The difference is whether the skill is practised where it is used.",
  question: "Why can social skills training increase harm?",
  answer: "Because teaching a person to appear typical can increase masking, which raises distress and delays recognition of support needs",
  distractor: "Because social skills cannot be taught to autistic people, so any programme is a waste of time",
  correction: "Skills can be taught, and some are genuinely useful, such as asking for clarification or recognising when a conversation is unwelcome. The harm arises when the goal is conformity rather than communication, and when the programme treats the autistic style as the defect. The distinction is between learning to navigate and learning to disappear.",
  depth: {
   definitions: "Peer mediated support uses trained peers to include a child in activities. Masking is the suppression of natural behaviour. Social skills training teaches rules and behaviours. Structured social opportunity is an activity designed to create interaction around a shared interest.",
   mechanism: "Skills transfer poorly from a training room to a noisy corridor, which is why generalisation is weak. Peer mediated approaches work in the setting where the interaction happens and use the natural motivation of shared interest. Masking based programmes produce short term compliance and long term cost.",
   secondExample: "Consider an autistic adult who learns to make small talk and finds it exhausting, versus one who learns to say I need a minute and to leave a conversation politely. The second is a boundary skill, and it improves relationships more than small talk does.",
   mistake: "The usual errors are treating social difficulty as a defect in the person, teaching eye contact as a target, and running groups that practise skills only with adults. A fourth is measuring success by how typical the person appears.",
   application: "This shapes what to look for in a social programme: is it in the real setting, is it voluntary, is it built around interest, and does it teach boundaries as well as greetings. Those four questions separate support from normalisation.",
   summary: "Social difficulty is partly two way, so support should target settings as well as skills. Peer mediated and interest based approaches generalise better. Programmes that teach appearing typical increase masking. Boundaries are a social skill worth teaching.",
  },
  tips: [
   {kind: 'key', text: "Ask whether the programme practises skills where they are used, or only in a room."},
   {kind: 'warning', text: "Eye contact is not a social skill. It is an expectation that costs some people a great deal."},
   {kind: 'relevance', text: "Friendship built around a shared interest is more protective than any social skills class."},
  ]
 },
 {
  id: "38",
  title: "Parents and carers: support, and the cost of coping",
  explanation: "Objective: by the end of this lesson you should be able to describe what parent and carer support should provide, and to recognise carer burnout as a clinical issue rather than a failure of devotion. Parents of neurodivergent children face higher stress, sleep disruption, financial cost and judgment from strangers. The support with the best evidence is practical and behavioural: parent training in strategies, respite, clear information and help navigating services. Advice to try harder, or to be more consistent, increases guilt without increasing capacity.",
  example: "Consider two parents of the same child. The first receives a diagnosis and a leaflet. The second receives a diagnosis, four sessions of parent training, a named contact for school issues, and access to respite twice a month. The child's behaviour is identical. The second family functions, and the first is in crisis within a year. The difference is support, not parenting.",
  question: "What does the evidence support for parents and carers?",
  answer: "Practical behavioural training, respite and help navigating services, rather than general encouragement",
  distractor: "Stricter routines and consistent discipline, which is the main predictor of improvement",
  correction: "Consistency helps, but it is a skill that requires capacity, and capacity is what support provides. Telling an exhausted parent to be more consistent is asking them to generate the resource that is missing. Training plus respite plus navigation is effective because it adds capacity rather than demanding it.",
  depth: {
   definitions: "Parent training teaches strategies for behaviour, communication and routines. Respite is temporary care that gives the carer a break. Carer burnout is exhaustion from sustained care demands. Family accommodation is the adjustment of family life around a condition, which can become a maintaining factor if excessive.",
   mechanism: "Stress accumulates through sleep loss, unpredictability and judgement, and it degrades the very capacities that good parenting requires. That is why support that reduces load improves outcomes more than advice that increases effort. It is the same principle as accommodations for the child, applied to the adult.",
   secondExample: "Consider a mother told by a stranger in a supermarket to control her child. The judgment increases her stress, which reduces her patience, which worsens the situation. The professional response that helps is not reassurance but practical help with the next difficult outing.",
   mistake: "The usual errors are blaming parents, treating family accommodation as a parenting failure, and offering information without practical support. A fourth is ignoring the parent's own neurodivergence, which is common and often unrecognised.",
   application: "This matters for your own family and for how you talk to carers in a clinic. Ask what would reduce the load this week, and offer that rather than an explanation.",
   summary: "Carer stress is a clinical issue, not a character flaw. Practical training, respite and navigation help; exhortation does not. Family accommodation can maintain difficulties if it grows without limit. Many parents are themselves neurodivergent and unrecognised.",
  },
  tips: [
   {kind: 'key', text: "Ask what would reduce the load this week. That question is more useful than any leaflet."},
   {kind: 'warning', text: "Do not tell an exhausted carer to be more consistent. Consistency is what support is for."},
   {kind: 'relevance', text: "If you are the carer, your own assessment may be overdue."},
  ]
 },
 {
  id: "39",
  title: "Independence, one skill at a time",
  explanation: "Objective: by the end of this lesson you should be able to break independence skills into teachable units, and to design instruction that survives the absence of motivation. Independence is a set of specific routines rather than a general capacity. Cooking, laundry, money, transport, appointments and paperwork each break into steps, and each step can be supported. The common failure is teaching a whole routine at once and abandoning it when the first step is missed.",
  example: "Consider a young adult who cannot manage money. A course on budgeting has no effect. A bank app with a weekly transfer, a visual bill calendar and one recurring expense automated produces control within a month. The skill was never the theory; it was the routine and the reminders. Now consider cooking: one meal, repeated until it is automatic, then a second meal. Ten meals learned one at a time is competence; a cookery course is information.",
  question: "Why is teaching one routine at a time more effective than a broad life skills programme?",
  answer: "Because routines are specific and become automatic through repetition, while broad programmes supply information without establishing a habit",
  distractor: "Because people with ADHD cannot learn more than one skill at a time, so pace must be permanently slow",
  correction: "The pace is temporary, not permanent. One routine at a time allows automation, and automation frees capacity for the next one. That is how everyone learns complex skills; the difference is the amount of external scaffolding required and the tolerance for failure during the process.",
  depth: {
   definitions: "A routine is a sequence performed with little decision. Automation reduces the executive cost of a task. Scaffolding is support removed as competence grows. Task analysis breaks a skill into steps.",
   mechanism: "Decisions consume capacity, and a routine removes decisions by fixing the sequence and the environment. That is why automating a bill is more reliable than remembering it. The same logic applies to medication, laundry and meals: decision removal, not motivation, is the mechanism.",
   secondExample: "Consider two students moving to university. The first has been told to be organised. The second has a weekly laundry day, a recurring food order, a shared calendar and a reminder for each bill. The second is not more mature; the second has a system that works without maturity.",
   mistake: "The usual errors are teaching theory without a routine, expecting generalisation across domains, and removing scaffolding too early. A fourth is treating a lapse as evidence that the person cannot live independently.",
   application: "Choose one routine this month, automate what can be automated, and repeat it until it is boring. Boring is the goal, because boredom means it no longer costs anything.",
   summary: "Independence is a set of specific routines, not a general capacity. Automate decisions and repeat one routine until it is automatic. Scaffolding is removed gradually. Broad programmes supply information, not habits.",
  },
  tips: [
   {kind: 'key', text: "One routine per month, automated where possible. That pace produces a life."},
   {kind: 'warning', text: "Do not remove the scaffolding because the person had a good week."},
   {kind: 'relevance', text: "Boring routines are the foundation of an independent life, not a sign of limitation."},
  ]
 },
 {
  id: "40",
  title: "Work and study: disclosure, accommodations and the cost of passing",
  explanation: "Objective: by the end of this lesson you should be able to weigh the decision to disclose a diagnosis at work or university, and to request accommodations in a way that is likely to succeed. Disclosure is a trade: it unlocks protections and adjustments, and it risks stigma and being seen through the label. There is no universal right answer, and it can be staged: describe the need without the diagnosis, request an adjustment informally, and disclose formally only if necessary.",
  example: "Consider an employee who struggles with open plan noise. She can ask for a desk in a quieter area because of the noise, which is true and effective, without disclosing a diagnosis. Later, if she needs formal protection or a larger adjustment, she discloses to human resources with a letter from her clinician. The staged approach obtains the adjustment earlier and keeps control of the information.",
  question: "What is the advantage of requesting an adjustment without disclosing a diagnosis?",
  answer: "That the need can be met while the person keeps control of private information and avoids being defined by a label",
  distractor: "That disclosure is never advisable, because employers always discriminate",
  correction: "Disclosure is sometimes necessary and sometimes protective, particularly for formal accommodations, legal protections and access to support. The point is that it is a decision with costs and benefits, not a moral obligation. Staging it lets a person test the response before committing.",
  depth: {
   definitions: "Disclosure is telling an employer or institution about a diagnosis. An accommodation is an adjustment to how work is done. A reasonable adjustment is the legal term in many jurisdictions. Masking is the effortful concealment of difficulty.",
   mechanism: "Accommodations usually require a description of the barrier and the adjustment, not the label. That is why a request framed functionally is often granted without formal disclosure. Formal protection, however, usually depends on the institution knowing, which is the point at which disclosure becomes necessary.",
   secondExample: "Consider a student who needs extra time. The disability service requires evidence, so disclosure is unavoidable there. A part time job may need only a quiet place to take a break. Matching the request to the system avoids unnecessary disclosure.",
   mistake: "The usual errors are disclosing to everyone at once, disclosing to no one and then failing, and requesting adjustments without describing the barrier. A fourth is assuming a diagnosis automatically produces accommodations.",
   application: "This is a practical decision you or someone you advise will face. Prepare a one paragraph functional description of what you need and why, and use it at the level required.",
   summary: "Disclosure trades protection against stigma. Staged disclosure keeps control. Requests succeed when they describe a barrier and an adjustment. Formal protections may require formal disclosure. A functional description is the most portable tool.",
  },
  tips: [
   {kind: 'key', text: "Write one paragraph: what the barrier is, what helps, and what happens without it. Use it as needed."},
   {kind: 'warning', text: "Disclosing widely to avoid one awkward conversation is rarely a good trade."},
   {kind: 'relevance', text: "You can ask for quiet without explaining your childhood. The adjustment is what matters."},
  ]
 },
];
