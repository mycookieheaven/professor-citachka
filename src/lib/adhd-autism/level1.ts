import type {LessonDepth} from '../lesson-depth';
import type {ProfessorTip} from '../lesson-extras';

/**
 * Psychiatry: ADHD and autism. Level one, foundations and language.
 *
 * A dedicated course, separate from the general psychiatry department, on two
 * neurodevelopmental conditions that are commonly misunderstood, commonly co-occurring
 * and commonly diagnosed late. Level one establishes what each condition is, what a
 * diagnosis actually does, how the models of disability differ, and why recognition
 * fails so often for quiet children, girls and adults.
 */
export type AdhdAutismLesson = {
  id: string;
  title: string;
  explanation: string;
  example: string;
  question: string;
  answer: string;
  distractor: string;
  correction: string;
  depth: LessonDepth;
  tips: ProfessorTip[];
};

export const adhdAutismLevel1: AdhdAutismLesson[] = [
 {
  id: "01",
  title: "What ADHD is, and what the name gets wrong",
  explanation: "Objective: by the end of this lesson you should be able to define attention deficit hyperactivity disorder without the two errors the name invites, and to state what the diagnosis requires. ADHD is a neurodevelopmental condition, present from childhood, in which the regulation of attention, activity and impulse is inconsistent with what a situation demands. The name is misleading twice over. Attention is not absent: it is unevenly regulated, often available in abundance for something interesting and unavailable for something dull. And hyperactivity is not the core in every presentation, which is why the inattentive form is missed so often. A diagnosis requires a pattern of behaviour across more than one setting, present before adolescence, causing real impairment, and not better explained by something else.",
  example: "Consider two adults with the same diagnosis. The first cannot sit through a meeting but can work for six hours on a problem that interests her. The second is quiet, tidy and chronically late, loses things, and has never finished a project. Both meet criteria; neither matches the cartoon of a child climbing the furniture. Now consider a third person whose attention problems began after a bereavement. That is a different problem, because the criteria require an early and persistent pattern rather than a recent change, and the distinction changes what help is appropriate.",
  question: "Which feature is required for a diagnosis of ADHD?",
  answer: "A persistent pattern present from childhood that causes impairment in more than one setting",
  distractor: "Visible hyperactivity, since that is the defining feature of the disorder",
  correction: "Hyperactivity is one presentation, not the definition, and it is often absent in adults and in the inattentive form. What the criteria require is an early, persistent pattern with impairment across settings, and exclusion of better explanations. Requiring visible hyperactivity is how quiet children, and most girls, go unrecognised for years.",
  depth: {
   definitions: "A neurodevelopmental condition arises during development and affects how the brain grows and functions rather than being acquired in adulthood. Inattention, hyperactivity and impulsivity are the three symptom domains. Impairment means consequences in school, work, relationships or safety, not merely unusual behaviour.",
   mechanism: "The behavioural pattern reflects differences in the regulation of attention and inhibition rather than a simple lack of attention. Performance varies with interest, novelty, structure and immediate consequences, which is why a person can be focused in one context and unable to start in another. That variability is a feature of the condition, not evidence against it.",
   secondExample: "Consider a student who reads for hours and cannot copy a paragraph from a board. A teacher may conclude the first is proof of ability and the second is laziness. The chemistry of the situation differs: one task supplies its own reward, the other requires holding a plan in mind with no immediate feedback. Interpreting variability as inconsistency of character is the most common error made about ADHD, and it is a costly one.",
   mistake: "The usual errors are treating the name as the definition, assuming diagnosis requires hyperactivity, and reading good performance on an engaging task as evidence against the condition. A fourth is treating a recent change in attention as ADHD, when the criteria require an early and persistent pattern.",
   application: "This matters when reading a report, when explaining a diagnosis to someone, and when judging your own or another person's behaviour. Understanding variability also changes how support is designed: the goal is not to make attention constant but to make the environment supply what the person's regulation does not.",
   summary: "ADHD is an early, persistent neurodevelopmental pattern affecting attention, activity and impulse regulation. The name misleads: attention is variable rather than absent and hyperactivity is optional. Diagnosis requires impairment across settings and exclusion of other causes.",
  },
  tips: [
   {kind: 'key', text: "Judge by the pattern across settings and years, not by one good day or one bad meeting."},
   {kind: 'warning', text: "Never use a single impressive performance as proof that someone does not have ADHD. Variability is the condition."},
   {kind: 'relevance', text: "The quiet, tidy, always late presentation is the one that gets missed, and it is the one most likely to be you."},
  ]
 },
 {
  id: "02",
  title: "What autism is: a different developmental path, not a lesser one",
  explanation: "Objective: by the end of this lesson you should be able to describe autism in terms of development and support needs rather than severity, and to explain why the phrase autism spectrum is frequently misread. Autism is a lifelong developmental difference affecting social communication, sensory processing and the preference for predictability. It is described as a spectrum because the profile of strengths and difficulties varies widely between people, not because it runs from mildly to severely affected. A person who speaks fluently may need substantial support with sensory regulation, and a person who does not speak may live independently in other respects. Support needs are therefore described per domain, which is why the clinical categories now speak of support levels rather than severity.",
  example: "Consider two autistic adults. The first works as a software engineer, avoids phone calls, and becomes exhausted by open plan offices. The second does not use speech, communicates with a device, and needs help with daily living. Calling the first mild and the second severe tells you nothing useful about either: the first has high support needs in one domain and low in another, and the second may have robust skills that the label hides. The description that helps is the profile, not a point on a line.",
  question: "Why is autism described as a spectrum if not as a scale from mild to severe?",
  answer: "Because the profile of strengths and support needs varies across domains and between people, not along a single line",
  distractor: "Because symptoms become steadily more severe as intelligence decreases, which the spectrum summarises",
  correction: "Intelligence is a separate axis and autistic people span the full range, which is why linking severity to intelligence is both inaccurate and harmful. The spectrum describes variability in which domains are affected and how much support each requires. That is why two people with the same label can need entirely different help.",
  depth: {
   definitions: "A developmental difference emerges as the brain develops and affects how a person experiences and responds to the world. Social communication covers reciprocity, nonverbal signals and the pragmatics of language. Sensory processing covers hyper and hypo responsiveness. Support needs describe what help is required for a life the person wants, per domain.",
   mechanism: "Autism is strongly heritable and involves differences in how the brain integrates information, with atypical patterns of early connectivity and later specialisation. Those differences produce strengths in systemising, pattern detection and sustained focus as well as difficulties in rapid social inference and in tolerating unpredictable sensory input. The profile is uneven, which is the central fact that severity labels obscure.",
   secondExample: "Consider two autistic children in the same classroom. One is overwhelmed by noise and cannot work; the other seeks noise and cannot work in silence. One needs a quiet corner and headphones, the other needs movement and background sound. Both have sensory differences, and a single accommodation designed for one harms the other, which is why assessment has to describe the individual profile rather than apply a formula.",
   mistake: "The usual errors are treating the spectrum as a single severity line, equating speech with ability, and assuming that a fluent adult has low support needs. A fourth is describing autism only in terms of deficits, which omits the strengths that shape what support should preserve.",
   application: "This shapes how a report should be read, how a classroom should be arranged, and how an autistic colleague should be supported. It also matters personally: knowing your own profile lets you ask for specific accommodations instead of asking to be tolerated.",
   summary: "Autism is a lifelong developmental difference in social communication, sensory processing and predictability. The spectrum describes varied profiles, not a severity ranking. Support needs are described per domain, and speech is not a measure of ability. Strengths belong in the description.",
  },
  tips: [
   {kind: 'key', text: "Replace the question how severe with which domains, how much support, and what does this person do well. The second question is the one that produces help."},
   {kind: 'warning', text: "Do not use fluent speech as evidence of low support needs. Many autistic adults speak well and collapse after an hour of social demand."},
   {kind: 'relevance', text: "Your own profile is not a rank. Naming the domains where you need help is more useful than comparing yourself to someone else's label."},
  ]
 },
 {
  id: "03",
  title: "Diagnosis is a threshold, not a discovery",
  explanation: "Objective: by the end of this lesson you should be able to explain what a diagnostic threshold does, why the same person can receive different answers from different clinicians, and what that means for how much weight to place on a label. A diagnosis is an administrative decision that a pattern crosses a threshold of impairment and matches a defined set of criteria. The criteria are written by committees, revised between editions, and applied by humans who must judge whether a behaviour is present, how often, and whether it causes enough harm. None of that makes it arbitrary, but it does make it a judgement at the boundary rather than a laboratory result.",
  example: "Consider two assessments of the same adult. The first clinician counts a lifelong pattern across work and home and diagnoses ADHD. The second sees a person who holds a job and has a partner after years of exhausting compensation, judges impairment insufficient, and does not. Neither has done bad work: they weighed the same evidence differently at the threshold. Now consider a third assessment a decade later, when burnout has removed the compensation. The same history now reads as clearly impaired. The pattern did not change; the threshold judgement did.",
  question: "What does it mean that diagnosis is a threshold rather than a discovery?",
  answer: "That a clinician judges whether a pattern crosses a defined level of impairment, so borderline cases can be decided differently without error",
  distractor: "That diagnosis is unreliable, so the label should not be trusted for anything",
  correction: "A threshold does not make the tool worthless; it makes the boundary a judgement. Clear cases at either end are robust. The middle depends on who is assessing, what evidence they gather, and how much compensation is masking the difficulty. Knowing this argues for a thorough assessment, not for dismissing diagnosis.",
  depth: {
   definitions: "Criteria are the listed features required for a diagnosis. A threshold is the level of symptoms or impairment at which criteria are considered met. Compensation is the deliberate effort to appear non-disabled. Diagnostic overshadowing is attributing a treatable problem to an existing label.",
   mechanism: "Diagnostic systems categorise because services, research and insurance need categories, not because nature has sharp boundaries. Continuous traits are cut at a point chosen for practical reasons. Inter rater reliability is therefore highest for clear cases and lowest near the cut. When the cost of a false negative is a person left without support, and the cost of a false positive is a treatment they did not need, the threshold is also an ethical choice.",
   secondExample: "Consider a child who is struggling at school and is described as anxious, then as oppositional, then as autistic, over three years and three services. Each label was supported by the same behaviours seen through a different frame. The sequence is not evidence that all were wrong; it is evidence that the boundary between categories is thin, and that the assessment should gather history rather than only a snapshot.",
   mistake: "The usual errors are treating the label as a complete description of a person, treating a borderline decision as proof that the condition is invented, and failing to revisit a diagnosis when the picture changes. A fourth is letting an existing label explain away a new problem.",
   application: "Reading your own report, asking a clinician what evidence they need, and understanding why a second opinion is legitimate rather than disloyal. It also matters for services: a threshold decides access, which is why arguing about the boundary is often really arguing about resources.",
   summary: "Diagnosis applies a threshold to a continuous pattern, so borderline cases depend on judgement and evidence. Clear cases are robust and boundaries are not. Compensation can hide impairment from a single appointment. A label describes a pattern, not a whole person.",
  },
  tips: [
   {kind: 'key', text: "Ask what evidence the assessment collected and what threshold it applied. A good report can be audited; a label alone cannot."},
   {kind: 'warning', text: "A borderline result is not a verdict on whether your difficulties are real. It is a statement about where you sat relative to a line."},
   {kind: 'relevance', text: "If you were told you did not meet criteria while compensating heavily, that is information about the assessment, not about you."},
  ]
 },
 {
  id: "04",
  title: "Two models of disability, and why both are useful",
  explanation: "Objective: by the end of this lesson you should be able to state the medical and social models, identify what each explains well, and explain why the useful question is usually about both. The medical model locates disability in the person: something is atypical inside them, and the response is diagnosis and treatment. The social model locates disability in the environment: stairs disable a wheelchair user, and an open plan office disables a person who cannot filter noise. Each model captures something the other misses, and each fails when used alone.",
  example: "Consider a dyslexic student. The medical model explains why reading is effortful and supports an evidence-based intervention. The social model explains why a timed written exam is a poor test of understanding and supports extra time. Use only the first and you spend years trying to fix a person who could also be accommodated. Use only the second and you withhold an intervention that genuinely helps. The two answers are not rivals; they address different parts of the same problem.",
  question: "What does the social model add that the medical model leaves out?",
  answer: "It explains that much of the disability comes from environments and expectations that exclude a person, not only from the person's differences",
  distractor: "It proves that medical treatments for neurodevelopmental conditions are never appropriate",
  correction: "The social model does not deny biology; it denies that biology is the whole story. A ramp does not make stairs imaginary, and environmental change does not make a reading difficulty disappear. The strong claim is that exclusion is produced by design decisions, and the practical claim is that changing the environment is often cheaper and more effective than changing the person.",
  depth: {
   definitions: "The medical model treats disability as a defect in the individual to be diagnosed and treated. The social model treats disability as the product of barriers erected by society. The biopsychosocial model combines biological, psychological and social factors. Ableism is the assumption that non-disabled ways of being are superior.",
   mechanism: "Environmental barriers work through mismatch: a task demands a capacity the environment has not accommodated. That is why the same person is disabled in one setting and not another, which a purely individual account cannot explain. Meanwhile an individual account is necessary to explain why two people in the same environment fare differently.",
   secondExample: "Consider two autistic adults in the same office. One is fine with a written brief and a quiet desk; the other needs the same. Add a manager who insists on spontaneous verbal updates in a noisy room and one of them fails while the other copes. The difference is environmental demand, not a change in either person.",
   mistake: "The usual errors are treating the medical model as the only rigorous one or the social model as the only humane one. A third is using the social model to deny support needs. A fourth is using the medical model to justify trying to make a person indistinguishable from their peers.",
   application: "This frames every decision about support: what to change in the person and what to change around them. It also frames how to read research, because a study measuring behaviour change may be measuring adaptation to an environment rather than improvement.",
   summary: "The medical model locates disability in the individual and the social model in the environment. Each explains part of the picture and fails alone. The useful question is which barrier can be removed and which capacity can be supported. Neither model justifies denying help or demanding normalisation.",
  },
  tips: [
   {kind: 'key', text: "For any difficulty ask two questions: what does this person need to learn, and what does this environment need to change. Most problems improve when both are answered."},
   {kind: 'warning', text: "Do not use the social model to argue that support or treatment is unnecessary. Accommodation and intervention are complementary."},
   {kind: 'relevance', text: "You will meet both models in clinics and in advocacy. Knowing which is being used tells you what a recommendation is really about."},
  ]
 },
 {
  id: "05",
  title: "Neurodiversity: what the idea claims, and what it does not",
  explanation: "Objective: by the end of this lesson you should be able to state the neurodiversity position accurately, distinguish it from two misreadings, and evaluate where it helps and where it collides with clinical practice. Neurodiversity is the observation that variation in brain function and behaviour is normal within a population, in the same sense that biodiversity is normal within an ecosystem. It does not claim that no differences cause difficulty, and it does not claim that support is unnecessary. Its practical claim is that a difference should not be treated as a defect by default, and that much of the disability experienced comes from environments built for the majority.",
  example: "Consider a workplace that installs bright fluorescent lighting and open seating. An autistic employee cannot work there and asks for a quiet desk. One reading says the employee has a sensory deficit; the neurodiversity reading says the office was designed for one kind of person and the request is a design correction. The second reading does not deny that the employee has a different sensory system, and it does not remove the need for the desk. It changes who is described as the problem.",
  question: "Which statement is consistent with neurodiversity?",
  answer: "That variation is normal and much of the difficulty comes from environments designed for the majority, while support needs are still real",
  distractor: "That neurodevelopmental conditions are not disabilities at all, so no adjustments or treatments are needed",
  correction: "That is the misreading most often used to dismiss the concept. Neurodiversity is a claim about variation and about where disability is produced, not a claim that nobody struggles. People who hold it disagree among themselves about treatment, which is why the position has to be stated precisely rather than waved at.",
  depth: {
   definitions: "Neurodiversity describes the natural range of neurological function in a population. Neurodivergent describes a person whose function differs from the dominant norm. The pathology paradigm treats difference as disorder; the neurodiversity paradigm treats it as variation. Neither paradigm denies that some experiences are disabling.",
   mechanism: "The concept shifts the default from correction to accommodation, which changes what counts as a successful outcome. Under the pathology paradigm success means becoming less visibly different; under the neurodiversity paradigm success means functioning well with support. That shift has practical consequences for how research endpoints and service goals are chosen.",
   secondExample: "Consider two goals for an autistic child who covers their ears in a noisy canteen. The first goal is to stop covering the ears. The second is to make the canteen tolerable, or to allow a quieter place to eat. The first treats the behaviour as the problem; the second treats the noise as the problem. Which goal is chosen determines everything that follows, and both are defensible in different circumstances.",
   mistake: "The usual errors are treating neurodiversity as a denial of disability, using it to refuse supports, and treating the medical model as incompatible with it. A fourth is assuming all neurodivergent people share one political position on treatment.",
   application: "This concept shapes how to talk about yourself, how to ask for accommodations, and how to read a professional's recommendations. A clinician who speaks only of deficits and normalisation is working from one paradigm, and that is worth noticing.",
   summary: "Neurodiversity claims that variation is expected and that disability is partly produced by environments. It does not deny support needs and does not forbid treatment. The paradigm determines what a successful outcome is. People within the movement disagree, so state the position rather than assume it.",
  },
  tips: [
   {kind: 'key', text: "Separate the empirical claim from the political one. The empirical claim is about variation; the political claim is about who should adapt."},
   {kind: 'warning', text: "Do not let anyone use neurodiversity to deny you an accommodation. The concept argues for more accommodation, not less."},
   {kind: 'relevance', text: "This is the frame you will hear from autistic and ADHD communities, and the one most often misreported in clinical writing."},
  ]
 },
 {
  id: "06",
  title: "Prevalence: why the numbers keep changing",
  explanation: "Objective: by the end of this lesson you should be able to explain why estimates of how common ADHD and autism vary so much, and to read a prevalence figure with the right questions. Prevalence is the proportion of a population with a condition at a point in time. For neurodevelopmental conditions it depends on the definition used, the criteria edition, how hard the study looked, who was included, and whether it counted diagnosis or measured traits. A change in any of those changes the number without changing a single person.",
  example: "Consider two surveys run ten years apart. The first counted children with a clinical diagnosis recorded in a school record. The second screened every child and assessed those who screened positive. The second will find more cases, because it does not depend on access to services. Now consider a change in criteria that lowers the threshold, or a change in awareness that leads parents to seek assessment. Each produces a rise in recorded prevalence that is not a rise in the underlying rate.",
  question: "Why can recorded prevalence rise without the underlying rate changing?",
  answer: "Because awareness, access, criteria and case finding methods can all increase the number of people identified",
  distractor: "Because prevalence measures the number of new cases each year, which always rises over time",
  correction: "That confuses prevalence with incidence. Prevalence counts everyone with the condition at a time, incidence counts new cases. What usually changes is ascertainment, not biology: better screening, more services, wider criteria and greater willingness to diagnose all raise the count. That is why a rising figure is not automatically an epidemic.",
  depth: {
   definitions: "Prevalence is the proportion with a condition at a time. Incidence is the rate of new cases. Ascertainment is how completely cases are identified. Diagnostic substitution is a shift from one label to another, which raises one count while lowering another.",
   mechanism: "Measured prevalence equals true prevalence multiplied by the probability of being detected. Improvements in detection move the measured number towards the true one, so a rise can mean the estimate is getting more accurate rather than the population changing. Conversely, a well resourced population with high awareness may report more than a poorer one with the same underlying rate.",
   secondExample: "Consider autism prevalence reported as one in a hundred in one country and one in forty in another. The difference may reflect diagnostic practice, age of assessment, availability of adult diagnosis, or which conditions are counted under the same label. Without the methods, the comparison is between two health systems rather than two populations.",
   mistake: "The usual errors are reading a rise as an epidemic, comparing figures from different definitions, and assuming a low figure means the condition is rare. A fourth is forgetting that adults are often missing from child based surveys.",
   application: "This matters when reading news about rising rates and when a service claims a number. It also matters personally: many adults were never counted in any survey, which is why late diagnosis is common rather than surprising.",
   summary: "Prevalence depends on definition, criteria, detection and access, so a rising figure is usually a change in ascertainment. Measured prevalence equals true prevalence times probability of detection. Comparing figures across systems is comparing methods. Adults are the most undercounted group.",
  },
  tips: [
   {kind: 'key', text: "When you see a prevalence figure, ask who was counted, how they were found, and which criteria were used. Without those, the number is a rumour with a decimal point."},
   {kind: 'warning', text: "A rise in diagnoses is not evidence of a rise in the condition. Detection improves, thresholds move, and labels substitute."},
   {kind: 'relevance', text: "If you were diagnosed as an adult, you were always part of the true count and never part of the recorded one. That gap is the story behind the numbers."},
  ]
 },
 {
  id: "07",
  title: "ADHD and autism together: the overlap that gets missed",
  explanation: "Objective: by the end of this lesson you should be able to explain why the two conditions co-occur more often than chance, how each can mask the other, and why diagnosing one does not exclude the other. ADHD and autism share genetic influences, developmental timing and several behavioural features, so they appear together far more often than independent rates would predict. Historically the diagnostic systems forbade diagnosing both, which is why a generation of people received one label and not the other. That prohibition is gone, but the habit of choosing one explanation survives in practice.",
  example: "Consider an autistic adult who cannot start tasks, loses belongings and is chronically late. The autism explains the sensory and social profile, and the attention pattern is dismissed as part of it. Now consider an ADHD adult whose social difficulty is attributed to impulsivity, when the real difficulty is reading unstated social rules. Each diagnosis can act as a blanket that covers the other, and the person receives support for half of their profile.",
  question: "Why can one diagnosis hide the other?",
  answer: "Because many features are shared, so a clinician may attribute everything to the first label rather than assessing both",
  distractor: "Because the two conditions are mutually exclusive by definition, so only the more severe one is recorded",
  correction: "They are not mutually exclusive, and the older prohibition has been removed from the criteria. The masking is a reasoning error: once a plausible explanation exists, further evidence is fitted to it. That is diagnostic overshadowing, and it is why a good assessment asks about both profiles explicitly rather than stopping at the first fit.",
  depth: {
   definitions: "Co-occurrence means two conditions are present in the same person. Diagnostic overshadowing is attributing a new feature to an existing condition. Phenotypic overlap means similar observable features arising from different underlying causes. Differential diagnosis is the process of distinguishing explanations.",
   mechanism: "Shared genetic and environmental influences increase the probability of both conditions appearing together. Behaviourally, both can involve difficulty with transitions, intense interests, sensory sensitivity and social friction, which is why checklists alone cannot separate them. The distinction usually lies in the reason for the behaviour: sensory overload or social inference in autism, and regulation or reward in ADHD.",
   secondExample: "Consider a child who cannot sit still in class. If the driver is sensory seeking, movement helps and a fidget tool might be enough. If the driver is impulsivity, the same tool may become a distraction. Two similar behaviours, two different mechanisms, two different supports. That is why the assessment has to ask what the behaviour is doing, not only what it looks like.",
   mistake: "The usual errors are stopping at the first diagnosis, assuming the second is impossible, and treating the two as one blended category with no distinct needs. A fourth is dismissing a genuine attention problem as anxiety when it has been lifelong.",
   application: "This is the single most useful thing to know when reading your own assessment. If the report explains every difficulty with one label, it has probably missed the other profile, and the missing part is where support is thinnest.",
   summary: "ADHD and autism co-occur far more often than chance, share features and genetic influences, and can each hide the other. The old prohibition is gone but the habit survives. Separate the mechanisms behind similar behaviours. A report that explains everything with one label deserves a second look.",
  },
  tips: [
   {kind: 'key', text: "Ask for both profiles to be assessed explicitly, not inferred from one."},
   {kind: 'warning', text: "A diagnosis of autism is not an explanation for every difficulty, and neither is ADHD. Overshadowing is the most common assessment error."},
   {kind: 'relevance', text: "Many people discover the second condition years after the first, and describe the moment as finally having the whole map."},
  ]
 },
 {
  id: "08",
  title: "The same condition at four ages",
  explanation: "Objective: by the end of this lesson you should be able to describe how ADHD and autism present differently in early childhood, the school years, adolescence and adulthood, and why a presentation that looks different is still the same condition. A developmental condition interacts with the demands of each stage. The underlying difference stays, while what it produces changes, because the environment asks different things of a person at four, at ten, at fifteen and at forty. That is why an adult assessment must reconstruct a childhood history rather than only describe the present.",
  example: "Consider one person across twenty years. At four, the difficulty is transitions and noise. At nine, it is sitting still and finishing worksheets. At fifteen, it is organising coursework and reading social hierarchy. At thirty, it is meetings, admin and the exhaustion of pretending. The observable problem changes entirely; the profile does not. A clinician who assessed only the present would see an adult with burnout, while the history would show a consistent pattern under changing demands.",
  question: "Why does the same condition look different at different ages?",
  answer: "Because the demands of each developmental stage change, so the same underlying difference produces different difficulties",
  distractor: "Because the condition resolves in childhood and reappears later in a different form",
  correction: "The condition does not resolve; the visible expression changes as expectations change. Symptoms may reduce in intensity in adulthood for some people, while impairment can increase because adult environments demand more self organisation and less external structure. That is why adult presentation often looks like anxiety and exhaustion rather than hyperactivity.",
  depth: {
   definitions: "A developmental trajectory is the course of a condition over time. Age of onset is when features first appear. Compensation is the effortful concealment of difficulty. Functional impairment is the effect on daily life rather than the count of symptoms.",
   mechanism: "Behaviour is the product of a person and a demand. As demands rise, the gap between capacity and expectation widens, which is why adolescence and the transition to work are common points of collapse. Conversely, a highly structured environment can make the same person appear unaffected, which is why reports from school and home sometimes disagree.",
   secondExample: "Consider a child who is fine in a small primary class and falls apart in a large secondary school. Nothing about the child changed; the corridor noise, the number of teachers and the organisational load did. An assessment that relies on the earlier report alone will underestimate the difficulty.",
   mistake: "The usual errors are assuming the condition is outgrown, treating adult burnout as the primary problem, and relying on a single informant. A fourth is interpreting improvement in a structured setting as absence of the condition.",
   application: "This shapes what a good assessment asks for: examples from more than one age, more than one setting and more than one informant. It also explains why a diagnosis made in childhood and one made at forty can describe the same person.",
   summary: "The condition persists while its expression changes with the demands of each stage. Symptoms may soften and impairment may rise. Transitions are the usual points of crisis. History across ages and settings is the evidence that separates a developmental pattern from a recent problem.",
  },
  tips: [
   {kind: 'key', text: "Collect examples from at least three ages and two settings. That is what turns a snapshot into a developmental history."},
   {kind: 'warning', text: "Do not read a good year as a cure. Structure can hide a profile completely, and its removal is a common trigger for crisis."},
   {kind: 'relevance', text: "Your own timeline is the best evidence you have. Write it down before an assessment, with specific examples per decade."},
  ]
 },
 {
  id: "09",
  title: "Why girls and women are diagnosed late",
  explanation: "Objective: by the end of this lesson you should be able to explain the mechanisms behind later diagnosis in girls and women, and why that is not evidence of a milder condition. The criteria and the research base were built largely on boys referred for visible behaviour, so the recognisable picture is a boy who disrupts a classroom. Girls and women more often present with inattention, internalising difficulty and effortful social imitation, which is less disruptive to others and therefore less likely to be referred. The result is a delay measured in years and a population that reaches adulthood without an explanation.",
  example: "Consider two ten year olds. The first cannot sit still and is sent for assessment within a term. The second sits quietly, works twice as hard as her peers to produce average results, and cries at home. The second is not referred, because she is not a problem to the school. Fifteen years later, after burnout, she is assessed and meets criteria easily. The condition was identical; the visibility was not.",
  question: "Why does a quieter presentation lead to later diagnosis?",
  answer: "Because referral usually follows disruption to others rather than internal distress, so a child who hides difficulty is not noticed",
  distractor: "Because the condition is genuinely milder in girls, so it causes less impairment and requires less support",
  correction: "Later diagnosis is not evidence of a milder condition. The same impairment can be present while the classroom remains calm, and the cost is paid privately: exhaustion, anxiety, and hours of extra effort. Studies that actively screen rather than rely on referral find much smaller sex differences than clinic samples suggest.",
  depth: {
   definitions: "Referral bias is the tendency to notice cases that inconvenience others. Internalising presentation includes withdrawal, anxiety and perfectionism. Camouflaging is the effortful imitation of expected social behaviour. Late diagnosis is diagnosis in adolescence or adulthood.",
   mechanism: "A behaviour is more likely to be assessed when it disrupts a group. Because girls are socialised towards compliance and relational behaviour, their difficulties more often appear as anxiety or overwork, which are treated as personality or mental health rather than development. The same mechanism explains late diagnosis in autistic women, who frequently receive anxiety or personality diagnoses first.",
   secondExample: "Consider two autistic adults. The man was noted for not joining group play at six. The woman learned to join by copying others, which she describes as acting, and was noted for being mature. She is diagnosed at forty after a collapse. Her support needs were always there; they were hidden by skill, not absent.",
   mistake: "The usual errors are assuming milder presentation, accepting an anxiety diagnosis as complete when it sits on a lifelong pattern, and treating good grades as evidence against support needs. A fourth is ignoring the cost of the effort that produced those grades.",
   application: "This matters for self advocacy, for parents reading a school report, and for clinicians deciding whether to assess. A history of exhausting effort to appear fine is a clinical finding, not a personality trait.",
   summary: "Later diagnosis in girls and women reflects referral bias and camouflaging, not a milder condition. Quiet difficulty is overlooked because it does not disrupt others. The cost appears as anxiety and exhaustion. Active screening finds far smaller differences than clinic samples.",
  },
  tips: [
   {kind: 'key', text: "Look for the cost, not the visible behaviour. A child producing good results in four hours of nightly effort is not fine."},
   {kind: 'warning', text: "An anxiety diagnosis that explains everything may be describing the consequence of an unrecognised developmental pattern."},
   {kind: 'relevance', text: "If you were the quiet one who coped, the fact that nobody referred you is the evidence, not the counterargument."},
  ]
 },
 {
  id: "10",
  title: "Masking and the price of passing",
  explanation: "Objective: by the end of this lesson you should be able to define masking, describe what it costs, and explain why it both hides a diagnosis and produces its own problems. Masking is the deliberate suppression of natural responses and the imitation of expected ones, learned to avoid negative reactions. It is effortful, sustained and often invisible. The immediate benefit is that a person is treated better; the cost is exhaustion, anxiety, loss of sense of self, and delayed recognition of the underlying condition.",
  example: "Consider an autistic employee who scripts phone calls, holds still instead of rocking, and maintains eye contact by counting. Colleagues describe him as professional. He describes the last hour of each day as barely functional, and he has been treated for anxiety for years. The masking is invisible in the workplace and obvious only in its aftermath. When he finally lets the mask slip at home, the contrast is the first clear evidence anyone has seen.",
  question: "Why does masking make diagnosis harder?",
  answer: "Because the observable behaviour is deliberately adjusted to look typical, so an assessment sees the performance rather than the underlying pattern",
  distractor: "Because masking removes the underlying condition, leaving only anxiety as a treatable problem",
  correction: "The condition is unchanged; the presentation is edited. That is why assessment depends on history, on the cost of the performance, and on what happens when the person is alone. A clinician who assesses only the clinic hour will see a competent adult, which is precisely how late diagnosis happens.",
  depth: {
   definitions: "Masking is the suppression and imitation of behaviour to appear typical. Camouflaging includes masking and compensatory strategies. Autistic burnout is exhaustion from sustained masking and demand. Authenticity is behaving in ways that match one's natural responses.",
   mechanism: "Masking is maintained by negative social consequences for unmasked behaviour, so it is a learned response rather than a choice. It consumes executive and attentional resources continuously, which is why the cost accumulates rather than appearing immediately. The longer it is sustained, the more the person's own sense of preference erodes, because every response has been filtered for acceptability.",
   secondExample: "Consider two people at the same event. The first leaves when overwhelmed, which is read as rude. The second stays for three hours, converses and leaves politely, then cannot speak for the rest of the evening. The second was judged more socially skilled. The judgment measured the success of the mask, not the cost of maintaining it.",
   mistake: "The usual errors are treating a good performance as evidence of low support needs, calling masking dishonest, and missing burnout because the person still appears competent. A fourth is encouraging masking as a therapeutic goal.",
   application: "This is central to understanding your own history and to designing support that does not require permanent performance. A plan that only works while the person masks is not a support plan; it is a deferred crisis.",
   summary: "Masking suppresses natural responses to meet expectations. It is effortful, sustained and invisible, and it delays diagnosis by hiding the pattern. Its cost appears as exhaustion, anxiety and lost sense of self. Support that requires permanent masking is not support.",
  },
  tips: [
   {kind: 'key', text: "Ask what the person does after the event, not during it. The aftermath is where the cost is visible."},
   {kind: 'warning', text: "Never set becoming more typical as the goal of support. That is a plan for burnout with better manners."},
   {kind: 'relevance', text: "If you can pass, you have probably been paying for it privately. Naming that cost is the first step to not paying it alone."},
  ]
 },
];
