import type {AdhdAutismLesson} from './level1';

/**
 * Level three: assessment, from the first appointment to the report.
 *
 * What a defensible assessment gathers, what instruments can and cannot do, how to
 * reconstruct a childhood in adulthood, how assessment fails people with limited
 * speech and people from other language backgrounds, what a report should contain,
 * and why over diagnosis and under diagnosis happen in the same system.
 */
export const adhdAutismLevel3: AdhdAutismLesson[] = [
 {
  id: "21",
  title: "What a good assessment actually gathers",
  explanation: "Objective: by the end of this lesson you should be able to list the components of a defensible assessment and explain why each one is necessary. A good assessment answers four questions: is there a pattern, is it early and persistent, does it cause impairment, and is anything else a better explanation. To answer them it needs a developmental history taken from someone who knew the person as a child where possible, examples across settings, a structured symptom inventory, a check for competing explanations, and a description of strengths and support needs. No single instrument does all of that.",
  example: "Consider two assessments of the same adult. The first is a thirty minute appointment and a self report questionnaire, which returns scores in the clinical range. The second is a two hour interview, a questionnaire completed by a parent, school reports, a review of sleep and mood, and a discussion of what actually goes wrong at work. Both may reach the same conclusion, but only the second can defend it, and only the second can tell the person what to do about it.",
  question: "Which component makes an assessment defensible when the presentation is borderline?",
  answer: "The developmental history and evidence across settings, because they establish an early persistent pattern rather than a snapshot",
  distractor: "A second questionnaire, because two scores are more reliable than one",
  correction: "Two questionnaires measure the same thing twice, which improves precision but not validity. The criteria require an early, cross setting pattern, and only history can show it. That is why a report built only on current self report is weak at the boundary, which is exactly where most adults are assessed.",
  depth: {
   definitions: "Developmental history is the account of early milestones, difficulties and contexts. Collateral information comes from someone else who knows the person. Impairment is the functional consequence. Differential diagnosis is the process of testing alternative explanations.",
   mechanism: "Recall is biased towards the recent and the salient, so a current appointment samples a small window of a long life. Collateral accounts and documents from childhood anchor the timeline. That is why a report that cites school records is stronger than one relying on memory alone, and why adults often need to reconstruct evidence from old reports, photos and family accounts.",
   secondExample: "Consider an adult whose current difficulties are clear but who cannot recall childhood. A sibling describes a child who could not tolerate labels in clothes and ate only three foods. That is documentary evidence of an early pattern, and it changes the conclusion from possible to established.",
   mistake: "The usual errors are accepting a questionnaire as an assessment, relying on one informant, and omitting alternative explanations. A fourth is failing to record strengths, which makes the report a list of defects rather than a description of a person.",
   application: "Use this to judge your own assessment: if it lacked history and collateral evidence, its conclusion is provisional. It is also the structure to ask for when seeking a second opinion.",
   summary: "A good assessment gathers developmental history, cross setting evidence, structured symptoms, alternative explanations and support needs. Questionnaires measure but do not diagnose. History is what makes a borderline case defensible. Strengths belong in the report.",
  },
  tips: [
   {kind: 'key', text: "Ask for the evidence list before the conclusion. A report that cannot show its evidence is an opinion."},
   {kind: 'warning', text: "A single questionnaire in the clinical range is a signal to investigate, not a diagnosis."},
   {kind: 'relevance', text: "If your assessment was one appointment, you are allowed to ask what it was based on."},
  ]
 },
 {
  id: "22",
  title: "Rating scales: useful instruments, not verdicts",
  explanation: "Objective: by the end of this lesson you should be able to explain what a rating scale measures, why cut offs are not diagnostic, and how to read a score in context. A rating scale asks someone to rate the frequency or severity of listed behaviours. It is quick, standardised and comparable, which is why it is used in screening and in monitoring change. It measures reported behaviour, not the condition, and it is sensitive to who completes it, what they compare against, and whether the respondent is reporting their own difficulties accurately.",
  example: "Consider two children with the same score on a parent questionnaire. The first has a structured home, predictable routines and one consistent caregiver. The second has moved three times in a year and is being bullied. The score is identical and the meaning is different, which is why a scale has to be read alongside the history. Now consider an adult rating their own attention: people who have always struggled may rate themselves as normal because they have no other reference point.",
  question: "What does a high score on an ADHD rating scale establish?",
  answer: "That the reported behaviours are frequent enough to warrant investigation, not that the diagnosis is confirmed",
  distractor: "That the diagnosis is confirmed, since the scale is standardised against clinical samples",
  correction: "Standardisation makes scores comparable across people, not diagnostic for an individual. Scales have cut offs chosen to balance sensitivity and specificity for screening, and both errors occur on either side of the line. A score is an entry point to assessment, which is why guidelines require a clinical interview alongside it.",
  depth: {
   definitions: "A rating scale is a structured list of behaviours rated by frequency or severity. Sensitivity is the ability to detect true cases. Specificity is the ability to exclude non cases. A cut off is the score above which a case is suspected. Norms describe the distribution in a reference population.",
   mechanism: "Scores reflect both the behaviour and the rater's threshold for noticing and reporting it. A parent who has adapted to a child's difficulties may under report; a teacher with thirty children may over report relative to a class norm. Adult self report is further complicated by memory and by years of compensation, which is why informant reports are used where possible.",
   secondExample: "Consider a treatment trial that uses a rating scale as the outcome. A fall of ten points is statistically reliable and may be functionally meaningless if the baseline was severe. That is why trials also report function, and why a score change alone is a thin basis for a decision.",
   mistake: "The usual errors are treating a cut off as a diagnosis, ignoring who completed the scale, and using a single rater. A fourth is interpreting a change in score without asking whether the same person rated it the same way.",
   application: "This is how to read your own screening results: they are a threshold test, not a verdict. It is also how to evaluate a paper that uses a scale as its primary outcome.",
   summary: "Rating scales measure reported behaviour and are used for screening and monitoring. Cut offs balance sensitivity and specificity, so both errors occur. The rater matters. A score opens an assessment rather than closing it.",
  },
  tips: [
   {kind: 'key', text: "Read the cut off, the rater and the comparison group together. Any one alone is uninterpretable."},
   {kind: 'warning', text: "A normal self rating does not exclude ADHD in someone who has never known anything else."},
   {kind: 'relevance', text: "Scales are why so many adults are missed: they rate against a norm they have never met."},
  ]
 },
 {
  id: "23",
  title: "Observation in autism assessment, and its limits",
  explanation: "Objective: by the end of this lesson you should be able to describe what structured observation contributes, explain why a schedule cannot make the diagnosis, and name the conditions under which observation misleads. Structured observation uses a standard set of activities designed to elicit social communication behaviour, scored by a trained assessor. It standardises the sample, which is valuable, and it samples only an hour of behaviour in an unfamiliar room with a stranger, which is a serious limitation. The diagnostic decision requires the developmental history as well.",
  example: "Consider a child who is fluent with adults and silent at school. In the observation room with an unfamiliar adult, the child is quiet and the scores suggest significant difficulty. The history reveals elaborate pretend play with a sibling at home and a strong preference for a particular topic. The observation caught a real behaviour in an unusual setting, and the history supplied the context that changed its meaning.",
  question: "Why can a structured observation not establish a diagnosis on its own?",
  answer: "Because it samples one setting and one hour, so it cannot establish the early cross setting pattern the criteria require",
  distractor: "Because the schedule is unreliable and different assessors always disagree",
  correction: "Trained assessors reach reasonable agreement, so unreliability is not the main issue. The limitation is sampling: a single unfamiliar context, with a stranger, while the person knows they are being observed. Behaviour under observation is a sample, and the criteria ask about a pattern across development and settings.",
  depth: {
   definitions: "A structured observation is a standardised set of presses and scoring rules. Inter rater reliability is agreement between assessors. Ecological validity is how well a measurement reflects real settings. The diagnostic interview covers history and current function.",
   mechanism: "Standardisation buys comparability at the cost of naturalness. A person who masks will mask harder under observation, and a person who is anxious with strangers will look less socially able than they are with familiar people. That is why observation is strongest when combined with a parent or carer interview that describes the everyday pattern.",
   secondExample: "Consider an adult assessed by a team who watched a conversation for twenty minutes. The adult performed well, having rehearsed similar exchanges for years. The informant interview with a partner described hours of recovery after social events. The combination produced an accurate picture; the observation alone would have produced a false negative.",
   mistake: "The usual errors are treating observation as definitive, ignoring masking, and failing to ask what the person is like at home. A fourth is assuming a fluent performance excludes support needs.",
   application: "This matters for what to expect in an assessment and for interpreting a report that leans heavily on one session. It also explains why adult assessment relies more on history than on observation.",
   summary: "Structured observation standardises a sample and cannot capture the pattern. Masking and unfamiliar settings bias it towards false negatives. History from someone who knows the person daily is essential. Observation is one instrument among several.",
  },
  tips: [
   {kind: 'key', text: "Bring an informant who sees you at your worst, not your most composed."},
   {kind: 'warning', text: "A good performance under observation is not evidence against your difficulties."},
   {kind: 'relevance', text: "This is why adult assessment is mostly interview: nobody performs their hardest moments for a stranger."},
  ]
 },
 {
  id: "24",
  title: "Differential diagnosis: what else looks like this",
  explanation: "Objective: by the end of this lesson you should be able to name the main conditions that mimic ADHD and autism, and describe the questions that separate them. The common mimics are treatable, which is why the differential is not an academic exercise. Anxiety produces restlessness, difficulty concentrating and avoidance. Depression produces slowed thinking, poor initiation and social withdrawal. Trauma produces hypervigilance, dissociation and difficulty with trust. Sleep disorders produce inattention and irritability. Hearing and vision problems produce apparent social and attentional difficulty. Learning disorders produce task avoidance that looks like inattention.",
  example: "Consider a child referred for ADHD who is restless, inattentive and disruptive. The history reveals a recent move, a bereavement and night waking. Treating the sleep and the grief changes the picture entirely. Now consider a child with lifelong inattention, no sleep problem and a strong family history. The same description leads to a different conclusion because the timeline differs. The differential is decided by history, not by symptom count.",
  question: "Why is a recent onset of attention difficulty unlikely to be ADHD?",
  answer: "Because ADHD requires an early and persistent pattern, so a recent change points to another explanation",
  distractor: "Because ADHD only appears in childhood and cannot be diagnosed after a certain age",
  correction: "The diagnosis can be made in adulthood, but the pattern must have been present in childhood. A recent change is therefore evidence against it, not about the age of the person. That distinction is why adult assessment reconstructs the past rather than only describing the present.",
  depth: {
   definitions: "Differential diagnosis is the list of alternatives considered. Onset is when features began. Comorbidity is a co-occurring condition. A mimic is a condition producing similar features by a different mechanism.",
   mechanism: "Many conditions affect the same final pathways of attention, arousal and social behaviour, so surface similarity is expected. Separation depends on timeline, context, response to treatment and the presence of features specific to one condition, such as the social reciprocity pattern in autism or the episodic course in anxiety.",
   secondExample: "Consider an adult who cannot concentrate at work. Anxiety explains it if it began with a promotion and varies with worry. ADHD explains it if the same difficulty existed in school and predates the job. Sleep apnoea explains it if there is snoring and daytime sleepiness. Three explanations, one symptom, and the history chooses between them.",
   mistake: "The usual errors are diagnosing the first plausible condition, missing treatable mimics such as sleep apnoea, and assuming a diagnosis of anxiety excludes ADHD. A fourth is treating a lifelong pattern as a reaction to recent stress.",
   application: "This is why assessment takes time and why a good clinician asks about sleep, mood, trauma, hearing and learning. It also means a new symptom in an already diagnosed person deserves its own assessment rather than being folded into the existing label.",
   summary: "Anxiety, depression, trauma, sleep disorders, sensory impairment and learning disorders all mimic ADHD and autism. History and timeline separate them. Recent onset argues against a developmental condition. New symptoms deserve their own assessment.",
  },
  tips: [
   {kind: 'key', text: "Check sleep, mood, hearing and learning before accepting a neurodevelopmental explanation for a recent change."},
   {kind: 'warning', text: "An existing label does not protect a new problem from being missed."},
   {kind: 'relevance', text: "Many adults are treated for anxiety for years before the lifelong pattern is recognised."},
  ]
 },
 {
  id: "25",
  title: "Comorbidity: the rule, not the exception",
  explanation: "Objective: by the end of this lesson you should be able to list the conditions that commonly co-occur with ADHD and autism, explain why they change the treatment plan, and describe the order in which problems should be addressed. Co-occurrence is normal in this population: anxiety, depression, sleep disorders, tics, epilepsy, dyslexia, dyscalculia, coordination disorder and, in autism, gastrointestinal and immune conditions occur far more often than in the general population. Each changes the plan, because treating one condition can worsen another and because a single treatment rarely covers everything.",
  example: "Consider a child with ADHD who develops tics after a stimulant is started. The tic may be unrelated, or the drug may have unmasked it, and the decision depends on severity and on the child's own priorities. Now consider an autistic adult treated for anxiety with a drug that sedates them, reducing the sensory tolerance they relied on. The anxiety score improves and daily function falls, which is why the plan has to be judged on function rather than on a single scale.",
  question: "Why does comorbidity change the treatment order?",
  answer: "Because treatments interact, so the condition causing the most current impairment or the greatest risk must be addressed first",
  distractor: "Because comorbid conditions are usually more severe, so they always take priority over the neurodevelopmental condition",
  correction: "There is no universal hierarchy. The order depends on what is causing the most harm now, what is treatable, and what the person wants to change. Sleep and mood often come first because they worsen everything else, but that is an argument about sequence rather than about severity.",
  depth: {
   definitions: "Comorbidity is the presence of more than one condition. Differential diagnosis distinguishes explanations. Functional outcome is what the person can do in daily life, as opposed to a symptom score.",
   mechanism: "Shared mechanisms and shared environments produce clustering: sleep disruption worsens mood, mood worsens attention, attention problems worsen academic failure, failure worsens mood. The circle can be entered at any point, which is why the most tractable point is chosen first. Treating sleep is often chosen for that reason rather than because it is the most severe problem.",
   secondExample: "Consider an adult with ADHD and depression who cannot start anything. Treating the depression first may restore enough function to assess the ADHD properly. Treating the ADHD first may be preferred if the depression is mild and the functional cost is mainly organisational. Either order is defensible when the reasoning is stated.",
   mistake: "The usual errors are treating conditions one at a time with no plan, attributing everything to the primary diagnosis, and judging success by a single scale. A fourth is prescribing for behaviour that is better addressed by environment.",
   application: "This shapes the whole treatment conversation: what to tackle first, what to measure, and what would count as success. It also protects against the common failure of adding drugs to manage the side effects of other drugs.",
   summary: "Comorbidity is the norm in ADHD and autism. Treatments interact, so order matters. Start with what causes most harm or is most tractable, often sleep or mood. Judge success by function, not by a single scale.",
  },
  tips: [
   {kind: 'key', text: "Write down every condition and every treatment, then decide what to change first. A list prevents circular prescribing."},
   {kind: 'warning', text: "Do not treat a side effect with another drug without first asking whether the original treatment is still worth it."},
   {kind: 'relevance', text: "Function is the outcome that matters. A better score with a worse day is not progress."},
  ]
 },
 {
  id: "26",
  title: "Assessment in adulthood: reconstructing a childhood",
  explanation: "Objective: by the end of this lesson you should be able to explain how adult assessment differs from child assessment, and what evidence a clinician needs to establish an early pattern. Adult assessment is mostly historical. The current difficulties are visible, but the criteria require an early pattern, so the work is to establish what the person was like at seven, ten and fifteen. That evidence comes from memory, from parents or siblings, from school reports, and from consistent features that the person has always had but never named.",
  example: "Consider an adult who describes lifelong difficulty with paperwork, losing objects and finishing projects. No school report exists, and the parents are deceased. The clinician asks about the school years in detail: which subjects were impossible, what teachers wrote, whether homework was completed, how the person got through exams. The pattern is documented through specific memories rather than documents, which is enough when the detail is consistent and concrete.",
  question: "What makes retrospective evidence credible in adult assessment?",
  answer: "Specific, concrete examples of the same difficulty across several periods of childhood, ideally corroborated by another person",
  distractor: "A strong current score on a self report scale, which substitutes for childhood evidence",
  correction: "A current score says nothing about onset, which is the question at issue. Memory is fallible, so the credible account is concrete rather than general: which class, which year, what the teacher said. Corroboration from a sibling or an old document raises confidence, but specific consistent detail can carry the history on its own.",
  depth: {
   definitions: "Retrospective evidence is information about the past gathered now. Corroboration is confirmation from another source. Compensation is the effortful management of difficulty. Onset is the age at which features began.",
   mechanism: "Memory favours recent and emotionally salient events, and people who have compensated for decades may not recognise their childhood as unusual. Structured questions about specific situations, such as sitting exams, changing schools or keeping a bedroom, retrieve more usable detail than open questions about symptoms.",
   secondExample: "Consider an adult who reports no childhood problems. Asked specifically about school, they describe a primary school that allowed them to stand, a secondary school that did not, and a steady decline in results. The environmental change reveals the lifelong profile that the general report had hidden.",
   mistake: "The usual errors are accepting a current scale as sufficient, rejecting a diagnosis because no documents survive, and failing to ask about specific situations. A fourth is treating a high functioning adult career as evidence against the condition.",
   application: "This is what to prepare before an adult assessment: a timeline, specific examples from each period, any school or work documents, and an informant if one is available. Preparation is not coaching; it is evidence gathering.",
   summary: "Adult assessment reconstructs childhood from memory, informants and documents. Specific consistent examples carry more weight than general impressions. Documents help but are not required. Current scores cannot establish onset.",
  },
  tips: [
   {kind: 'key', text: "Build a timeline with one concrete example per period. That document is your evidence."},
   {kind: 'warning', text: "Do not accept a diagnosis based purely on how you feel now. Onset is the question."},
   {kind: 'relevance', text: "Ask a sibling or an old friend before the appointment. Their memory of you at eight is data."},
  ]
 },
 {
  id: "27",
  title: "Assessment when speech is limited",
  explanation: "Objective: by the end of this lesson you should be able to explain how autism is assessed in people who do not use speech fluently, and why the usual tools fail them. Standard assessment depends on language: interviews, self report, and tasks explained verbally. For people who are minimally verbal or who have an intellectual disability, those tools measure language rather than autism, and the result is systematic under diagnosis. Assessment then relies on observation across familiar settings, informant history, and adapted instruments.",
  example: "Consider a non speaking autistic adult living in a supported home. A standard interview yields nothing. Observation over several days records how the person communicates needs, what they avoid, how they respond to changes in routine, and what they seek out. The pattern is clear and the standard tool was measuring the wrong thing. Now consider a child with limited speech whose autism is queried, and whose assessment consists of a verbal test they cannot do. The conclusion that they are not autistic is a conclusion about the test.",
  question: "Why is under diagnosis common in people with limited speech?",
  answer: "Because the assessment tools depend on language and self report, so they measure the ability to be assessed rather than the condition",
  distractor: "Because autism is genuinely less common in people with intellectual disability",
  correction: "The opposite is true: autism is more common in people with intellectual disability, and the diagnostic rate is lower than the prevalence. That gap is an assessment artefact. Adapted observation and informant history close it, which is why specialist services exist for exactly this reason.",
  depth: {
   definitions: "Minimally verbal describes a person who uses few words functionally. An informant is someone who knows the person well across settings. Adapted assessment modifies tools or methods for a person's communication. Diagnostic overshadowing is attributing everything to a known condition.",
   mechanism: "Language based tools require comprehension of questions and the ability to report internal states, neither of which is reliable in this group. Observation across familiar settings supplies the behaviour, and a knowledgeable informant supplies the history. When those are absent, the assessment defaults to language ability, which confounds the result.",
   secondExample: "Consider a person who communicates with a tablet and is described as having challenging behaviour. Observation shows the behaviour occurs when the tablet is removed without warning. That is a communication and predictability problem, not a symptom of severity. The assessment changes the support plan entirely.",
   mistake: "The usual errors are concluding no autism because a verbal test was passed or failed, relying on a single setting, and treating behaviour as evidence of severity. A fourth is failing to provide a communication method before judging ability.",
   application: "This matters for families seeking assessment and for anyone designing services. It also matters ethically: a person who cannot advocate for themselves depends on the quality of the informant and the observation, which is a responsibility rather than a formality.",
   summary: "Language based tools fail people with limited speech and produce systematic under diagnosis. Observation and informant history are the substitutes. Behaviour is often communication about predictability or control. Adapted methods are a specialist requirement, not an optional extra.",
  },
  tips: [
   {kind: 'key', text: "If the assessment needs speech to proceed, the assessment is measuring speech."},
   {kind: 'warning', text: "Behaviour that occurs only around transitions is telling you about predictability, not severity."},
   {kind: 'relevance', text: "This is the group most often excluded from research and most often failed by services."},
  ]
 },
 {
  id: "28",
  title: "Culture, language and the same behaviour read differently",
  explanation: "Objective: by the end of this lesson you should be able to explain how culture and language affect recognition of ADHD and autism, and name the specific ways an assessment can go wrong across languages. Behaviour is judged against expectations, and those expectations differ between cultures and between languages. Eye contact, turn taking, volume, directness and independence are all culturally coded. An assessor working from one norm may read difference as disorder, or read disorder as cultural difference, and both errors are common.",
  example: "Consider a child raised in a household where sustained eye contact with adults is considered disrespectful. An assessor who uses eye contact as a marker of social reciprocity records a deficit that is not there. Now consider the opposite: a family whose culture values early independence, where a child's difficulty is attributed to personality and assessment is delayed for years. The same behaviour leads to two opposite errors depending on the assumption.",
  question: "What is the risk when an assessment uses one cultural norm?",
  answer: "That culturally appropriate behaviour is scored as a deficit, or a real difficulty is dismissed as cultural difference",
  distractor: "That the assessment is invalid for everyone, since all behaviour is culturally relative",
  correction: "Cultural relativity does not mean no behaviour is atypical. It means the assessor has to establish what is typical within the person's own context before judging. The two errors are symmetrical and both harm the person, which is why interpreters and cultural informants are part of a competent assessment rather than a courtesy.",
  depth: {
   definitions: "Cultural norm is the expected behaviour in a group. An interpreter translates between languages. A cultural informant describes expectations in the family's context. Assessment bias is a systematic error arising from the instrument or the assessor.",
   mechanism: "Instruments are developed and normed on particular populations, and their items encode expectations about play, independence and social behaviour. Translation is not standardisation: an item can translate accurately and still mean something different. That is why scores from translated tools are interpreted cautiously and why qualitative history is weighted more heavily.",
   secondExample: "Consider a bilingual child who is quiet in the majority language and fluent at home. A language based assessment may suggest social difficulty or language disorder. A bilingual assessment distinguishes language exposure from ability, and the apparent difficulty often resolves.",
   mistake: "The usual errors are using a translated questionnaire as though it were validated, ignoring the family's own norms, and failing to provide an interpreter. A fourth is treating a child's silence in a second language as a symptom.",
   application: "This matters for immigrant and bilingual families, which includes most of the families you will meet in a clinic in New York. It also matters for your own family context, where Russian, English and Spanish expectations may differ.",
   summary: "Culture and language shape what counts as typical, so assessment can err in either direction. Translated tools are not standardised tools. Interpreters and cultural informants are part of competence. Silence in a second language is not a symptom.",
  },
  tips: [
   {kind: 'key', text: "Ask what is expected in this family's context before judging what you see."},
   {kind: 'warning', text: "Never score a translated questionnaire as though it were normed on that population."},
   {kind: 'relevance', text: "Bilingual assessment is a specialist skill. A general assessment can miss or invent a disorder."},
  ]
 },
 {
  id: "29",
  title: "What a report should contain",
  explanation: "Objective: by the end of this lesson you should be able to list the sections a useful assessment report includes, and to check whether a report you have actually answers your questions. A report is a working document, not a certificate. It should state what was asked, what evidence was gathered, what conclusion follows, what uncertainty remains, and what should happen next. Without the last part it describes a person without helping them.",
  example: "Consider two reports of the same assessment. The first states the diagnosis and lists symptoms. The second states the question, the sources, the pattern found, the alternatives considered, the diagnosis, the profile of strengths and needs, and specific recommendations for work, study, sleep and support. The second takes ten minutes longer to write and is worth years of guessing.",
  question: "Which section is most often missing from a real report?",
  answer: "Specific recommendations tied to the person's actual difficulties, which is what makes the report useful",
  distractor: "The diagnostic code, which is required for services and therefore always included",
  correction: "Codes are usually present because services demand them, and they help least. The missing part is usually the functional profile: what the person cannot do, what helps, and what should change at work or school. A report that ends at the label leaves the person to work out the rest alone.",
  depth: {
   definitions: "A diagnostic formulation integrates history, findings and reasoning into an explanation. A recommendation is a specific adjustment or action. An uncertainty statement records what could not be established. A review date sets when the picture should be revisited.",
   mechanism: "Services read reports for eligibility and individuals read them for guidance, which are different functions. A document that serves only the first is legible to an administrator and useless to the person. Making the reasoning explicit also protects against the report becoming an assertion that cannot be challenged.",
   secondExample: "Consider a report that recommends a quiet workspace without describing why. The employer reads it as a preference and declines. A report that describes the mechanism, for example that background speech degrades concentration to a measurable degree, supports the same request with a reason that survives a sceptical reader.",
   mistake: "The usual errors are accepting a report with no recommendations, treating the label as the whole output, and failing to ask what evidence the conclusion rests on. A fourth is not requesting a review when circumstances change.",
   application: "Use this to audit your own report this week. If it lacks a functional profile or recommendations, ask for an addendum, which is a reasonable request rather than an accusation.",
   summary: "A useful report states the question, the evidence, the reasoning, the uncertainty, the profile and the recommendations. Codes serve services, recommendations serve the person. Specific mechanisms make requests defensible. Ask for an addendum if it stops at the label.",
  },
  tips: [
   {kind: 'key', text: "Check the recommendations section first. If it is empty, the report is unfinished."},
   {kind: 'warning', text: "A diagnosis without a functional profile leaves you to invent your own support plan."},
   {kind: 'relevance', text: "You can request an addendum. Reports are documents, not verdicts carved in stone."},
  ]
 },
 {
  id: "30",
  title: "The two errors: over diagnosis and under diagnosis",
  explanation: "Objective: by the end of this lesson you should be able to describe how both over and under diagnosis happen, why both are harms, and what a good service does about them. Over diagnosis occurs when the threshold drifts, when a questionnaire stands in for an assessment, or when a label is applied to explain behaviour that has another cause. Under diagnosis occurs when referral depends on disruption, when masking hides the pattern, when the assessment depends on language, or when services are unavailable. The two are not opposites in cause; they often occur in the same system, with well resourced and articulate people over diagnosed and marginalised people missed.",
  example: "Consider a private clinic that diagnoses in one appointment from a questionnaire. Its numbers rise sharply and its reports are thin. Now consider a public service with an eighteen month wait, which sees only the most disruptive cases. One over diagnoses the easy cases and the other under diagnoses the difficult ones, and both are failing for the same reason: assessment is being rationed and standardised around throughput rather than around evidence.",
  question: "Why can over diagnosis and under diagnosis coexist in the same system?",
  answer: "Because the pathway is easiest for articulate, well resourced people and hardest for those who cannot advocate, mask heavily or wait",
  distractor: "Because the condition is simultaneously over diagnosed in children and under diagnosed in adults, which are unrelated trends",
  correction: "Age is one axis but not the mechanism. The mechanism is access: the people who can pay, travel and articulate get assessed, and the people who cannot are missed or wait until crisis. A system can produce a rising diagnostic rate overall while missing the population with the greatest need.",
  depth: {
   definitions: "Over diagnosis is diagnosing a condition in people who do not have it. Under diagnosis is failing to diagnose people who do. Diagnostic drift is the widening of criteria or their looser application over time. Access inequity is unequal availability of assessment.",
   mechanism: "Thresholds are applied by people under time pressure, and instruments become substitutes for interviews when capacity is short. Meanwhile referral depends on someone noticing, which depends on the person's behaviour being inconvenient or on their ability to describe it. Both mechanisms are structural rather than individual.",
   secondExample: "Consider two children with identical profiles. The first has a parent who is a teacher and knows the vocabulary. The second has a parent working two jobs who is told the child is naughty. The first is assessed at seven and supported; the second is assessed at fifteen after exclusion. The condition is the same and the outcomes are not.",
   mistake: "The usual errors are using a rising rate as proof of over diagnosis, using a waiting list as proof that the condition is rare, and assuming private assessment is more thorough. A fourth is treating a diagnosis from a long appointment as automatically sound.",
   application: "This is why you should ask about the evidence behind any diagnosis, and why advocacy matters for people who cannot argue their own case. It also explains the frustrating experience of being told the service is full.",
   summary: "Over and under diagnosis coexist because both follow access and capacity. Shortcuts produce confident labels and long waits produce missed cases. Referral depends on someone noticing. Evidence and advocacy are what separate a real diagnosis from a convenient one.",
  },
  tips: [
   {kind: 'key', text: "Ask what evidence a diagnosis rests on, whoever gave it and however much it cost."},
   {kind: 'warning', text: "A long waiting list is a statement about services, not about prevalence."},
   {kind: 'relevance', text: "If assessment is rationed, the person who can describe their difficulties clearly is the one who gets help. That is an unfair advantage worth naming."},
  ]
 },
];
