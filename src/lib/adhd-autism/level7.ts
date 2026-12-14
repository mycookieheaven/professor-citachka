import type {AdhdAutismLesson} from './level1';

/**
 * Level seven: specific populations and presentations.
 *
 * Girls and women, older adults, intellectual disability, the perinatal period, gender
 * diversity, culture, anxiety, depression and suicide risk, avoidant eating, and the
 * sleep disorders that are mistaken for the condition itself.
 */
export const adhdAutismLevel7: AdhdAutismLesson[] = [
 {
  id: "61",
  title: "Girls and women: the deeper pattern behind the late diagnosis",
  explanation: "Objective: by the end of this lesson you should be able to explain how camouflaging develops across childhood and adolescence, and why hormonal transitions change the picture. Girls are socialised earlier into relational behaviour and are punished more for disruption, so the effort to appear typical begins young and becomes expertise. By adolescence the mask is competent, the cost is hidden, and the referral never happens. Hormonal transitions then change the underlying difficulty: puberty, the menstrual cycle, pregnancy and menopause all alter sleep, mood and sensory sensitivity, which is why many women are first recognised during a crisis at one of those points.",
  example: "Consider a girl of nine who studies other children and copies their play, and who is described as mature. At fourteen she is exhausted every evening and has started to self harm. At twenty five she is treated for anxiety. At thirty two, after a second pregnancy, she is assessed and meets criteria for both autism and ADHD. The pattern was continuous and was never visible to a professional because the effort was allocated to appearing fine. Each transition removed capacity that had been spent on the mask.",
  question: "Why do hormonal transitions often trigger the first recognition?",
  answer: "Because they change sleep, mood and sensory tolerance, reducing the capacity that had been spent on camouflaging",
  distractor: "Because the conditions only begin at puberty, so earlier assessment is impossible",
  correction: "The underlying profile is present from early childhood; what changes is the margin. Puberty, the cycle, pregnancy and menopause alter sleep and emotional regulation, and each consumes capacity. When the reserve is gone, the difficulty becomes visible to others for the first time, which is why the diagnosis arrives at a transition rather than at onset.",
  depth: {
   definitions: "Camouflaging is the suppression and imitation of behaviour to appear typical. Premenstrual worsening is the cyclical intensification of symptoms in the luteal phase. Perimenopause is the transition before menopause. Late diagnosis is diagnosis after adolescence.",
   mechanism: "Masking is learned because the social cost of not masking falls unevenly on girls. It consumes executive and attentional resources continuously, so it competes with work, study and self care. Any physiological change that reduces resources, whether sleep loss or hormonal fluctuation, converts a hidden difficulty into a visible one.",
   secondExample: "Consider two women with the same profile. The first tracks her cycle and notices that her sensory tolerance and emotional regulation fall in the week before menstruation, so she reduces demands in that week. The second does not, and experiences those weeks as personal failure. The difference is information, not resilience.",
   mistake: "The usual errors are assuming a late diagnosis means a mild condition, attributing cyclical worsening to personality, and missing autism because the woman makes eye contact and has friends. A fourth is treating anxiety as the primary problem for years without asking about the lifelong pattern.",
   application: "This shapes what to track and what to ask for: cycle-aware planning, reduced demands at predictable points, and an assessment that takes the history seriously rather than the performance in the room.",
   summary: "Camouflaging begins early and becomes skilled, which hides the profile throughout school. Hormonal transitions reduce capacity and reveal the difficulty. Late diagnosis reflects the mask, not a mild condition. Cycle-aware planning is a practical support.",
  },
  tips: [
   {kind: 'key', text: "Track the cycle against symptoms for three months. The pattern is information you can act on."},
   {kind: 'warning', text: "A woman who makes eye contact and has friends can still be autistic. Social skill is not the criterion."},
   {kind: 'relevance', text: "Late recognition is the norm, not the exception, for this group."},
  ]
 },
 {
  id: "62",
  title: "Older adults: a lifetime of compensation, and what it looks like now",
  explanation: "Objective: by the end of this lesson you should be able to describe how ADHD and autism present in later life, and to distinguish a lifelong profile from a neurodegenerative change. An adult of seventy who has organised their life around predictability may look unremarkable until retirement removes the structure. Then the difficulties appear, and they are often attributed to ageing or to depression. The distinction that matters is trajectory: a lifelong pattern that becomes visible when structure is removed is different from a decline that begins at a point in time.",
  example: "Consider a retired teacher who has always kept a rigid routine, eaten the same lunch and avoided social events. Retirement removes the timetable and the role, and within a year they are described as depressed and confused. Assessment finds a lifelong sensory and social profile and no cognitive decline. The treatment is structure, not antidepressants, though both may be needed. Now consider the reverse case, where the change is recent and progressive: that needs a different investigation.",
  question: "What distinguishes a lifelong profile from a neurodegenerative change in later life?",
  answer: "The trajectory: a lifelong pattern that becomes visible when structure is removed, versus a decline that begins at a point in time",
  distractor: "The severity of the current difficulties, since dementia is always more severe than autism",
  correction: "Severity does not separate them, and both can be severe. What separates them is history and course. A lifelong pattern has evidence across decades, often in the form of routines, interests and social avoidance that family members recognise as characteristic. A neurodegenerative change has an onset, a progression and a different pattern of loss.",
  depth: {
   definitions: "Compensation is the effortful management of difficulty. Cognitive decline is a measurable reduction in function over time. Retirement is a structural transition that removes external scaffolding. A collateral history is an account from someone who has known the person for years.",
   mechanism: "Structure performs executive and social functions externally: a job supplies a timetable, colleagues supply interaction, and routine supplies predictability. Removing it exposes the underlying reliance. That is why retirement, bereavement and moving house are common points of crisis in later life, and why the assessment should ask what the person's life required of them before.",
   secondExample: "Consider a widower who stops attending church after his wife dies and is described as withdrawn. The history shows he attended because she organised it, and that he has never initiated social contact. That is not a new depression; it is a lifelong pattern revealed by the loss of a scaffold.",
   mistake: "The usual errors are attributing everything to age, missing a lifelong pattern because the person is articulate and employed, and treating withdrawal as depression without asking how the social contact was organised. A fourth is assuming that diagnosis in later life offers no benefit.",
   application: "This matters for assessment and for planning retirement and bereavement support. A person who has always needed structure will need a replacement for it, and that is a concrete intervention rather than a vague encouragement to socialise.",
   summary: "Later life exposes lifelong profiles when structure is removed. Trajectory separates a developmental pattern from a decline. Articulate and employed does not mean unaffected. Replacing structure is the practical intervention.",
  },
  tips: [
   {kind: 'key', text: "Ask what the person's week required of them before retirement. The answer is the scaffolding."},
   {kind: 'warning', text: "Do not attribute a change to age without a timeline. Age is not a diagnosis."},
   {kind: 'relevance', text: "A diagnosis at seventy is still useful: it explains a life and changes how support is planned."},
  ]
 },
 {
  id: "63",
  title: "Autism with intellectual disability: the group most often failed",
  explanation: "Objective: by the end of this lesson you should be able to describe the presentation of autism in people with intellectual disability, and the specific ways services fail them. Autism occurs more often in people with intellectual disability than in the general population, and the diagnostic rate is lower than the prevalence, which is an assessment failure rather than a clinical fact. Behaviour that looks challenging is frequently communication about pain, fear, unpredictability or lack of choice. Health problems are under recognised because symptoms are not reported, and diagnostic overshadowing attributes everything to the disability.",
  example: "Consider a man in supported living described as having challenging behaviour for years. A new support worker notices that the behaviour begins after meals and asks for a dental review. A dental abscess is found and treated, and the behaviour stops. Nothing about his autism changed. Now consider a woman whose epilepsy medication was increased and whose agitation was attributed to her autism, when the agitation was a side effect.",
  question: "Why is behaviour described as challenging often a communication problem?",
  answer: "Because pain, fear, unpredictability and lack of control are not easily reported when speech is limited, so behaviour becomes the message",
  distractor: "Because people with intellectual disability cannot experience complex emotions, so behaviour is the only expression available",
  correction: "Complex emotions are present; the reporting channel is limited. The behaviour is often a rational response to an unmet need that nobody has identified. That is why functional assessment and a health check come before any behavioural intervention, and why a new behaviour is a medical question first.",
  depth: {
   definitions: "Intellectual disability is a limitation in intellectual function and adaptive behaviour. Diagnostic overshadowing is attributing a new symptom to an existing condition. Functional assessment identifies what a behaviour achieves. Health check is a structured review of common treatable problems.",
   mechanism: "When the person cannot say where it hurts, the support system has to look. Constipation, dental pain, reflux, ear infection, menstrual pain and sleep apnoea are common and commonly missed. Each produces behaviour, and each is treatable. The failure is systemic: services respond to behaviour rather than investigating it.",
   secondExample: "Consider a woman whose support plan includes physical intervention during distress. A review finds that the distress follows unexpected staff changes. A visual schedule and consistent staff reduce the incidents, and the physical intervention is removed. The behaviour was a response to unpredictability, which is the core difficulty the diagnosis describes.",
   mistake: "The usual errors are treating behaviour before checking health, assuming the disability explains every symptom, and excluding this group from assessment because tools are verbal. A fourth is using restraint as a routine response rather than an emergency measure.",
   application: "This is the group where advocacy matters most, because the person may not be able to argue their own case. Asking for a health check and a functional assessment is a concrete intervention with a large evidence base.",
   summary: "Autism is more common and less diagnosed in people with intellectual disability. Behaviour is communication about pain, fear or unpredictability. Health problems are missed and treatable. Functional assessment and a health review come before behaviour plans.",
  },
  tips: [
   {kind: 'key', text: "A new behaviour is a medical question first. Pain is the most common cause nobody looks for."},
   {kind: 'warning', text: "Never accept that the disability explains a change. That is overshadowing, and it hides treatable illness."},
   {kind: 'relevance', text: "The most vulnerable group is the one least able to ask. Asking for them is the job."},
  ]
 },
 {
  id: "64",
  title: "Pregnancy and the postpartum period",
  explanation: "Objective: by the end of this lesson you should be able to describe how pregnancy and the postpartum period affect ADHD and autism, and to frame medication decisions honestly. Pregnancy changes sleep, sensory tolerance, routine and the body, and the postpartum period adds sleep deprivation and unpredictability. For some people symptoms improve because structure increases; for many they worsen because capacity falls. Medication decisions are individual: stopping abruptly carries its own risks, continuing requires an informed discussion, and the evidence base for most drugs in pregnancy is limited and observational.",
  example: "Consider a woman with ADHD who stops her stimulant on discovering she is pregnant, without telling anyone. Her work performance falls, her mood drops, and she is described as having antenatal depression. A planned conversation before conception would have produced a different plan, including non drug supports and a decision about dose. Now consider an autistic woman whose sensory tolerance falls sharply in the third trimester and who is labelled as difficult during appointments. The change is physiological and predictable, and could have been planned for.",
  question: "What is the main problem with stopping medication abruptly at the start of pregnancy?",
  answer: "That the decision is made alone and unplanned, so the loss of function is attributed to something else and support is not arranged",
  distractor: "That stopping is always dangerous, so medication must always continue through pregnancy",
  correction: "Continuing is not always right either; the decision depends on severity, alternatives and the person's values. The problem is the absence of a plan. An unplanned stop produces a functional decline that is then misdiagnosed as a mood disorder, which leads to a second medication rather than a considered plan.",
  depth: {
   definitions: "Perinatal refers to pregnancy and the first postnatal year. Lactation safety is the transfer of a drug into milk. Preconception planning is a review before pregnancy. Shared decision making combines evidence with values.",
   mechanism: "Pregnancy alters sleep, appetite, sensory sensitivity and physical capacity, so the resources available for masking and executive function change. Postpartum sleep fragmentation is the largest single factor, and it worsens both conditions. Planning the environment and the division of night care has more effect than most medication adjustments.",
   secondExample: "Consider a couple who plan night feeds so that the parent with ADHD has one protected block of sleep. The parent functions well enough to care for the baby safely, and no medication change is needed. The intervention was a schedule, not a drug.",
   mistake: "The usual errors are stopping medication silently, assuming that any drug is forbidden, and missing autism because the focus is on mood. A fourth is failing to plan the postpartum period, which is when capacity falls most.",
   application: "This is a conversation to have before pregnancy where possible, and early in pregnancy where not. Ask what the plan is for sleep, for support and for medication, and write it down.",
   summary: "Pregnancy and the postpartum period change capacity, and symptoms often worsen with sleep loss. Abrupt unplanned stops produce declines that are misdiagnosed. Decisions are individual and need preconception planning. Night care arrangements are a clinical intervention.",
  },
  tips: [
   {kind: 'key', text: "Plan the postpartum sleep before the baby arrives. One protected block changes the risk profile."},
   {kind: 'warning', text: "Do not stop a medication silently. An unplanned stop is harder to manage than a planned one."},
   {kind: 'relevance', text: "This is general education; decisions belong with the clinician managing the pregnancy."},
  ]
 },
 {
  id: "65",
  title: "Gender diversity and neurodivergence: the evidence and the care",
  explanation: "Objective: by the end of this lesson you should be able to describe what is known about the overlap between autistic and gender diverse people, and the respectful care that follows. Clinic samples consistently show a higher proportion of autistic people among those seeking gender related care than in the general population, and a higher proportion of gender diverse people among autistic samples. The explanations offered include shared developmental factors, a lesser attachment to social expectations, and better recognition in a community already familiar with difference. The evidence is observational and the causal question is unsettled, which is why respectful care avoids both dismissal and over interpretation.",
  example: "Consider an autistic adolescent who describes gender discomfort. One clinician dismisses it as a feature of autism. Another treats the autism as irrelevant. Both are wrong: the first denies the person's account, the second ignores the profile that shapes how they communicate and what support they need. Good care assesses the person's experience on its own terms and accounts for sensory and communication needs in the process.",
  question: "What is the defensible clinical position on the overlap?",
  answer: "That the association is consistently observed, its explanation is unsettled, and the person's account of their own experience is the starting point for care",
  distractor: "That gender diversity in autistic people is a symptom of autism and should be treated as such",
  correction: "Treating an identity as a symptom removes the person's authority over their own life and is not supported by the evidence. Equally, ignoring autism produces care that fails on sensory and communication grounds. The defensible position holds both: take the account seriously, and adapt the process.",
  depth: {
   definitions: "Gender identity is a person's internal sense of their gender. Gender dysphoria is distress arising from mismatch. Neurodivergence is variation in neurological function. Affirming care supports the person's identified gender.",
   mechanism: "Several mechanisms could produce an association without any single cause: shared biological factors, a reduced cost of departing from social norms, greater self scrutiny, and referral patterns within communities. Because the data are clinic based, selection effects are substantial, which is why the causal question remains open.",
   secondExample: "Consider a non speaking autistic adult who uses a communication device and whose gender is discussed by staff in their presence. Respectful care addresses the person directly, uses their chosen terms, and provides communication support in any assessment. That is the practical content of affirmation.",
   mistake: "The usual errors are dismissing gender diversity as a symptom, treating autism as irrelevant to the care process, and failing to provide communication support. A fourth is using the unsettled causal question as a reason to delay support.",
   application: "This shapes how to behave in a clinic and how to advocate. The practical standard is simple: ask, use the person's terms, adapt the environment, and do not require the person to resolve a scientific debate before being treated decently.",
   summary: "The overlap is consistently observed and its explanation is unsettled. Treating identity as a symptom denies the person's authority. Ignoring autism fails on sensory and communication grounds. Ask, use the person's terms, and adapt the process.",
  },
  tips: [
   {kind: 'key', text: "Ask and use the person's own terms. That is the whole standard, and it costs nothing."},
   {kind: 'warning', text: "Do not use an unsettled evidence base to justify withholding respectful care."},
   {kind: 'relevance', text: "This is a place where clinical humility and basic decency point the same way."},
  ]
 },
 {
  id: "66",
  title: "Culture, family and the visibility of difference",
  explanation: "Objective: by the end of this lesson you should be able to explain how cultural context changes whether a profile is noticed, named and supported, and how family expectations shape what a person is willing to disclose. The same behaviour is read differently across families and communities: a child who is quiet may be praised for obedience, a child who is active may be described as spirited, and a family may regard diagnosis as stigma or as relief. These readings change the age of recognition and the kind of support accepted, not the underlying profile.",
  example: "Consider two families with the same autistic child. In the first, diagnosis is pursued early and described as helpful. In the second, the family regards a label as a threat to the child's prospects and avoids assessment until school exclusion forces the question. The child's profile is identical; the trajectory is not. Neither family is negligent: they are responding to different social meanings.",
  question: "Why does culture change the age of diagnosis if the underlying profile is the same?",
  answer: "Because the meaning attached to difference determines whether it is noticed, named and taken for assessment",
  distractor: "Because the prevalence of autism varies substantially between cultural groups, so some children are genuinely unaffected",
  correction: "Prevalence differences across groups are largely explained by ascertainment and by diagnostic practice, not by biology. What varies is the threshold at which a family or a school considers a behaviour a problem worth investigating, and whether a label is seen as useful or dangerous.",
  depth: {
   definitions: "Stigma is social devaluation attached to a characteristic. Acculturation is the process of adapting to a new culture. Explanatory model is a family's understanding of what is happening. Cultural broker is someone who can explain expectations across contexts.",
   mechanism: "Families interpret behaviour through their own explanatory models, which determine help seeking. Services interpret behaviour through diagnostic categories, which determine eligibility. When the two models conflict, the child falls between them, and the delay is produced by the gap rather than by the severity.",
   secondExample: "Consider a bilingual child who is silent at school and talkative at home. The school reads silence as a language issue, the family reads it as shyness, and neither refers. A bilingual assessment and a family conversation reveal a pattern that both had misread.",
   mistake: "The usual errors are treating a family's reluctance as ignorance, assuming that a translated leaflet is communication, and missing a profile because the family's description does not use clinical words. A fourth is ignoring the stigma that a diagnosis may carry in the family's community.",
   application: "This shapes how to explain a diagnosis and how to ask about it. Ask what the family thinks is happening, what worries them about a label, and what would make assessment worth it. Those questions are more useful than a leaflet.",
   summary: "Culture and family meaning determine whether a profile is noticed and named. Prevalence differences are mostly ascertainment. Silence in a second language is not a symptom. Ask the family's explanatory model before explaining yours.",
  },
  tips: [
   {kind: 'key', text: "Ask what the family thinks is happening before explaining what you think. The order changes whether you are heard."},
   {kind: 'warning', text: "A translated form is not cultural competence."},
   {kind: 'relevance', text: "In a city of three languages, this is everyday practice rather than a special topic."},
  ]
 },
 {
  id: "67",
  title: "Anxiety in depth: the most common co-occurring condition",
  explanation: "Objective: by the end of this lesson you should be able to explain why anxiety is so common alongside ADHD and autism, distinguish it from the underlying profile, and describe the treatment that has the best evidence. Anxiety is the most frequent co-occurring condition in both. In autism it is often driven by unpredictability, sensory threat and repeated negative social experience. In ADHD it is often driven by accumulated failure and by the consequences of impulsivity. The treatment with the best evidence is adapted cognitive behavioural therapy, with medication for moderate to severe cases, and environmental change where the anxiety is a rational response to an unpredictable environment.",
  example: "Consider an autistic adult who is anxious in shops. A cognitive approach alone may not help if the anxiety is a reasonable prediction of sensory overload. Ear defenders and a planned route reduce the anxiety without any therapeutic work. Now consider the same person with generalised worry that persists at home. That is where therapy adds value. Distinguishing the two prevents years of therapy aimed at the wrong mechanism.",
  question: "When is anxiety a rational response rather than a disorder to be treated?",
  answer: "When it accurately predicts an aversive event such as sensory overload or social humiliation, in which case the environment is the target",
  distractor: "Never, because anxiety is always a disorder of the nervous system rather than a response to circumstances",
  correction: "Anxiety is a signal and can be accurate. Treating an accurate signal as a disorder teaches a person to ignore their own warning system. The clinical task is to establish whether the fear is proportionate to the situation, which requires knowing the situation rather than only the symptom.",
  depth: {
   definitions: "Generalised anxiety is persistent excessive worry. Avoidance reduces anxiety in the short term and maintains it in the long term. Interoception is perception of internal state. A safety behaviour is an action taken to reduce feared consequences.",
   mechanism: "Avoidance is negatively reinforced because it removes distress immediately, which is why it persists. Graded exposure works by allowing the prediction to be disconfirmed. Where the prediction is accurate, exposure cannot disconfirm it, which is why environmental change must come first.",
   secondExample: "Consider a student who avoids school. If the avoidance follows bullying, the intervention is safety and social repair, not exposure. If it follows the dread of a specific classroom demand, the intervention may be a support plan. Assuming a phobia misreads the evidence.",
   mistake: "The usual errors are treating every anxiety as a disorder, using exposure when the fear is accurate, and missing anxiety because the person describes it physically rather than emotionally. A fourth is assuming that a reduction in anxiety is progress when the person has simply stopped attempting anything.",
   application: "This shapes the referral question: is this a disorder or a response. The answer determines whether the target is the person, the environment, or both.",
   summary: "Anxiety is the most common co-occurring condition and is often driven by unpredictability and past experience. An accurate fear is not a disorder. Environmental change comes before exposure. Therapy is for the anxiety that generalises beyond its cause.",
  },
  tips: [
   {kind: 'key', text: "Ask what the person is predicting. If the prediction is accurate, fix the situation first."},
   {kind: 'warning', text: "A calmer person who has stopped doing things is not improved. Check what they have given up."},
   {kind: 'relevance', text: "This distinction prevents years of therapy aimed at a reasonable fear."},
  ]
 },
 {
  id: "68",
  title: "Depression and suicidality: asking directly, and what to do",
  explanation: "Objective: by the end of this lesson you should be able to distinguish depression from burnout and from the flat presentation of autism, ask about suicidal thoughts directly, and describe the immediate response. Depression is common alongside both conditions and is frequently missed because the presentation is atypical: irritability rather than sadness, physical complaints, and a flat affect that is read as part of the autism. Asking about suicide does not increase risk, and not asking leaves risk unassessed. If someone discloses thoughts of suicide, the response is immediate safety planning and connection to crisis support, not a referral letter in three weeks.",
  example: "Consider an autistic adult who reports exhaustion and loss of interest. Treated as depression, the plan is an antidepressant. Asked about the preceding year, they describe twelve months of masking at a new job with no recovery time. That is burnout, and the treatment is reduced load. Now consider the same report plus active suicidal ideation with a plan. That is a crisis regardless of the cause, and it takes priority over the diagnostic question.",
  question: "Why does asking directly about suicide not increase risk?",
  answer: "Because evidence shows that asking does not create suicidal thoughts and improves disclosure and safety planning",
  distractor: "Because suicidal people always deny it, so the question has no effect either way",
  correction: "Disclosure improves when the question is direct and non judgemental, and asking communicates that the topic is permitted. The myth that asking plants the idea has been tested and rejected. The practical consequence is that a clinician who does not ask is choosing not to know.",
  depth: {
   definitions: "Suicidal ideation is thoughts of ending one's life. A safety plan is an agreed set of steps and contacts for a crisis. Passive ideation is a wish not to exist without a plan. Burnout is exhaustion from sustained demand.",
   mechanism: "Depression reduces energy, sleep and appetite, and impairs concentration, which is why it can look like a worsening of the underlying condition. Social withdrawal reduces the chance that anyone notices. That is why screening should be routine rather than prompted by a complaint.",
   secondExample: "Consider a person who mentions in passing that they would not mind not waking up. That is passive ideation and deserves a direct follow up question, not a change of subject. The follow up is: are you thinking about ending your life, do you have a plan, and what has kept you safe so far.",
   mistake: "The usual errors are assuming the flat affect is autism, waiting for the person to raise it, and responding to disclosure with a routine referral. A fourth is treating burnout as depression and missing the environmental cause.",
   application: "This is the lesson with the highest stakes. Ask directly, record the answer, make a safety plan, and know the local crisis number. Those four actions are the response.",
   summary: "Depression is common and often atypical. Asking about suicide does not increase risk and improves disclosure. Active ideation is a crisis that outranks the diagnostic question. Burnout and depression require different responses.",
  },
  tips: [
   {kind: 'key', text: "Ask the direct question: are you thinking about ending your life. Indirect questions get indirect answers."},
   {kind: 'warning', text: "Do not leave a disclosure with a routine referral. Make a plan before the appointment ends."},
   {kind: 'relevance', text: "If this is about you, tell someone today. That is the whole instruction."},
  ]
 },
 {
  id: "69",
  title: "Eating and feeding: restriction that is not about weight",
  explanation: "Objective: by the end of this lesson you should be able to distinguish avoidant and sensory based eating from anorexia, and describe the risks and the approach. Many autistic and ADHD people eat a narrow range for reasons that have nothing to do with body image: texture, smell, temperature, colour, unpredictability of mixed foods, difficulty with change, or difficulty organising meals. When the restriction causes nutritional deficiency or weight loss, it is a clinical problem that needs treatment, and the treatment is not a weight focused eating disorder programme.",
  example: "Consider a young person who eats six foods and refuses anything mixed. The intake is sufficient and stable, so the issue is variety rather than danger. Now consider the same restriction plus weight loss, fatigue and a low ferritin. That needs dietetic support and, where possible, gradual expansion with sensory testing rather than a confrontation about control. Treating the second as anorexia would misidentify the mechanism and may worsen the fear.",
  question: "What distinguishes avoidant eating from anorexia?",
  answer: "The driver: sensory and predictability factors rather than body image and fear of weight gain, which changes the treatment entirely",
  distractor: "The severity of weight loss, since anorexia always causes more weight loss than avoidant eating",
  correction: "Weight can be low in both, and severity does not separate them. The distinction is the mechanism, which determines what helps. A weight focused programme assumes a fear of weight gain; if the actual driver is texture, the programme addresses the wrong thing and can increase distress.",
  depth: {
   definitions: "ARFID is avoidant restrictive food intake disorder, defined by restriction without body image disturbance. Sensory sensitivity affects texture, smell and temperature. Nutritional deficiency is a measurable shortfall. Food chaining is gradual expansion from an accepted food.",
   mechanism: "Restriction is maintained by aversive sensory consequences and by the relief of eating something predictable. Each avoided food narrows the repertoire, which increases anxiety about new foods. Treatment works by reducing the threat of new foods and expanding gradually, not by requiring a leap.",
   secondExample: "Consider an adult who eats one meal repeatedly and functions well. It is not healthy in the long run but it is not a crisis. A dietitian can work on two additions over six months while monitoring the nutrients most at risk. The pace is part of the treatment.",
   mistake: "The usual errors are assuming an eating disorder with body image concerns, forcing exposure, and ignoring micronutrient risk in someone whose weight is normal. A fourth is treating a stable restricted diet as normal when it is limiting the person's life.",
   application: "This matters for anyone with a narrow diet and for families in conflict over food. Ask what is aversive, what is safe, and what nutrition is missing, rather than opening with what must be eaten.",
   summary: "Restriction can be sensory and predictability driven rather than weight focused. Weight does not distinguish the two; mechanism does. Treatment expands gradually and monitors nutrients. Forcing exposure increases distress.",
  },
  tips: [
   {kind: 'key', text: "Ask what is safe to eat and what makes a food unacceptable. The answer is the treatment plan."},
   {kind: 'warning', text: "Do not assume an eating disorder means body image. In this population it often does not."},
   {kind: 'relevance', text: "A stable narrow diet still needs a nutrient check, especially iron and B12."},
  ]
 },
 {
  id: "70",
  title: "Sleep disorders beyond insomnia",
  explanation: "Objective: by the end of this lesson you should be able to distinguish insomnia from sleep disordered breathing, restless legs and circadian delay, and describe why each needs a different response. Insomnia is difficulty getting to sleep or staying asleep. Sleep apnoea is repeated interruption of breathing, which fragments sleep and produces daytime inattention and irritability that look exactly like ADHD. Restless legs produce an urge to move that worsens at rest and in the evening. Circadian delay shifts the whole clock later. Each has a different treatment, and none responds to the others' remedy.",
  example: "Consider an adult who snores, wakes unrefreshed and cannot concentrate. Treated as ADHD, they are offered a stimulant, which masks the sleepiness and worsens the night. Assessed for apnoea, they receive treatment and the daytime symptoms resolve. Now consider a teenager who cannot fall asleep before two in the morning and cannot wake for school. That is circadian delay, treated by light and schedule rather than by sedatives.",
  question: "Why must breathing be assessed before treating inattention as ADHD?",
  answer: "Because sleep apnoea produces the same daytime profile and is treatable, so missing it means treating the wrong thing",
  distractor: "Because apnoea is more common than ADHD in every age group, so it always comes first",
  correction: "It is not more common in every group, but it is common enough and its consequences are large, which is why it belongs in the differential. The argument is about sequence in assessment, not about prevalence ranking. A missed apnoea is a missed opportunity with a clear remedy.",
  depth: {
   definitions: "Apnoea is cessation of breathing during sleep. Hypopnoea is reduced breathing. Restless legs syndrome is an urge to move, worse at rest. Circadian delay is a later phase of the internal clock. Sleep hygiene is the behavioural set supporting sleep.",
   mechanism: "Fragmented sleep reduces restorative stages, which impairs attention, mood and impulse control. Restless legs are associated with iron status and are worse in the evening. Circadian delay is set by light timing, so morning light and evening darkness shift the clock earlier over weeks.",
   secondExample: "Consider a child who has enlarged tonsils, mouth breathes and is hyperactive in the day. Removal of the tonsils improves behaviour and attention. The diagnosis was never psychiatric; the airway was the problem.",
   mistake: "The usual errors are treating inattention as ADHD without asking about sleep, ignoring snoring, and using sedatives for a circadian problem. A fourth is diagnosing restless legs without checking iron status.",
   application: "This is the highest yield medical question in the whole course. Ask about snoring, pauses in breathing, morning headache, unrefreshed sleep and leg symptoms, and check iron where restless legs are described.",
   summary: "Insomnia, apnoea, restless legs and circadian delay are different problems with different treatments. Apnoea mimics ADHD and is treatable. Circadian delay responds to light and schedule. Ask about snoring before treating inattention.",
  },
  tips: [
   {kind: 'key', text: "Four questions: do you snore, do you wake unrefreshed, do your legs move at night, what time do you actually fall asleep."},
   {kind: 'warning', text: "A stimulant given to someone with apnoea masks the problem and worsens the night."},
   {kind: 'relevance', text: "This is a five minute conversation that can change a diagnosis."},
  ]
 },
];
