import type {AdhdAutismLesson} from './level1';

/**
 * Level five: medication and treatment evidence, stated plainly.
 *
 * Stimulants, non-stimulants, antidepressants, antipsychotics, therapy, how to judge an
 * intervention, alternative treatments and their harms, monitoring, and shared decisions.
 *
 * This level is education. It does not prescribe, and every lesson that touches
 * medication says so explicitly: decisions belong with a prescriber who knows the person.
 */
export const adhdAutismLevel5: AdhdAutismLesson[] = [
 {
  id: "41",
  title: "Stimulants: the largest effect in the formulary",
  explanation: "Objective: by the end of this lesson you should be able to describe how stimulants work, what effect size means for them, and why a large average effect does not predict an individual response. Methylphenidate and amphetamine preparations increase dopamine and noradrenaline signalling, and they reduce ADHD symptoms with some of the largest effect sizes seen in psychiatry, in the range of half a standard deviation to nearly one depending on preparation and outcome. The effect on symptoms is fast, often within an hour, which is also why the response is easy to test. The effect on long term outcomes such as education and employment is smaller and harder to establish, which is a separate question from symptom control.",
  example: "Consider two people with the same diagnosis. The first responds to a low dose within days, with clear benefit and mild appetite loss. The second tries two preparations and finds no benefit at tolerated doses. A large average effect describes the first population better than the second, and neither experience is invalid. That is why treatment is a trial with a defined observation period rather than a prescription based on diagnosis alone.",
  question: "What does a large average effect size tell you about your own likely response?",
  answer: "That the chance of benefit is higher than for a small effect treatment, but not what your own response will be",
  distractor: "That the medication will work for you, since the average effect is large",
  correction: "An average is a summary across people, and individual responses vary from substantial benefit to none to intolerable side effects. The practical implication is a trial with pre agreed measures, not a prediction. This is the same logic as any treatment with heterogeneous response, and it is why monitoring is part of the prescription rather than an optional extra.",
  depth: {
   definitions: "Effect size expresses the size of a difference in standard deviation units. A stimulant increases synaptic catecholamines. Titration is adjusting dose to effect and tolerance. Response is a clinically meaningful improvement on agreed measures.",
   mechanism: "Stimulants block reuptake and, for amphetamines, promote release and reverse transport, raising synaptic concentration. The result is improved signal to noise in prefrontal circuits supporting working memory and inhibition. Because the drug is short acting, effects and side effects appear and resolve within hours, which makes titration unusually informative compared with drugs that take weeks.",
   secondExample: "Consider a student who takes a dose at eight and finds the morning manageable and the afternoon difficult. That pattern is information about duration, not about whether the drug works. Extended release preparations exist for exactly this reason, and the choice is a matching problem between the drug's time course and the day's demands.",
   mistake: "The usual errors are judging response after one day, assuming a large average effect guarantees benefit, and escalating dose without defining what improvement would look like. A fourth is ignoring the time course and concluding the drug stopped working at lunchtime.",
   application: "This is how to have the conversation with a prescriber: what are we measuring, over what period, at what dose, and what would make us stop. Those four questions turn a prescription into a trial.",
   summary: "Stimulants have large effects on symptoms and act within hours. A large average effect does not predict an individual response. Response varies from substantial to none. Titration should be a trial with agreed measures.",
  },
  tips: [
   {kind: 'key', text: "Define what improvement looks like before starting, or you will argue about impressions."},
   {kind: 'warning', text: "One day is not a trial. Immediate effects are real but need a week of observation."},
   {kind: 'relevance', text: "This lesson is education, not advice about your own medication. Decisions belong with your prescriber."},
  ]
 },
 {
  id: "42",
  title: "Stimulant safety: the side effects that matter",
  explanation: "Objective: by the end of this lesson you should be able to list the common and the serious adverse effects of stimulants, and describe the monitoring that follows from them. Common effects are appetite loss, sleep difficulty, headache, stomach upset and a rise in heart rate and blood pressure. Serious effects are rare but include cardiovascular events in people with underlying heart disease, psychiatric effects such as agitation or psychosis at high doses, and misuse. Growth in children is slowed modestly and is usually managed with dose holidays or monitoring rather than stopping.",
  example: "Consider a child who loses weight after starting treatment. The plan is to weigh at each visit, to move the dose after breakfast, and to add a structured snack in the evening when appetite returns. Compare that with stopping the drug immediately, which removes a benefit without solving a manageable problem. Now consider an adult with a palpitation and a family history of sudden cardiac death. That is a reason for assessment before starting, not a reason to ignore the symptom afterwards.",
  question: "Why is appetite loss managed rather than treated as a reason to stop?",
  answer: "Because it is common, predictable and can usually be managed with timing, snacks and monitoring without losing the benefit",
  distractor: "Because weight loss in childhood has no long term consequences, so it can be ignored",
  correction: "Growth and weight matter, which is why monitoring exists. The claim is that the effect is usually manageable rather than that it is unimportant. Ignoring weight loss is as wrong as stopping unnecessarily; the correct response is measurement and adjustment.",
  depth: {
   definitions: "Adverse effect is an unwanted consequence of treatment. Monitoring is scheduled measurement of specified parameters. Contraindication is a condition that makes a treatment unsafe. Misuse is use outside the prescribed pattern.",
   mechanism: "Stimulants reduce appetite through central mechanisms and increase sympathetic tone, which raises heart rate and blood pressure. Tolerance to some effects develops; others persist. Because the drug is controlled, diversion and misuse are also risks, which is why prescribing involves quantity limits and review.",
   secondExample: "Consider an adult whose blood pressure rises from normal to borderline. That is a reason for more frequent measurement and a conversation about dose, not necessarily a reason to stop. The decision depends on the size of the change, the benefit obtained, and the person's other risks.",
   mistake: "The usual errors are ignoring weight and blood pressure, stopping abruptly without a plan, and failing to ask about other drugs and cardiac history. A fourth is assuming a controlled drug is inherently more dangerous than an uncontrolled one.",
   application: "This is what monitoring looks like in practice: weight, height in children, blood pressure and heart rate, sleep, appetite and mood, at defined intervals. Ask what will be measured and how often.",
   summary: "Common effects are appetite loss, sleep difficulty and raised heart rate. Serious effects are rare and mostly relate to pre-existing cardiac risk. Growth effects are monitored and usually managed. Monitoring is part of the treatment, not an optional extra.",
  },
  tips: [
   {kind: 'key', text: "Ask what will be measured and when. If nothing is measured, nothing is being monitored."},
   {kind: 'warning', text: "Do not ignore chest symptoms or a strong family history of cardiac death. Assess before and during."},
   {kind: 'relevance', text: "This is general education. Your own medication decisions belong with your prescriber."},
  ]
 },
 {
  id: "43",
  title: "Non-stimulants: slower, smaller, sometimes better",
  explanation: "Objective: by the end of this lesson you should be able to compare non-stimulant options with stimulants, and to identify who might prefer them. Atomoxetine increases noradrenaline, guanfacine and clonidine act on alpha two receptors, and all take weeks rather than hours to work. Effects are smaller on average than stimulants, and they suit people who cannot tolerate stimulants, who have tics or anxiety, who are at risk of misuse, or who prefer a drug that is not controlled and does not wear off during the day.",
  example: "Consider an adult with ADHD and significant anxiety who finds stimulants make the anxiety worse. A non-stimulant taken daily produces a modest improvement over six weeks with less anxiety. The effect is smaller and the outcome is better, because the treatment fits the person rather than the average. Now consider a child with tics that worsen on a stimulant; a non-stimulant may be preferred even at a lower expected benefit.",
  question: "Why would a smaller average effect be the right choice for some people?",
  answer: "Because tolerability, interactions, tics, anxiety and misuse risk can matter more than the size of the average symptom effect",
  distractor: "Because non-stimulants are safer in every respect and should therefore be first line for everyone",
  correction: "Neither class is universally safer; they have different risk profiles. Stimulants have more cardiovascular and misuse considerations, non-stimulants have sedation, stomach upset and slower onset, and a rare liver signal for one. The choice is a matching problem between profile and person, which is why guidelines describe options rather than a single path.",
  depth: {
   definitions: "A non-stimulant is a drug that does not increase dopamine release in the stimulant pattern. Alpha two agonists reduce sympathetic outflow. Onset is the time to a full effect. A controlled drug is subject to prescribing restrictions.",
   mechanism: "Atomoxetine blocks noradrenaline reuptake selectively, which raises prefrontal noradrenaline and, indirectly, dopamine in that region. Alpha two agonists act presynaptically to modulate arousal. Both produce gradual changes in network function, which is why weeks are required and why the effect grows rather than appearing within an hour.",
   secondExample: "Consider a family who want a medication that does not need to be taken at school. A once daily non-stimulant avoids the issue entirely. The trade is a smaller effect and a longer wait, which may be a good trade for them and a poor one for someone who needs immediate control of symptoms.",
   mistake: "The usual errors are judging a non-stimulant after a week, assuming no effect because it does not feel like a stimulant, and treating stimulants as the only real treatment. A fourth is ignoring interactions with antidepressants and blood pressure drugs.",
   application: "This is the conversation about fit: what matters most, what can be tolerated, and what the person's day looks like. Naming the trade offs makes the decision honest.",
   summary: "Non-stimulants act over weeks with smaller average effects. They suit people who cannot tolerate stimulants, have tics or anxiety, or need all day cover. Risk profiles differ rather than one class being safer. The choice is a fit, not a hierarchy.",
  },
  tips: [
   {kind: 'key', text: "Give a non-stimulant at least four to six weeks before judging it."},
   {kind: 'warning', text: "Do not assume smaller effect means no effect. The average hides the people who respond well."},
   {kind: 'relevance', text: "Education only. Your prescriber decides, and you are allowed to ask about alternatives."},
  ]
 },
 {
  id: "44",
  title: "Antidepressants and autism: what SSRIs do and do not do",
  explanation: "Objective: by the end of this lesson you should be able to describe what selective serotonin reuptake inhibitors are used for in autistic people, what the evidence supports, and what they do not treat. SSRIs are used for depression, anxiety and obsessive compulsive disorder, including in autistic people. They do not treat autism itself, and trials of SSRIs for repetitive behaviour in autistic children have not shown reliable benefit. The evidence for treating anxiety in autistic adults is modest and mostly extrapolated, which is normal in this field and should be stated rather than hidden.",
  example: "Consider an autistic adult with disabling anxiety and rumination, treated with an SSRI and psychological support. The anxiety improves and the autism does not, which is the expected result. Now consider a child whose repetitive behaviour is treated with an SSRI hoping to reduce the autism. The behaviour may be regulating and pleasant, and the drug may add side effects without benefit, which is why the target matters more than the drug.",
  question: "What is an SSRI expected to treat in an autistic person?",
  answer: "A co-occurring condition such as depression or anxiety, not autism itself",
  distractor: "The core features of autism, since serotonin is involved in social behaviour",
  correction: "Serotonin is involved in many processes, which is not the same as a treatment target. Trials have not shown that SSRIs change core autistic features, and treating repetitive behaviour as a symptom to suppress can remove a regulation strategy. The distinction between treating a co-occurring condition and treating the diagnosis is the whole lesson.",
  depth: {
   definitions: "An SSRI blocks serotonin reuptake. A co-occurring condition is a separate diagnosis. Core features are the defining characteristics of autism. Extrapolation is applying evidence from one population to another.",
   mechanism: "SSRIs raise synaptic serotonin over weeks, which produces gradual changes in mood and anxiety circuits. Serotonin also affects gastrointestinal function and sleep, which is why side effects include nausea and sleep change. Autistic people may be more sensitive to some side effects, which is a clinical observation rather than a settled finding.",
   secondExample: "Consider a person whose anxiety is driven by unpredictable environments. A drug may reduce the physiological component while the environment continues to generate the anxiety. The combination of drug and environmental change is usually more effective than either alone, which is why the non drug part of the plan matters.",
   mistake: "The usual errors are treating autism with an SSRI, suppressing a regulating behaviour, and ignoring withdrawal effects when stopping. A fourth is assuming that a drug licensed for adults behaves identically in children.",
   application: "This helps you read a prescription: what is the target, what would improvement look like, and what is the plan for review. Those questions apply to any medication, and they make the conversation specific.",
   summary: "SSRIs treat co-occurring depression and anxiety, not autism. Trials do not support SSRIs for core features or repetitive behaviour. Evidence in autistic adults is modest and partly extrapolated. The target, not the drug, is the decision.",
  },
  tips: [
   {kind: 'key', text: "Ask what the drug is targeting. If the answer is autism, ask a second question."},
   {kind: 'warning', text: "Stopping an SSRI abruptly causes withdrawal. Taper with a plan."},
   {kind: 'relevance', text: "Education only. This lesson does not advise on your own prescription."},
  ]
 },
 {
  id: "45",
  title: "Antipsychotics for behaviour: the overprescribing problem",
  explanation: "Objective: by the end of this lesson you should be able to explain why antipsychotics are sometimes used for behaviour in autistic people, why that use is contested, and what the alternatives are. Antipsychotics, particularly risperidone and aripiprazole, reduce irritability and aggression in some autistic children and are licensed for that purpose in some countries. They are also used far more widely than the evidence supports, often to manage behaviour that reflects an unmet need, an unsuitable environment or untreated pain. Their metabolic and movement side effects are substantial and cumulative.",
  example: "Consider a child prescribed an antipsychotic for aggression. The behaviour began when a classroom aide changed and the routine broke. Restoring predictability and treating a dental infection reduces the aggression, and the drug is tapered. Compare that with continuing the drug for years because the behaviour is quieter, while weight, lipids and movement are never checked. The first is treatment; the second is sedation with a prescription.",
  question: "Why is antipsychotic use for behaviour considered overused?",
  answer: "Because behaviour often signals an unmet need, so suppressing it with sedation treats the signal rather than the cause",
  distractor: "Because antipsychotics have no effect on aggression, which is why they should never be used",
  correction: "They do reduce aggression in some people, which is why the licence exists. The problem is indication creep: a drug for severe irritability becomes a routine response to any difficult behaviour, without a functional assessment and without monitoring. The argument is about appropriateness and monitoring, not about efficacy being zero.",
  depth: {
   definitions: "An antipsychotic blocks dopamine receptors, mainly D2. Irritability is a specified target in trials. Metabolic syndrome is the cluster of weight gain, glucose and lipid changes. Tardive dyskinesia is a late movement disorder.",
   mechanism: "Blockade of dopamine in mesolimbic pathways reduces agitation; blockade elsewhere produces sedation, weight gain, raised prolactin and movement effects. The metabolic effects accumulate, which is why monitoring weight, glucose and lipids is mandatory rather than optional, and why long term use without review is a serious failure.",
   secondExample: "Consider an adult in supported living given an antipsychotic for agitation. A functional assessment finds that agitation occurs when the television is on in the evening. A change to the schedule removes the behaviour, and the drug is reduced. The behaviour was communication, and the drug was a way of not listening.",
   mistake: "The usual errors are using a drug instead of a functional assessment, failing to monitor metabolic effects, and continuing indefinitely without review. A fourth is assuming that a quieter person is a better outcome.",
   application: "This is the strongest argument in the course for functional assessment. If a behaviour is being medicated, ask what need it expresses and what else has been tried. That question is legitimate and should be asked.",
   summary: "Antipsychotics reduce irritability in some people and are licensed for it. They are overused for behaviour that signals an unmet need. Metabolic and movement effects accumulate. Functional assessment and monitoring are the safeguards.",
  },
  tips: [
   {kind: 'key', text: "If a behaviour is being medicated, ask what need it expresses before accepting the prescription."},
   {kind: 'warning', text: "Weight, glucose, lipids and movement must be monitored on an antipsychotic. Ask when they were last checked."},
   {kind: 'relevance', text: "A quieter person is not automatically a better supported person."},
  ]
 },
 {
  id: "46",
  title: "Psychological therapies: what has evidence",
  explanation: "Objective: by the end of this lesson you should be able to name the psychological interventions with the best evidence for ADHD and for autistic adults, and to describe the adaptations that make them work. For ADHD in adults, cognitive behavioural therapy adapted to executive difficulty, coaching and organisational skills training have reasonable evidence as additions to medication. For anxiety in autistic adults, adapted cognitive behavioural therapy has the best evidence. For children, parent training and behavioural classroom support are well supported. Generic counselling without adaptation has weak evidence.",
  example: "Consider an adult with ADHD who has tried medication and still cannot manage paperwork. Adapted CBT targets the specific behaviours: external reminders, task breakdown, realistic planning and dealing with avoidance. Compare that with weekly talking about childhood, which may be valuable for other reasons but does not change the paperwork. The difference is whether the therapy targets the mechanism.",
  question: "What makes a therapy adapted rather than generic?",
  answer: "That it is modified for the specific cognitive and sensory profile, with concrete strategies rather than reliance on insight alone",
  distractor: "That it is delivered by a specialist rather than a general therapist, which is the only difference that matters",
  correction: "Specialist delivery matters for experience, but adaptation is about content and method: shorter sessions, written summaries, concrete between session tasks, sensory considerations and explicit structure. A specialist delivering generic therapy is less helpful than a general therapist following an adapted protocol.",
  depth: {
   definitions: "Cognitive behavioural therapy targets the relationship between thoughts, feelings and behaviour. Coaching is goal focused support with practical accountability. Parent training teaches strategies for behaviour and communication. Adaptation modifies delivery for a profile.",
   mechanism: "ADHD affects the translation of intention into action, so insight alone changes little. Adapted therapy supplies structure, external cues and small achievable steps, which addresses the mechanism. For anxiety in autism, adaptation manages sensory and interoceptive triggers and makes the cognitive model explicit, since standard therapy assumes inferences the person may not make.",
   secondExample: "Consider two courses of CBT for the same adult. The first is standard, with homework described verbally. The second provides written summaries, two short tasks per week, and a reminder system. The second produces change because the method matches the difficulty, not because the content differed.",
   mistake: "The usual errors are assuming insight produces behaviour change, offering generic counselling and calling it adapted, and ignoring the sensory environment of the therapy room. A fourth is treating therapy and medication as rivals rather than as complements.",
   application: "This is what to ask a therapist: what is the protocol, how is it adapted, what are the between session tasks, and how will we know it worked. Those questions separate a plan from a conversation.",
   summary: "Adapted CBT, coaching and parent training have reasonable evidence; generic counselling does not. Adaptation means content and method matched to the profile. Insight alone changes little when the difficulty is translating intention into action. Ask for a protocol and a measure.",
  },
  tips: [
   {kind: 'key', text: "Ask for written summaries and two concrete tasks a week. That is what adaptation looks like."},
   {kind: 'warning', text: "A therapist who has never adapted a protocol is offering the standard version, whatever the label."},
   {kind: 'relevance', text: "Therapy is a skill you can evaluate. You are allowed to ask what the plan is."},
  ]
 },
 {
  id: "47",
  title: "Judging an intervention without a statistics degree",
  explanation: "Objective: by the end of this lesson you should be able to evaluate a claim about an intervention using four questions, without needing to read the statistics in detail. The questions are: what was compared, who was in the study, what was measured, and how large was the difference in real terms. A trial that compared a treatment with nothing, in a selected group, measuring a proxy, with a small difference, supports a much weaker claim than its abstract suggests. Those four questions dispose of most marketing and much of the literature.",
  example: "Consider a supplement advertised with a study showing improvement. The comparison is against no treatment, the participants are twelve children recruited from one clinic, the measure is a parent rating, and the improvement is small. Now consider a trial comparing two active treatments, in three hundred children, measuring school attendance as well as symptoms. Both are studies; only the second supports a claim that a decision can rest on.",
  question: "Which question most often reveals a weak claim?",
  answer: "What was compared, because a comparison against nothing cannot separate the treatment from expectation or time",
  distractor: "How many participants there were, since sample size is the main determinant of truth",
  correction: "Sample size affects precision, but a large uncontrolled study is still uncontrolled. The comparison decides what the study can claim, and many weak interventions are supported by studies with no proper control. Size is the second question, not the first.",
  depth: {
   definitions: "A control group is the comparison condition. Blinding prevents knowledge of allocation from influencing measurement. A proxy outcome substitutes for the outcome that matters. An intention to treat analysis includes everyone as randomised.",
   mechanism: "Without a control, improvement cannot be attributed to the treatment, because expectation, attention and natural change all produce improvement. Blinding protects against differential reporting. Proxy outcomes matter when the proxy is not the thing the person cares about, which is common in behaviour research.",
   secondExample: "Consider a school programme that reports improved behaviour after introduction. Behaviour also improved in a comparable school without the programme, because the term was calmer. The difference in differences is small, and the programme is not the cause of the improvement. The comparison, not the sample size, exposes this.",
   mistake: "The usual errors are accepting an uncontrolled before and after study, judging by sample size alone, and treating a proxy as the outcome. A fourth is ignoring who paid for the study, which influences design and reporting even when nobody intends dishonesty.",
   application: "Use the four questions on any claim you meet: a supplement, a programme, a therapy, a device. It takes two minutes and prevents most expensive mistakes.",
   summary: "Ask what was compared, who was studied, what was measured and how large the difference is in real terms. A comparison against nothing supports almost nothing. Blinding and intention to treat protect the result. Size affects precision, not design.",
  },
  tips: [
   {kind: 'key', text: "Read the comparison first. If there is no control, almost nothing follows."},
   {kind: 'warning', text: "A large uncontrolled study is still uncontrolled."},
   {kind: 'relevance', text: "Four questions, two minutes, and most bad claims collapse."},
  ]
 },
 {
  id: "48",
  title: "Complementary and alternative: the harm that comes with hope",
  explanation: "Objective: by the end of this lesson you should be able to evaluate common alternative interventions for ADHD and autism, and to explain why some are not merely ineffective but dangerous. Diets, supplements, chelation, hyperbaric oxygen, exclusion protocols and various devices are marketed to families. Most have weak or absent evidence. Some carry direct harm: chelation has caused deaths, restrictive diets can cause nutritional deficiency, and hyperbaric treatment carries barotrauma risk. The ethical problem is that these are sold to people who are exhausted and desperate.",
  example: "Consider a family told that a restrictive diet will improve behaviour. They remove several food groups, the child eats less, and behaviour worsens because of hunger and micronutrient deficiency. The diet is then blamed for not working, and a second intervention is added. Now consider chelation, which has killed children through hypocalcaemia. The harm is not theoretical, and the marketing is aimed at love.",
  question: "Why is an ineffective intervention still a harm?",
  answer: "Because it costs money, time and hope, and it delays effective support, which is a real cost even when nothing toxic is given",
  distractor: "Because any intervention without evidence is equally dangerous, so all should be treated as toxic",
  correction: "The harms differ in kind and in size. Cost, delay and misplaced hope are harms; chelation and restrictive diets add direct physical risk. Recognising the gradient matters, because it allows a proportionate response rather than dismissing every family who asks.",
  depth: {
   definitions: "Complementary interventions are used alongside conventional care. Alternative interventions replace it. Anecdotal evidence is individual testimony. A harmful intervention causes direct damage; an ineffective one does not help.",
   mechanism: "Families turn to alternatives when conventional options are unavailable, slow or disappointing, which is a rational response to a system that has failed them. Marketing exploits that. The response that works is not contempt but a clear explanation of what is known and an alternative offer that addresses the underlying need.",
   secondExample: "Consider a parent who reports dramatic improvement on a supplement. The child also started a new school that week. Attributing the change to the supplement is understandable and unsupported. Asking what else changed is a respectful way to test the claim.",
   mistake: "The usual errors are dismissing the family as gullible, failing to ask what else changed, and ignoring the cost of delay. A fourth is assuming that natural means safe.",
   application: "This is how to answer a question about a supplement or a diet in a clinic: what is the evidence, what is the risk, what would we measure, and what else could we offer. That answer respects the person and protects them.",
   summary: "Most alternative interventions for ADHD and autism lack evidence, and some cause direct harm. Cost, delay and lost hope are harms even when nothing toxic is given. Families turn to alternatives when services fail. Ask what else changed, and offer something that works.",
  },
  tips: [
   {kind: 'key', text: "Ask what else changed in the same week. It is the fastest way to test an anecdote."},
   {kind: 'warning', text: "Chelation, restrictive diets and hyperbaric treatment carry real risk. Say so plainly."},
   {kind: 'relevance', text: "People do not choose alternatives out of stupidity. They choose them out of exhaustion."},
  ]
 },
 {
  id: "49",
  title: "Monitoring a treatment: measure what you care about",
  explanation: "Objective: by the end of this lesson you should be able to define a monitoring plan for any treatment, with measures that reflect function rather than impression. A monitoring plan states what will be measured, by whom, how often, and what result would lead to continuing, adjusting or stopping. The measures should include the thing the person wants to change and the side effects that matter, and should be recorded rather than remembered, because memory flatters treatments that are hard to start.",
  example: "Consider an adult starting a stimulant who wants to finish a course. The plan records hours of study per week, sleep duration, appetite and blood pressure, reviewed at two and six weeks. At six weeks study has doubled, sleep has fallen by an hour, and blood pressure is unchanged. That is a benefit with a cost, and the decision is explicit. Compare that with an impression that it helps, which cannot be examined.",
  question: "What makes a monitoring measure useful?",
  answer: "That it reflects a real outcome the person cares about, is recorded, and is compared at defined intervals",
  distractor: "That it is a validated clinical scale, since only standardised instruments are legitimate",
  correction: "Scales are useful and they are not the only option. A count of hours studied or nights slept is often more meaningful and more motivating than a symptom score. What matters is that the measure is defined in advance, recorded, and comparable, which a validated scale and a simple count both satisfy.",
  depth: {
   definitions: "A monitoring plan specifies measures, timing and decision rules. Function is what a person can do. A side effect check is a defined list of adverse effects. A review date is a scheduled reassessment.",
   mechanism: "Memory is reconstructive and biased towards recent and salient events, so impressions drift with mood and expectation. Recording anchors the comparison. The decision rule matters because it prevents the common pattern of continuing a treatment that is neither helping nor clearly harming.",
   secondExample: "Consider a family trialling a sleep intervention. They record wake time, sleep onset and night waking for two weeks. The record shows improvement in onset but not in waking, which points to a different intervention than the one planned. Without the record, they would have concluded success or failure globally.",
   mistake: "The usual errors are relying on impression, measuring only symptoms and not function, and having no stopping rule. A fourth is changing two things at once, which makes attribution impossible.",
   application: "This is how to run any trial on yourself or a family member: one change, defined measures, a review date, and a stopping rule. It is also how to hold a service to account.",
   summary: "Monitoring needs defined measures, a schedule and a decision rule. Function counts as much as symptoms. Recording beats memory. Change one thing at a time so the result is attributable.",
  },
  tips: [
   {kind: 'key', text: "Write the measures and the stopping rule before starting. After is too late to be honest."},
   {kind: 'warning', text: "Do not change two things at once. You will not know which one worked."},
   {kind: 'relevance', text: "One recorded week beats six months of impression."},
  ]
 },
 {
  id: "50",
  title: "Shared decisions, and how to stop",
  explanation: "Objective: by the end of this lesson you should be able to describe what a genuinely shared decision contains, and to plan a safe discontinuation. Shared decision making means the clinician brings evidence and experience, the person brings goals, values and constraints, and the decision is made together and recorded. It also includes the option of doing nothing, and the option of stopping something already started. Stopping needs a plan because some drugs require tapering and because the underlying difficulty may return.",
  example: "Consider a review appointment that begins with how are the tablets going. That is not a shared decision; it is a request for compliance. Now consider an appointment that begins with what has changed, what matters most to you now, what are the side effects costing, and what would you like to try. The second produces a decision the person owns, and ownership predicts continuation better than instruction does.",
  question: "What makes discontinuation a decision rather than a failure?",
  answer: "That it is planned against defined goals, with tapering where needed and a review to catch return of symptoms",
  distractor: "That stopping treatment is always appropriate once symptoms improve, since the condition has resolved",
  correction: "Improvement on treatment is not evidence that the condition has gone. Stopping is legitimate when the goals are met, the costs outweigh the benefits, or the person prefers to try without. The planning is what distinguishes a considered stop from an abrupt one, and tapering matters for several drugs.",
  depth: {
   definitions: "Shared decision making is a collaborative process using evidence and values. A discontinuation plan specifies how to stop, what to watch for and when to review. Relapse is the return of symptoms after improvement.",
   mechanism: "Adherence depends on the person's agreement with the plan, which is why decisions made for someone rather than with them fail. Recording the decision and the reasons also makes review possible, because a later appointment can ask what changed rather than starting from impressions.",
   secondExample: "Consider an adult who stops a stimulant before a demanding period because of appetite loss, and who plans to restart afterwards. With a plan, the gap is managed and the person returns when the demand arrives. Without one, the stop becomes permanent by default.",
   mistake: "The usual errors are presenting a decision as a recommendation with no alternatives, omitting the do nothing option, and stopping without a taper or a review. A fourth is treating a request to stop as non adherence.",
   application: "This is the model to ask for: what are the options, what are the likely outcomes of each, what matters to me here, and what is the plan for review. Those questions make you a participant rather than a recipient.",
   summary: "Shared decisions combine evidence with the person's goals and include doing nothing. Discontinuation is a legitimate planned decision, not a failure. Tapering and review make it safe. Recording the reasoning makes review possible.",
  },
  tips: [
   {kind: 'key', text: "Ask for the options, including doing nothing, before agreeing to a plan."},
   {kind: 'warning', text: "Do not stop a drug abruptly because a week felt good. Plan the taper with your prescriber."},
   {kind: 'relevance', text: "Education only. Every medication decision here belongs with your clinician."},
  ]
 },
];
