import type {AdhdAutismLesson} from './level1';

/**
 * Level six: systems, ethics and advocacy.
 *
 * Rights and law, health care access, employment, burnout, research ethics, the
 * behavioural intervention debate, cure and prevention, media and self diagnosis,
 * a personal support plan, and the capstone audit that applies the whole course to
 * any claim the reader meets.
 */
export const adhdAutismLevel6: AdhdAutismLesson[] = [
 {
  id: "51",
  title: "Rights, accommodations and the law",
  explanation: "Objective: by the end of this lesson you should be able to describe the main legal frameworks that create entitlement to support, and to say what evidence an institution will ask for. In the United States, the Americans with Disabilities Act and Section 504 create rights to reasonable accommodation in work and education, and the Individuals with Disabilities Education Act creates entitlement to special education for eligible children. In the United Kingdom, the Equality Act uses the concept of reasonable adjustments. The frameworks differ in detail and share a structure: a disability is defined, a duty to accommodate is created, and a standard of reasonableness limits it.",
  example: "Consider an employee who needs a written brief rather than verbal instructions. Under the framework, the question is whether the adjustment is reasonable, which depends on cost, disruption and the size of the employer. A written brief is almost always reasonable; a personal assistant may not be. Knowing the structure lets a person make a request that is proportionate and therefore harder to refuse.",
  question: "What does reasonableness mean in accommodation law?",
  answer: "That the adjustment is assessed against cost, disruption and the resources of the organisation, not against whether the person deserves it",
  distractor: "That any adjustment a clinician recommends must be provided regardless of cost",
  correction: "A clinical recommendation carries weight as evidence of need, not as an absolute entitlement. The organisation may still argue that an adjustment is disproportionate, and the argument is decided on cost and disruption. That is why a request framed with a cheaper alternative is more likely to succeed.",
  depth: {
   definitions: "A reasonable adjustment is a change that removes a disadvantage. A disability is defined in law, not only clinically. An individualized education program is a US plan for special education. Support level is a clinical description of need.",
   mechanism: "The law creates a duty on organisations, which shifts the burden of accommodation from the individual to the institution. That is the practical reason rights matter: without them, every request is a favour that depends on goodwill. With them, refusal requires a reason that can be challenged.",
   secondExample: "Consider two students requesting extra time. The first has a report that describes a specific processing difference and the barrier it creates. The second has a diagnosis and no description. The first request is easier to grant because it explains the mechanism, and the law is concerned with the barrier rather than the label.",
   mistake: "The usual errors are assuming a diagnosis automatically produces accommodations, failing to describe the functional barrier, and treating a refusal as final when it may rest on an incorrect assumption about cost. A fourth is disclosing more than a request requires.",
   application: "This is how to make a request that is likely to succeed: name the barrier, propose the adjustment, offer a cheaper alternative if needed, and put it in writing. That structure travels across systems.",
   summary: "Law creates a duty to accommodate, limited by reasonableness assessed on cost and disruption. A diagnosis is evidence of need, not an entitlement. Describing the barrier makes a request grantable. Put requests in writing.",
  },
  tips: [
   {kind: 'key', text: "Name the barrier and propose the adjustment. That is the form that gets approved."},
   {kind: 'warning', text: "A clinical letter is evidence, not a guarantee. Reasonableness still applies."},
   {kind: 'relevance', text: "Requests in writing create a record that informal conversations do not."},
  ]
 },
 {
  id: "52",
  title: "Health care is a sensory environment, and that is a design choice",
  explanation: "Objective: by the end of this lesson you should be able to describe the barriers autistic and ADHD people meet in health care, and name the changes that improve access without any new technology. Waiting rooms are bright, loud and unpredictable. Appointments are short and rely on verbal description under time pressure. Examinations involve touch, smell and unfamiliar equipment. The result is that the people with the greatest need often receive the least usable care, and may avoid services until crisis.",
  example: "Consider a patient who needs a blood test. The waiting room is crowded, the chair is fixed, and the phlebotomist asks questions while preparing the needle. The patient cannot answer and cannot hold still, and the sample fails. A different arrangement, with a quiet room, a written explanation, a choice of arm and a signal to pause, produces a successful sample in two minutes. Nothing medical changed; the environment did.",
  question: "What is the cheapest change that improves health care access for this population?",
  answer: "Reducing sensory load and giving written, predictable information about what will happen",
  distractor: "Building specialist clinics, since mainstream services cannot be adapted",
  correction: "Specialist clinics help a minority and leave most people unserved. The changes that work are ordinary: a quiet corner, a predictable sequence, a written plan, a longer appointment, a familiar person. Those are affordable and they improve care for everyone, which is the universal design argument.",
  depth: {
   definitions: "Sensory load is the total demand on processing. A reasonable adjustment in health care includes environmental and communication changes. Interoception affects the ability to report symptoms accurately. A pre visit plan describes what will happen.",
   mechanism: "Pain, anxiety and sensory demand compete for the same capacity needed to describe symptoms and cooperate with examination. That is why an appointment can fail for reasons unrelated to the medical problem. Reducing demand restores capacity, which improves both the history and the examination.",
   secondExample: "Consider a patient who cannot tolerate a blood pressure cuff because of the pressure sensation. A manual reading with warning and a pause signal produces a measurement. Without it, the record says unable to obtain, which becomes a gap in care that follows the person.",
   mistake: "The usual errors are attributing a failed appointment to non cooperation, relying only on verbal information, and scheduling sensitive examinations without preparation. A fourth is assuming that a specialist service removes the need to adapt mainstream care.",
   application: "This is what to ask for as a patient: the first appointment of the day, a quiet space, written instructions, a pause signal and a familiar escort. Each is small and each changes the outcome.",
   summary: "Health care environments create barriers through sensory load, time pressure and unpredictability. Quiet space, written information, longer appointments and pause signals improve access at low cost. A failed appointment is usually a design failure, not a patient failure.",
  },
  tips: [
   {kind: 'key', text: "Ask for the first appointment of the day and a quiet space. Both are usually available."},
   {kind: 'warning', text: "Do not accept unable to obtain as a final answer. It is a gap in care."},
   {kind: 'relevance', text: "You are allowed to bring a written summary of what you need. It works."},
  ]
 },
 {
  id: "53",
  title: "Work: the gap and what actually closes it",
  explanation: "Objective: by the end of this lesson you should be able to describe the employment gap for autistic and ADHD adults, explain the factors that maintain it, and name the interventions with evidence. Autistic adults are employed at much lower rates than the general population, and those in work are often overqualified for their roles. The gap is not explained by ability. It is maintained by interview formats, sensory environments, unclear expectations, discrimination and a lack of support after hiring.",
  example: "Consider an autistic applicant with strong technical skills who fails interviews because they cannot manage small talk and hypothetical scenarios. A work trial, a structured skills test, or a supported internship produces a hire that an interview would have lost. Now consider a new employee who is fine for three months and then burns out because the office is open plan and the manager gives verbal instructions. The hire was successful and the support was absent.",
  question: "What explains the employment gap better than ability?",
  answer: "Recruitment formats, environments and the absence of support after hiring, rather than a lack of skill",
  distractor: "The severity of the condition, since more severe autism prevents employment entirely",
  correction: "Employment rates vary enormously between autistic people with similar support needs, which a severity explanation cannot accommodate. What varies is the employer and the process. That is why interventions target hiring and retention rather than the individual's deficits.",
  depth: {
   definitions: "Underemployment is work below the person's skill level. A work trial is a paid or unpaid period of assessment in the role. Supported employment provides ongoing help in the workplace. Disclosure is telling an employer about a diagnosis.",
   mechanism: "Interviews measure impression management under time pressure, which is unrelated to most job performance. Open plan offices impose sensory load that reduces capacity. Unwritten expectations require inference. Each barrier is environmental, and each can be changed, which is why the gap is a design problem.",
   secondExample: "Consider two employers hiring for the same role. The first uses a panel interview. The second uses a paid trial day with a written brief. The second hires more people who go on to perform well, because it measures the job rather than the performance of being interviewed.",
   mistake: "The usual errors are blaming the individual's social skills, assuming a job offer is the end of the problem, and treating accommodations as favours. A fourth is measuring success by hiring rate alone, when retention is the harder half.",
   application: "This shapes what to ask for: a written brief, a quieter desk, clear priorities, and a named person for questions. It also shapes what to look for in an employer, which is often more predictive of success than the role itself.",
   summary: "The employment gap is not explained by ability. Interviews, environments and missing post hire support maintain it. Structured assessment and supported employment improve hiring and retention. Retention is the harder problem.",
  },
  tips: [
   {kind: 'key', text: "Ask for a paid trial or a skills test instead of an interview. It measures the job."},
   {kind: 'warning', text: "A job offer is not the finish line. The first three months decide whether it lasts."},
   {kind: 'relevance', text: "The environment predicts burnout more reliably than the job title."},
  ]
 },
 {
  id: "54",
  title: "Autistic burnout is not depression",
  explanation: "Objective: by the end of this lesson you should be able to distinguish autistic burnout from depression, describe what causes it, and name the recovery conditions. Autistic burnout is a state of exhaustion, reduced tolerance and loss of skills resulting from sustained masking, sensory load and demands that exceed capacity. It overlaps with depression and differs in its drivers and its treatment: rest, reduced demand, removal of the masking requirement and time. Antidepressants may help a co-occurring depression and do not address a burnout caused by chronic overload.",
  example: "Consider an adult who collapses after a year of a demanding job with heavy social masking. Sleep is poor, tolerance for noise is gone, and skills that were reliable have become difficult. Treated as depression, the plan is an antidepressant and encouragement to socialise. Treated as burnout, the plan is reduced demand, a quiet period, help with the practical load and a changed environment. The second addresses the cause; the first may add side effects to an unaddressed problem.",
  question: "What distinguishes autistic burnout from depression?",
  answer: "Its drivers are chronic masking and overload, and recovery depends on reducing demand rather than on mood treatment alone",
  distractor: "It is a mild form of depression that resolves with rest and does not need assessment",
  correction: "The overlap is real and both can be present, which is why assessment matters. The distinction is causal: if the exhaustion follows sustained masking and sensory load, removing the load is necessary. Calling it mild misses the loss of function, which can be severe and prolonged.",
  depth: {
   definitions: "Burnout is exhaustion from sustained demands that exceed capacity. Masking is the suppression of natural behaviour. Skill regression is the loss of previously reliable abilities. Recovery is the process of restoring capacity.",
   mechanism: "Sustained masking and sensory load consume resources continuously, so capacity is spent on coping rather than on living. When the reserve is exhausted, previously automatic skills become effortful, which looks like deterioration and is often described by the person as losing themselves. Recovery requires the load to fall, which is why rest alone without environmental change often fails.",
   secondExample: "Consider a student who manages a demanding course by masking all day and recovering in the evening. Add a part time job and the recovery time disappears. Within a term, essays are impossible and the student is diagnosed with depression. Reducing the load and restoring recovery time produces improvement that medication alone did not.",
   mistake: "The usual errors are treating burnout as depression only, recommending more social engagement, and returning to the same load after a rest. A fourth is interpreting skill loss as deterioration of the condition rather than as exhaustion.",
   application: "This is the most practically important lesson for anyone who masks. Recovery needs reduced demand, protected recovery time and an environment that does not require permanent performance. Those are conditions, not attitudes.",
   summary: "Autistic burnout is exhaustion from sustained masking and overload, with loss of previously reliable skills. It overlaps with depression and differs in cause and treatment. Recovery requires reduced demand, not just rest or encouragement. Returning to the same load reproduces it.",
  },
  tips: [
   {kind: 'key', text: "If skills have dropped after a period of heavy masking, treat the load first."},
   {kind: 'warning', text: "More social engagement is the wrong prescription for burnout. It is more demand."},
   {kind: 'relevance', text: "This is the lesson to reread when you are exhausted and being told to try harder."},
  ]
 },
 {
  id: "55",
  title: "Research: who is studied, who is asked, who benefits",
  explanation: "Objective: by the end of this lesson you should be able to describe the main ethical problems in research on ADHD and autism, and explain what participatory research changes. Research has historically studied autistic people rather than with them, focused on deficits and causes rather than on support and quality of life, excluded people with intellectual disability and limited speech, and produced findings used to justify harmful interventions. Participatory research involves the community in choosing questions, designing methods and interpreting results, which changes what gets studied as well as how.",
  example: "Consider two studies of a support programme. The first measures symptom reduction as judged by staff. The second, designed with autistic advisors, measures whether participants can do things they wanted to do and whether they would recommend it. The second may show a smaller symptom effect and a larger benefit, and it answers a question the community actually asked.",
  question: "What does participatory research change?",
  answer: "It changes which questions are asked and how outcomes are defined, not only how data are collected",
  distractor: "It replaces statistical methods with personal testimony, which makes the research less rigorous",
  correction: "Participation does not replace methods; it changes the question and the outcome. A study can remain randomised and rigorous while asking whether people can work, sleep or leave the house. That is a different measure of success, not a lower standard of evidence.",
  depth: {
   definitions: "Participatory research involves the community as partners. A community advisory board reviews design and dissemination. Outcome selection is the choice of what to measure. Co-production is shared control of the research process.",
   mechanism: "Research priorities are shaped by funders' interests and by what is easy to measure, which is why symptom scales dominate and quality of life measures lag. Involving the community shifts the marginal question from whether a behaviour changed to whether a life improved. That shift also reduces the risk of research that is technically sound and practically useless.",
   secondExample: "Consider a trial of a communication intervention where the primary outcome is words spoken. Advisors point out that the outcome people care about is whether they can express a choice. Adding that measure changes the conclusion and the recommendation.",
   mistake: "The usual errors are assuming community involvement compromises rigour, consulting a single person and calling it participation, and measuring only what is convenient. A fourth is excluding people with limited speech from research about them.",
   application: "This shapes how to read a study: who chose the outcome, who was included, and who benefits. It also shapes how to judge a service, which should be able to say what its users asked for.",
   summary: "Research has studied rather than involved autistic people, focused on deficits and excluded the most affected. Participatory research changes questions and outcomes. Rigour and participation are compatible. Ask who chose the outcome and who was excluded.",
  },
  tips: [
   {kind: 'key', text: "Ask who chose the outcome measure. That answer reveals what the study was for."},
   {kind: 'warning', text: "Excluding people with limited speech from research about them is a scientific and ethical failure."},
   {kind: 'relevance', text: "A service that cannot name what its users asked for is guessing."},
  ]
 },
 {
  id: "56",
  title: "Behavioural intervention: history, evidence and the argument",
  explanation: "Objective: by the end of this lesson you should be able to describe the origins of applied behaviour analysis, what the evidence shows for early intensive behavioural intervention, and why many autistic adults oppose it. Applied behaviour analysis uses principles of reinforcement to teach skills and reduce behaviours. Early intensive programmes have evidence for improving IQ scores, language and adaptive behaviour in some children. Many autistic adults describe such programmes as compliance training that suppressed regulation and taught masking, and they point to the absence of long term outcome data on wellbeing. Both the evidence and the criticism are real.",
  example: "Consider two descriptions of the same programme. A clinician describes gains in language and adaptive scores, which are measurable and real. An adult who went through it describes being taught not to move their hands, not to repeat words, and to make eye contact, and says they learned to perform rather than to communicate. The second is testimony, not a trial, and it identifies a harm the trials did not measure.",
  question: "Why can a programme show measured gains and still be criticised?",
  answer: "Because the measures captured skills and compliance while missing the cost to wellbeing and the suppression of self regulation",
  distractor: "Because the measured gains are fabricated by researchers who support the programme",
  correction: "Gains on standardised measures are usually genuine. The criticism is about what was measured and what was not: distress during sessions, loss of regulation strategies, and long term wellbeing. A trial can be internally valid and still answer a narrow question, which is why the choice of outcome is an ethical decision.",
  depth: {
   definitions: "Applied behaviour analysis applies reinforcement principles to behaviour. Early intensive behavioural intervention is a high hour programme for young children. Compliance training teaches obeying instructions. Masking is the suppression of natural behaviour.",
   mechanism: "Reinforcement changes behaviour reliably, which is why the approach produces measurable gains. The same mechanism can teach a child to suppress regulation, because the reinforcement is contingent on appearing typical. Whether that is a benefit depends entirely on what is reinforced, which is why the goals of a programme matter as much as its method.",
   secondExample: "Consider a programme that teaches a child to ask for a break using a card, and one that teaches a child to sit still without breaks. Both use reinforcement. The first builds communication and autonomy; the second builds compliance and endurance, and the second is what many autistic adults describe.",
   mistake: "The usual errors are treating the method as either wholly good or wholly abusive, ignoring goal selection, and dismissing adult testimony as anecdote. A fourth is evaluating a programme only by the child's behaviour during sessions.",
   application: "This shapes what to ask about any behavioural programme: who sets the goals, is there a communication method, are regulation behaviours targeted for reduction, and is distress measured. Those questions separate skill building from compliance training.",
   summary: "Behavioural intervention has measured evidence for skills and adaptive behaviour. Many autistic adults describe harms the trials did not measure. The goals, not only the method, determine whether it builds autonomy or compliance. Ask who sets the goals and whether distress is measured.",
  },
  tips: [
   {kind: 'key', text: "Ask who chose the goals. A programme that targets hand flapping has answered the question for you."},
   {kind: 'warning', text: "Do not dismiss adult testimony because it is not a trial. It identifies outcomes the trials omitted."},
   {kind: 'relevance', text: "A programme should make a person more able to communicate, not less noticeable."},
  ]
 },
 {
  id: "57",
  title: "Cure, prevention and the history that should not be repeated",
  explanation: "Objective: by the end of this lesson you should be able to explain why cure and prevention language is contested, and to describe the historical episode that makes the contest serious. Autism and ADHD are described by some as conditions to be treated and by others as forms of human variation to be accommodated. The history includes eugenic sterilisation, institutionalisation, and research programmes aimed at eliminating autistic people, which is why prevention language carries weight beyond semantics. Most autistic advocacy organisations oppose cure research and support research on support and quality of life.",
  example: "Consider a grant announcement for research to prevent autism. To a funder it may read as reducing suffering. To an autistic adult it reads as research to ensure people like them are not born. Both readings are reasonable from their premises, and the difference is not resolvable by evidence, which is why it is an ethical disagreement that has to be named rather than assumed away.",
  question: "Why is cure language contested rather than merely a matter of preference?",
  answer: "Because it connects to a history of eugenics and to research aimed at eliminating a group of people, not only at reducing suffering",
  distractor: "Because autistic people are never distressed by their condition and therefore need no treatment",
  correction: "Distress and disability are real, and the argument is not that nobody suffers. The objection is to framing a person's existence as a pathology to be eliminated, and to a research agenda that treats prevention as the goal. Support, accommodation and treatment of co-occurring conditions are not the same as prevention.",
  depth: {
   definitions: "Eugenics is the selective reduction of a population's reproduction. Cure research aims to remove the condition. Prevention research aims to stop it occurring. Neurodiversity is the position that variation is normal.",
   mechanism: "Language shapes funding, and funding shapes what exists. If prevention is the goal, support research is underfunded, which is exactly the pattern advocates describe. That is why the dispute is practical as well as moral: it determines what help gets invented.",
   secondExample: "Consider two research programmes. The first aims to identify prenatal markers to reduce incidence. The second aims to improve employment outcomes and communication access. Both are research; they would produce different worlds for the same people.",
   mistake: "The usual errors are dismissing the concern as political correctness, assuming all autistic people agree, and using support needs as evidence for prevention. A fourth is treating a disagreement about values as a factual dispute that more data would settle.",
   application: "This shapes how to read a funding announcement, a news story or a charity's mission. Ask what the research would change for people alive now. That question is the practical test.",
   summary: "Cure and prevention language connects to eugenic history and to research agendas that people find threatening. Distress is real and support is not prevention. Language determines funding and therefore what gets built. Ask what a programme changes for people alive now.",
  },
  tips: [
   {kind: 'key', text: "Ask what the research changes for people alive today. It is the most useful filter."},
   {kind: 'warning', text: "Do not use visible suffering as an argument for prevention. Support is the answer to suffering."},
   {kind: 'relevance', text: "This is a live disagreement inside the community. Expect autistic people to disagree."},
  ]
 },
 {
  id: "58",
  title: "Media, stigma and self diagnosis",
  explanation: "Objective: by the end of this lesson you should be able to evaluate media coverage of ADHD and autism, describe the function of self diagnosis, and explain why the debate about it is mostly about access. Media coverage tends to oscillate between tragedy and inspiration, both of which flatten people into symbols. Self diagnosis is common because assessment is slow, expensive or unavailable, and because community language often describes an experience before a clinic has a name for it. The clinical question is not whether self diagnosis is legitimate but what a person needs next.",
  example: "Consider a person who recognises themselves in autistic accounts, has read widely, and cannot access assessment for two years. They describe themselves as autistic. A clinician who insists they are not, in the absence of an assessment, has substituted an opinion for evidence and lost the opportunity to help. A clinician who takes the description seriously, offers practical support and refers for assessment does both.",
  question: "What is the most useful clinical response to self diagnosis?",
  answer: "Take the description seriously, offer practical support, and arrange assessment where it would change something",
  distractor: "Refuse any support until a formal diagnosis is confirmed, to avoid encouraging inaccurate labels",
  correction: "Withholding support until a diagnosis delays help for people who are struggling now, and the assessment may be years away. Support can be given for the described difficulty without certifying a label. Certification matters for services and legal protections, which is a separate question from whether a person deserves help.",
  depth: {
   definitions: "Self diagnosis is identifying with a condition without formal assessment. Stigma is a social devaluation attached to a characteristic. Representation is how a group appears in media. diagnostic access is the availability of assessment.",
   mechanism: "Media frames shape public understanding and therefore funding and sympathy. Tragedy framing invites pity and prevention; inspiration framing invites applause and neglects support. Both obscure ordinary lives. Self diagnosis arises where access is poor, which is why it clusters in under served populations.",
   secondExample: "Consider a news story about a child who cannot attend school and a story about an autistic scientist. Both are true and neither describes most autistic people, who live unremarkable lives with specific support needs. The absence of that ordinary story is what makes the extremes look like the whole.",
   mistake: "The usual errors are treating self diagnosis as malingering, treating a formal diagnosis as the only route to help, and believing media representation. A fourth is assuming the community speaks with one voice.",
   application: "This shapes how to talk about yourself and how to answer someone who says they think they are autistic. The useful response is practical, and certification can follow.",
   summary: "Media oscillates between tragedy and inspiration and misses ordinary life. Self diagnosis arises from poor access. The clinical response is support now and assessment where it changes something. Representation shapes funding and sympathy.",
  },
  tips: [
   {kind: 'key', text: "Offer help for the difficulty before the paperwork. The difficulty is real either way."},
   {kind: 'warning', text: "Do not treat a media image as a description of a population."},
   {kind: 'relevance', text: "Community accounts often describe a pattern years before a clinic names it."},
  ]
 },
 {
  id: "59",
  title: "Building a support plan that survives a bad week",
  explanation: "Objective: by the end of this lesson you should be able to assemble a personal support plan from the course, with the smallest set of elements that addresses sleep, load, environment, communication and review. A plan is not a list of everything you have learned. It is a short set of defaults that operate when you are tired, plus a small number of rules for when things go wrong. The test of a plan is whether it survives a bad week, not whether it is complete.",
  example: "Consider two plans. The first has twenty items including meditation, journaling, meal planning, exercise and a colour coded calendar. It fails in week two. The second has four: a fixed wake time, one visible task list, ear defenders in the bag, and a rule that a bad day means reducing demand rather than adding effort. The second is still running a year later, and it can be extended.",
  question: "What makes a support plan likely to survive?",
  answer: "A small number of defaults that require no decision, plus a rule for bad days",
  distractor: "Comprehensive coverage of every difficulty, since a complete plan leaves nothing to chance",
  correction: "Completeness is the enemy of maintenance. Every element needs to be maintained, and maintenance consumes the capacity the plan is meant to protect. A minimal plan with a bad day rule covers most situations and stays in place, which is worth more than a perfect plan abandoned in a fortnight.",
  depth: {
   definitions: "A default is an action taken without a decision. A bad day rule is a pre agreed reduction in demand. A review date is a scheduled check. Load is the total demand on capacity.",
   mechanism: "Decisions are expensive, so a plan that requires choices fails exactly when capacity is lowest. Defaults remove choice. A bad day rule prevents the common pattern of responding to exhaustion by trying harder, which deepens it.",
   secondExample: "Consider a student whose plan includes a rule: if I have missed two days, I contact the tutor and ask for an extension rather than catching up silently. The rule converts a spiral into an action, and it works because it was decided in advance.",
   mistake: "The usual errors are building a plan that requires energy to run, omitting the bad day rule, and never reviewing. A fourth is copying someone else's plan, which is designed for their profile.",
   application: "Write four defaults and one rule this week. Put them where you will see them, and review in a month. That is the whole method, and it is the course in one page.",
   summary: "A plan should be minimal, default driven and include a bad day rule. Completeness causes abandonment. Decisions fail when capacity is low. Review monthly and extend only what survives.",
  },
  tips: [
   {kind: 'key', text: "Four defaults and one bad day rule. If it needs more, it will not survive."},
   {kind: 'warning', text: "A plan that requires motivation to maintain is not a plan. It is an intention."},
   {kind: 'relevance', text: "This is yours to design. Nobody else's plan will fit your profile."},
  ]
 },
 {
  id: "60",
  title: "Capstone: auditing a claim about ADHD or autism",
  explanation: "Objective: by the end of this lesson you should be able to take any claim about ADHD or autism and produce a structured judgement of what it is worth. The audit has four passes. The claim: what exactly is being asserted, about whom, and in what terms. The evidence: what study or data supports it, with what design and comparison. The measures: do they capture what the claim asserts, and who chose them. The consequence: if the claim is true, what should change, and for whom. Four sentences, and most claims sort themselves.",
  example: "Consider the claim that a supplement improves attention in ADHD. The claim is a symptom improvement in a clinical population. The evidence is one small randomised trial with a parent rating as the outcome and no blinded assessment. The measure captures reported attention, not function. The consequence, if true, is a modest symptom change, not a change in school or work. The audit concludes: weak evidence for a small reported effect, no evidence for function, do not spend much. That conclusion took four minutes and will not be reversed by a marketing page.",
  question: "Which pass is most often skipped, and most often decisive?",
  answer: "The measures, because a study can be well designed and still measure something that does not support the claim made",
  distractor: "The evidence pass, because most claims have no study behind them at all",
  correction: "Many claims do have studies, which is why the measure pass is decisive. A randomised trial measuring a proxy with unblinded raters can support a much weaker claim than its abstract states. Checking what was measured, and who chose it, is where careful readers separate a finding from a headline.",
  depth: {
   definitions: "A claim is a statement that can be true or false. Design is the structure that supports inference. A measure is the operational definition of the outcome. Consequence is what follows if the claim holds.",
   mechanism: "Claims fail in four places: they are vague, the design cannot support them, the measure does not capture them, or the consequence is trivial. Naming which pass failed turns a disagreement into a specific question that can be settled.",
   secondExample: "Consider the claim that early intervention changes adult outcomes. The design may be adequate, the measure may be IQ at four, and the consequence is asserted at forty. The gap between measure and consequence is where the claim is unsupported, and it is a gap of decades.",
   mistake: "A common error is to accept a claim because it is sympathetic, or reject it because the source is disliked. A second is to audit the statistics while ignoring what was measured. A third is to end without a consequence. A fourth is to treat the audit as a verdict on people rather than on a claim.",
   application: "This is the last lesson of the course and the one that protects all the others. It applies to papers, news, products, programmes and your own beliefs. The four passes are the whole method.",
   summary: "Audit the claim, the evidence, the measures and the consequence. Vague claims, inadequate designs, mismatched measures and trivial consequences are the four failure points. The measure pass is the most often skipped. End with what should change.",
  },
  tips: [
   {kind: 'key', text: "Four sentences: the claim, the evidence, the measure, the consequence. That is a complete audit."},
   {kind: 'warning', text: "Do not let a sympathetic claim skip the measures. That is how bad ideas become standard practice."},
   {kind: 'relevance', text: "You will use this on papers, products and your own assumptions for the rest of your life."},
  ]
 },
];
