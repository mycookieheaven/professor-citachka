import type {LessonExpansion} from '../lesson-expansion';

export const subject = 'psychiatry';

/**
 * Psychiatry lessons 01 to 20, the first level of the subject. Each expansion keeps the claim,
 * terminology and quiz fields of the short lesson it replaces, and adds the teaching around it:
 * a full explanation, a worked example, the six-field depth set, cited readings and a study
 * sequence. The readings are open-access textbook sections and review articles on stable pages,
 * chosen so that each note can say what to read and how it bears on the lesson. The subject is
 * taught as concepts and careful assessment, not as personal advice: no expansion diagnoses
 * anyone, recommends a medicine, or substitutes for qualified clinical care. The question,
 * answer, distractor and correction of each lesson are untouched.
 */
export const expansions: Record<string, LessonExpansion> = {
  '01': {
    explanation:
      "Objective: state what psychiatry is as a discipline, and state what a lesson about categories can and cannot do for a reader. Psychiatry is the branch of medicine that studies mental disorders and provides medical assessment and treatment for the difficulties those categories describe. It works alongside psychology, nursing, social work and psychotherapy rather than replacing them, and it uses the same methods as the rest of medicine: history, examination, investigation and review over time. The categories a course teaches are shared descriptions of patterns that clinicians and researchers have agreed to name. A category is a tool for communication and for organising evidence, and it is not a verdict about any particular person. Reading a lesson on attention difficulties can tell you which questions a clinician would ask and why those questions matter. It cannot tell you why a specific person has those difficulties, because that answer depends on context: onset, course, sleep, physical health, medication, work, relationships, and what the difficulty means to the person living with it. Care therefore depends on context and on a qualified evaluation, which is a process of reasoning and review rather than a lookup. This course teaches concepts and careful assessment. It does not diagnose anyone and it does not recommend treatment.",
    example:
      "A student reads that poor concentration appears among the features of several different conditions, and starts to wonder about a friend who seems distracted in lectures. The useful move is to treat what was read as a prompt for questions rather than as an answer. What would a clinician want to know? When did the difficulty start, and what else was going on at the time? Is it present in every setting, or only in a noisy lecture theatre? How are sleep, hearing, eyesight, medication, stress and workload? What has the friend noticed themselves, and what would they want help with, if anything? None of those questions can be answered by watching one lecture, and none of them is a diagnosis. They are the raw material of an assessment. Notice also what the reading did here: it made the student more precise, not more certain. A lesson that ended with a label would have produced false confidence and a conversation the friend did not ask for. A lesson that produces better questions respects the limits of general information, and it leaves the assessment to someone qualified, with the person agreeing to it.",
    depth: {
      definitions:
        "Psychiatry is the medical specialty concerned with assessing and treating mental disorders. A mental disorder, in the descriptive systems used in this course, is a clinically significant disturbance in thinking, emotional regulation or behaviour associated with distress or impaired functioning. Assessment means gathering history, observation and collateral information, then reasoning about them. A formulation is a case-specific account of how difficulties arose and why they continue. A diagnosis is a named category applied when a defined criteria set is met. Education means general information about categories, and it is not an assessment of any person.",
      mechanism:
        "Why does a category fail to settle a case? Because categories group people by shared features, not by shared cause. Two people can meet the same criteria while differing in onset, course, physical health, circumstances and needs. A category earns its place by making communication and research possible: it lets a second clinician understand a description quickly, and it lets a study define who was included. That usefulness depends on the category being applied by someone who has checked the criteria against a real history, including the threshold of distress or impairment and the exclusion of other explanations. When a reader skips that step, the category stops doing its job and starts standing in for evidence. The discipline exists because the step from description to care requires clinical judgment, and this course teaches the reasoning without performing that step.",
      secondExample:
        "Consider a person who tells a friend that they are sleeping badly and cannot face their email. An educational response notices how many circumstances could produce that report: a new shift pattern, a painful injury, grief, an anxiety pattern, an untreated medical condition, a medication change, or an ordinary run of bad weeks. A diagnostic-sounding response picks one of those and treats the pick as knowledge. The difference is not caution for its own sake. The second response has closed the questions that would have discriminated between possibilities, while the first has kept them open and knows who could answer them. Both responses can be sympathetic, and only one of them is useful. The same distinction applies to reading about any category in this course, including the ones that seem most familiar.",
      mistake:
        "The common error is to treat a category as a description of a person rather than a tool for reasoning, so that a list of features becomes a verdict. A related error runs the other way: dismissing categories as arbitrary, and then refusing to learn them, which leaves a reader unable to follow any clinical discussion. Correct both by keeping the level explicit. This is a description of a category; this is a claim about a person; the second needs an assessment. A third error is using educational material to open a diagnostic conversation with someone who has not asked for one, which turns a private question into an unwelcome label.",
      application:
        "Practice without using personal information. Take one term from this lesson and write two sentences: one stating what the term means in general, and one stating what would have to be known before it could be applied to anyone. Then list three questions that a qualified assessment would ask, and one thing the lesson cannot tell you. Self-review: your sentences keep the category and the person separate, your questions are ones a person could answer or decline, and you named a real limit rather than a decorative one. If any sentence reads as a diagnosis of a real person, the level has collapsed and the sentence needs rewriting.",
      summary:
        "Psychiatry is a medical discipline whose categories organise evidence, so a lesson can sharpen your questions while only a contextual, qualified assessment can speak to one person.",
    },
    readings: [
      {
        title: 'OpenStax Psychology 2e, 15.1 What Are Psychological Disorders?',
        url: 'https://openstax.org/books/psychology-2e/pages/15-1-what-are-psychological-disorders',
        note:
          'Read the opening section for how the field defines a psychological disorder and for the warning that unusual behaviour alone does not establish one. It supplies the vocabulary this lesson uses when it says a category is a description rather than a verdict.',
      },
      {
        title: 'OpenStax Psychology 2e, 15.3 Perspectives on Psychological Disorders',
        url: 'https://openstax.org/books/psychology-2e/pages/15-3-perspectives-on-psychological-disorders',
        note:
          'The chapter sets biological, psychological and social accounts side by side and shows why no single one settles a case. Read it as a model of keeping several explanations alive rather than choosing the first plausible one.',
      },
    ],
    visual: {
      title: 'Separate a category from a person',
      description:
        'A reading order for keeping the level of a claim visible. Each step moves from general information about a category toward a claim about one person, and names what is missing at that point.',
      steps: [
        'Name the category the lesson is about and state it in general terms',
        'Write the criteria the category requires, including duration and impairment',
        'List the contextual facts about the person that no lesson can supply',
        'Say which of those facts a qualified assessment would ask about first',
        'State plainly what the lesson cannot tell you about this person',
        'Check that no sentence in your answer presents a category as a diagnosis',
      ],
    },
  },
  '02': {
    explanation:
      "Objective: separate the two sources of clinical information and explain why neither one settles a case. A symptom is an experience reported by a person. A sign is a finding observed by someone else. The distinction is about who supplies the information, not about how reliable or how serious the information is. Reports tell you what the person notices and how they describe it, which is the only route to experiences such as low mood, dread or hearing a voice. Observed findings tell you what another person could see or measure, such as slowed speech, restlessness, or a documented change in weight. Both can matter, and the two often disagree. Someone may report exhaustion while an observer notes that they spoke quickly; someone may deny difficulty while a relative describes weeks of withdrawal. Neither source outranks the other automatically, and neither alone necessarily identifies a disorder. The same reported experience can arise from illness, medication, sleep loss or circumstance, and the same observed slowing can reflect pain, fatigue or grief. Careful practice records which source produced each finding, notes the conditions under which it was collected, and considers context before offering any interpretation. This lesson teaches that discipline of attribution. It is not a diagnostic procedure.",
    example:
      "A patient reports feeling exhausted for a month. During the interview an observer notes slowed speech and long pauses before answers. These are different kinds of information: one is the person's account of an internal state, the other is a description of what another person noticed. It would be a mistake to treat the observation as the objective version and the report as merely subjective, because the report is the only available evidence about how the fatigue feels and what it limits. It would be an equal mistake to treat the report as complete, because the person may not know how slow their speech has become. Write both down, each marked with its source. Then ask what neither has established. Nothing in the two findings identifies a cause. Fatigue with slowed speech can accompany a mood change, a thyroid or anaemic condition, a medication effect, chronic pain, grief, or severe sleep disruption. The next step in a real assessment is not to pick the most familiar explanation but to gather the history that would discriminate between them. The record should make that work possible for the next clinician.",
    depth: {
      definitions:
        "A symptom is a subjective experience reported by the person, such as low mood, dread, pain, or hearing a voice. A sign is an observed or measured finding, such as slowed movement, reduced speech, tremor, or a documented change in weight. Collateral information comes from another source, such as a relative or a prior record, and it carries its own perspective and limits. Attribution means stating which source supports a statement. A finding is a piece of evidence; an interpretation is a claim about what that evidence means. Reliability concerns whether the same finding recurs under the same conditions, and validity concerns whether it supports the interpretation placed on it.",
      mechanism:
        "The two sources are informative for different reasons, which is why they can conflict without either being dishonest. Reports carry access to inner experience and to the person's understanding of it. Observations carry access to what is visible across an encounter and to behaviour the person may not monitor. Conflicts are therefore data rather than noise: they tell you that more information is needed, and often that the two sources were describing different moments or different settings. Context changes what a finding means, because the same behaviour serves different functions in different conditions. A person speaking slowly in a cold, unfamiliar room, in a second language, after a night shift, is not the same observation as the same person speaking slowly at home. Recording source and conditions is what makes a later reader able to weigh the finding.",
      secondExample:
        "Compare two ways of describing the same interview. The first note says: withdrawn, flat, poor historian. The second says: answered in single words, offered no dates, looked at the floor and paused before most answers, and said that the last two months have been the worst of their life. The second note preserves what was observed and what was reported, and a reader can see where the first note's adjectives came from and where they went beyond the evidence. Notice also what the second note leaves open: the brevity might reflect distress, a communication difference, pain, hearing difficulty, distrust of the setting, or an interview that asked too many closed questions. Only further inquiry separates those. The lesson is not that adjectives are forbidden, but that an adjective without a source is an interpretation smuggled in as a finding.",
      mistake:
        "A frequent error is to treat an observed sign as more scientific than a report, so that a person who describes severe distress but appears composed is judged to be exaggerating. A second error is the reverse, treating a report as complete and ignoring what an observer could add. A third error is recording an inference in the place where a finding belongs, so that a note says hostile or unmotivated rather than describing what happened. Correct all three by writing each statement with its source and its conditions, by keeping interpretation in the formulation, and by asking what the disagreement between sources would look like if each were accurate. That last question is usually more productive than deciding which witness to believe.",
      application:
        "Practice without recording any real encounter. Take the fictional sentence: the patient was exhausted and withdrawn and clearly depressed. Rewrite it as three separate lines: what the person reported, what an observer noticed, and what remains an inference. Then add one piece of context that could change the reading of the observation, and one question you would ask to test the inference. Self-review: each line names its source, no line presents an interpretation as a finding, and your added question could produce an answer that weakens your first guess. If your inference survived every possible answer, it was not a hypothesis but a conclusion.",
      summary:
        "Reports and observations are different evidence with different access, so record the source and the conditions, and treat disagreement as a prompt for more inquiry rather than a verdict.",
    },
    readings: [
      {
        title: 'PMC, The psychiatric interview: validity, structure, and subjectivity',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3668119/',
        note:
          'Read it for the argument that psychiatric symptoms and signs need epistemological scrutiny, because the interview itself generates the data. It is the conceptual background to this lesson: what counts as a sign, and who gets to say so.',
      },
      {
        title: 'PMC, Concordance of self- and informant-rated depressive symptoms in nursing home residents with dementia',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8981933/',
        note:
          'A cross-sectional study comparing symptoms rated by the person and by an informant in a specific population. Read the design and the rater-perspective discussion: two sources describing one construct produced different pictures, which is why the lesson asks you to record which source said what.',
      },
    ],
    visual: {
      title: 'Attribute every finding to a source',
      description:
        'A reading order for a mixed set of observations, used to keep reports, observations and inferences in separate places before any interpretation is offered.',
      steps: [
        'List each statement and mark it as reported, observed, or inferred',
        'For each observed item, note the conditions: setting, language, time of day, who was present',
        'For each reported item, note what the person emphasised and what they left out',
        'Name any place where the two sources disagree, without deciding which one is right',
        'Ask which question would produce evidence about the disagreement',
        'Move every inference into the formulation and leave the record descriptive',
      ],
    },
  },
  '03': {
    explanation:
      "Objective: explain why a clinical evaluation asks about duration, severity, distress, impairment and context, and why a single adjective carries almost none of that information. Ordinary language gives one word to very different situations. The word sad covers a disappointing afternoon, a bereavement, a recurrent illness and a mood that has been low for years. A clinical evaluation asks how long the change has lasted, how severe it is, how much it distresses the person, what it stops them doing, and what else was happening when it began. Those questions are not formalities. They are how ordinary fluctuations are separated from patterns that deserve further assessment. Duration matters because many reactions resolve, while persistence across weeks and settings suggests something that needs attention. Impairment matters because distress that interferes with work, study, sleep, relationships or self-care asks for help even when the symptom count looks modest. Context matters because the same report in a person after a bereavement, a shift change or a new medication means something different from the same report with no such change. Severity and distress matter because they guide urgency, not just labels. None of these dimensions can be read from an adjective, and this lesson is about asking for them rather than applying the word.",
    example:
      "Two people both describe themselves as sad. The first had a disappointing week: a project was cancelled, they slept badly for a few nights, and they are already planning the next attempt. The second describes six weeks of low mood with early waking, no appetite, no interest in things they used to enjoy, and an inability to complete ordinary work tasks. The vocabulary is shared, and the situations are not. What separated them was not a better adjective but a short set of questions: When did it start? What has it been like since? What has it stopped you doing? How bad is it on your worst day? What else changed around that time? Whom have you told? The first account may need nothing beyond ordinary support and a little time. The second needs a proper assessment with a qualified clinician, and possibly urgent attention if there was any thought of self-harm. Notice that nothing in this comparison produced a diagnosis. It produced a difference in urgency and in what further assessment is needed, which is exactly what duration and impairment are for.",
    depth: {
      definitions:
        "Duration is how long a change has persisted, measured against the person's own baseline rather than an ideal standard. Severity describes intensity within an agreed framework and is not the same as distress. Distress is the person's suffering, which may be high when visible impairment is low. Impairment describes reduced function in roles, relationships or self-care. Context includes recent events, physical health, medication, sleep, work and social circumstances. A threshold is the point at which a descriptive system treats a pattern as clinically significant, and such systems typically require both duration and impact rather than either alone. Fluctuation means variation over hours or days, which can point toward a different question than a stable change does.",
      mechanism:
        "Why do these dimensions do so much work? Because descriptive categories are defined by patterns over time and by consequences, not by any single measurable marker. A category that required only a feeling would include most of the population on most days, so the criteria add persistence and impact to produce a group worth studying and treating. That same logic is why assessment asks about function: two people with identical reports can differ in whether the difficulty changes what they can do. Function also constrains causal stories, since a change that began within days of a new medication or an acute illness needs a different question than a change that has drifted for years. Severity and distress then guide urgency, including whether the person needs help today. None of these judgments is mechanical, and a clinician records the reasoning rather than only the conclusion.",
      secondExample:
        "Consider a student who reports low mood, poor concentration and no appetite in the week before examinations. Compare them with a person who reports the same three things but where the change began months earlier, has continued through holidays, and has already cost them a job. Now add a third case: the same report in someone whose low mood began two days after starting a new prescribed medicine. Three similar descriptions, three different questions. The first may need support and a conversation about stress and sleep. The second needs a fuller assessment of a persistent pattern with real consequences. The third needs prompt discussion with the prescriber about the timing, not a decision made from an online lesson. The point of the comparison is that duration and impairment, not vocabulary, decide which conversation happens next.",
      mistake:
        "The most common mistake is treating intensity of language as a measure of severity, so that a calmly worded account is taken less seriously than a dramatic one. People differ enormously in how much they disclose and in what words they have for distress. A second mistake is assuming that visible functioning rules out serious difficulty, since some people maintain appearances at real cost. A third is using duration alone, so that a longstanding trait is treated as an illness, or a recent but severe change is treated as trivial because it is new. Correct all three by asking about onset, course, worst days, and effects on specific activities, and by recording what the person says they can no longer do rather than how upset they sound.",
      application:
        "Practice without using any personal account. Take the sentence: they have been low since the summer. Rewrite it as four questions that would make it usable: onset, course since onset, current severity on worst and best days, and specific functional effects. Then add one contextual question about recent changes in health, medication, sleep or circumstances. Self-review: your questions ask about observable or reported behaviour rather than inviting a label, at least one question concerns what the person can no longer do, and one question would change how urgent the concern is. If all your questions could be answered with a single word, they are too coarse to be useful.",
      summary:
        "Duration, severity, distress, impairment and context turn a shared word into a usable account, and they change urgency more reliably than any adjective does.",
    },
    readings: [
      {
        title: 'PMC, Functional impairment in patients with major depressive disorder: the 2-year PERFORM study',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5767094/',
        note:
          'A prospective study describing depressive symptoms, perceived cognitive symptoms and functional impairment over two years in outpatients. Read the design and the results section for how functional impairment is measured separately from symptom severity, which is the distinction this lesson asks you to keep.',
      },
      {
        title: 'OpenStax Psychology 2e, 15.7 Mood Disorders',
        url: 'https://openstax.org/books/psychology-2e/pages/15-7-mood-disorders',
        note:
          'Read the descriptions of depressive and bipolar patterns for how the criteria combine a minimum duration with distress or impairment. It is the general vocabulary behind this lesson, and it is written for readers who are not being assessed.',
      },
    ],
    visual: {
      title: 'Turn one adjective into a usable account',
      description:
        'A reading order for a vague report of a mood change, asking each dimension in turn so that duration and impairment, not vocabulary, drive the next step.',
      steps: [
        'State the word the person used, and treat it as a starting point only',
        'Ask when the change began and compare it with their earlier baseline',
        'Ask what the course has been: constant, fluctuating, improving, or recurring',
        'Ask what the person can no longer do, in specific named activities',
        'Ask about recent changes in health, medication, sleep and circumstances',
        'State how the answers changed the urgency of the next step, if they did',
      ],
    },
  },
  '04': {
    explanation:
      "Objective: explain what a biopsychosocial formulation does that a list of factors does not. A formulation connects biological, psychological and social factors into a case-specific explanation of how this person's difficulties arose and why they continue. The biological part might include sleep, pain, physical illness, medication or developmental history. The psychological part might include the person's interpretations, coping, learning history and current fears. The social part might include housing, work, money, relationships, discrimination and access to services. A checklist stops when the three headings are filled. A formulation goes further: it proposes which links are doing the work in this case, in what order, and how they hold each other in place. That proposal is a hypothesis, and it should remain revisable as evidence changes. Naming all three categories is therefore a start and not an achievement, because the categories are containers rather than explanations. The test of a formulation is whether it generates a next question or a next action that could prove it wrong. This lesson teaches that reasoning standard, using fictional cases only.",
    example:
      "A person describes months of poor sleep, a demanding work schedule with rotating shifts, and a conviction that any mistake will confirm they are failing. A list would record three boxes ticked. A formulation would propose relationships. Rotating shifts disrupt sleep, and disrupted sleep lowers tolerance for ordinary setbacks. Poor tolerance makes small errors feel like evidence of failure, which increases checking and working late, which further eats into sleep. That loop is a hypothesis with parts that can be checked: does sleep improve on days off, and does the conviction ease when it does? Which comes first on a bad day, the lost sleep or the sense of failure? The person's own account may also reveal that the schedule is genuinely unsustainable rather than that the belief is distorted. If the belief persists on well-slept weeks, the loop is incomplete and something else is involved. The formulation earns its keep by naming what would revise it.",
    depth: {
      definitions:
        "A formulation is a case-specific, revisable account of the origins and maintenance of a person's difficulties. Predisposing factors are earlier conditions that may raise vulnerability. Precipitating factors are associated with onset. Perpetuating factors maintain the current problem. Protective factors support safety, coping or recovery. Biological, psychological and social are organising domains, not fixed causes. A hypothesis is a proposed relationship that makes a prediction. A formulation differs from a diagnosis in that a diagnosis classifies a pattern using a defined system, while a formulation proposes how this particular case works. Neither replaces the other, and a formulation without evidence is only a story.",
      mechanism:
        "Why is interaction the core of the idea? Because most persisting difficulties include feedback: a consequence becomes a new input. Avoidance reduces distress now and removes the chance to learn later. Withdrawal protects from criticism and erodes the relationships that would have helped. Sleep loss reduces emotional regulation and increases worry, which further reduces sleep. Each loop has a plausible mechanism and each can be interrupted at more than one point, which is why formulations generate several options rather than one instruction. The biopsychosocial framing guards against single-level explanations: a purely biological account can miss what is happening in a person's housing, and a purely psychological account can miss untreated pain or a medication effect. The discipline required is to state which links are supported by evidence, which are plausible, and which are unknown.",
      secondExample:
        "Consider a person who misses appointments repeatedly. One formulation says low motivation, and a prediction follows: they will not attend even when transport is arranged. A different formulation says access, with work hours that conflict with clinic times and no affordable way to travel. It predicts that evening appointments or transport support would change attendance. If attendance improves once access is fixed, the second account gains support, and the first is not merely unproven but misleading. Notice that this does not exclude psychological factors; it shows that one proposed link was tested and another held. It also changes what counts as a respectful next step, since a formulation about motivation invites persuasion while a formulation about access invites service change. The same clinical fact, two different plans, and the difference came from the reasoning rather than from a new test.",
      mistake:
        "The classic error is circularity: the person withdraws because they are depressed, and we know they are depressed because they withdraw. A second error is equal weighting, assuming that all three domains contribute similarly in everyone, which turns a framework into a template. A third is using developmental or social language as an excuse for inaction, so that a real barrier is named and then treated as unchangeable. Correct the first by replacing restatement with a mechanism and a prediction. Correct the second by asking how much each factor seems to matter in this case and what evidence supports that. Correct the third by asking what could change, who could change it, and what the person would find acceptable.",
      application:
        "Practice with a fictional case: an office worker stops attending team meetings after a public criticism. Write one observed sequence, one proposed maintaining link, one alternative environmental explanation, and one strength or resource. Then add one observation that would overturn your maintaining link. Self-review: every link is distinguishable from a fact, the person's own interpretation appears somewhere, at least one prediction could fail, and the account does not blame the person for conditions they cannot control. If nothing in your formulation could be shown wrong, rewrite it as a question until something in it can.",
      summary:
        "A formulation is a testable, revisable account of how factors interact in one case, so its value lies in the questions and actions it makes possible rather than in how complete its list looks.",
    },
    readings: [
      {
        title: 'PMC, What is formulation in psychiatry?',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10106283/',
        note:
          'Read it for the history of the biopsychosocial model, of diagnostic hierarchy, and of grasping meaning as the person experiences it, and for the argument that formulation needs rethinking rather than abandoning. It is the scholarly counterpart of the framing used here.',
      },
      {
        title: 'PMC, The biopsychosocial model: not dead, but in need of revival',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9768512/',
        note:
          'A short argument piece rather than a study. Read it for the case that the model still earns its place while needing revision, and notice how the author separates using the model from merely naming its three domains.',
      },
    ],
    visual: {
      title: 'Turn a list of factors into a loop',
      description:
        'A reading order for building a formulation that can be questioned. Each step forces a relationship to be stated rather than a box to be ticked.',
      steps: [
        'Write what was observed and what was reported, with sources',
        'Place the factors under biological, psychological and social without ranking them yet',
        'Propose one link that explains how a factor maintains a difficulty',
        'State what that link predicts, and one observation that would contradict it',
        'Add an alternative explanation from a different domain',
        'Note one protective factor the person actually has access to, and say what would revise the whole map',
      ],
    },
  },
  '05': {
    explanation:
      "Objective: explain what a timeline establishes and what it cannot. A timeline places the person's difficulties against their own earlier functioning, so that persistent traits, new changes and recurring episodes can be told apart. Persistent traits are the way someone has been for as long as anyone can remember. New changes are departures from that baseline, with an onset that can be dated roughly. Recurring episodes are bounded periods of change that improve and later return. Asking what preceded a change is part of building the timeline, and it is useful because it opens specific questions: what else changed in that period, and for how long. It is not proof of anything. Sequence alone cannot establish causation, because a preceding event may be unrelated, may share a cause with the change, or may have been reported in the wrong order. The honest use of a timeline is to constrain explanations. A proposed cause cannot come after its supposed effect, so a timeline rules some stories out. It also shows which questions are missing: whether the difficulty is present in every setting, whether there were earlier episodes, whether anything else changed at the same time. This lesson teaches that reasoning, using fictional cases, and it does not turn a chronology into a diagnosis.",
    example:
      "A person reports that they have always found it hard to concentrate but can now no longer finish anything. Separate the two claims before doing anything else. The longstanding difficulty is a baseline feature and needs its own questions: what does always mean, was it the same in school and at work, is it worse in some settings, and does the person consider it a problem? The recent deterioration is a change and needs a different set: when did it start, what has it been like since, and what else was different in that period? Suppose the person mentions a move to night work, rising worry about rent, and missed deadlines afterwards. The timeline now supports investigating sleep and current stress alongside the longer history. It does not prove that night work explains everything. If the person also remembers a distinct period of weeks two years earlier with the same loss of function, that earlier episode changes the picture again. The output is a qualified chronology with named gaps, which is more useful than a confident label.",
    depth: {
      definitions:
        "Baseline is the person's usual functioning during a defined earlier period, not an ideal standard of normality. Onset is when a change first appeared; course is how it developed afterwards. An episode is a bounded period of change, and recurrence is its return after improvement. Persistent means continuous across the observation period. A precipitating event precedes a difficulty, while a maintaining factor helps it continue; a single event can play both roles. Approximate dating is legitimate when precise dates are unavailable, as long as the range and its source are recorded. A temporal association is a relationship in time, and a causal claim is a different and stronger statement.",
      mechanism:
        "Why does chronology constrain explanations at all? Because a cause must precede or accompany its effect, so a timeline can eliminate stories whose order is impossible. That is a real gain and it is limited. Two events can share a third cause, reported order can be uncertain, and the person may only have noticed the difficulty once it interfered with something. This is why the timeline should record who reported each item and how confident they are. Different sources also see different periods: a relative may recall an earlier episode the person has forgotten, while the person knows their inner state. Memory is reconstructive and drifts, and emotionally significant events are often placed with more confidence than accuracy. A well-built timeline records ranges, sources and gaps, and it treats a contradiction as a reason to ask again rather than a reason to distrust the account.",
      secondExample:
        "Contrast the previous case with an older patient on a hospital ward who became withdrawn and inconsistently attentive within a day. Yesterday they were conversing normally; today they are quiet and lose the thread of a question. The time course now points away from a slow developmental explanation and toward an acute change that needs prompt medical assessment, which is a different and more urgent question than the one the first case raised. The educational conclusion is that a rapid change with fluctuating attention warrants urgent clinical attention rather than an online explanation. The same method produced both conclusions because the comparison is always with the person's own baseline and with the tempo of the change. Nothing in this comparison licenses a diagnosis; it changes the priority and the questions that are appropriate.",
      mistake:
        "A common mistake is treating the first memorable stressor as the cause of everything that followed, which converts a date into a verdict. Another is forcing an uncertain memory into an exact date, which manufactures precision that later reasoning leans on. A third is writing a chronology that contains only symptoms, so the reader cannot see what the person could still do. Correct these by writing two versions of each statement, one temporal and one causal, and by keeping them separate: sleep became irregular after the shifts began is a temporal report, while shift work caused the whole difficulty is a claim needing support. Use ranges when dates are approximate, name the source, and list the events that would revise your explanation.",
      application:
        "Practice without using personal information. Draw three columns headed earlier functioning, changes, and current consequences, and fill them for a fictional case of your own invention. Then add two questions whose answers would change your explanation, and one event you would want to date more precisely. Self-review: your timeline compares the person with their own baseline rather than with a norm, it includes function as well as symptoms, it distinguishes reported facts from hypotheses, and it identifies at least one consequential unknown. A response that ends in a diagnostic name has missed the exercise, and no answer to this exercise establishes clinical competence.",
      summary:
        "A timeline is an evidence organizer: it narrows explanations, exposes missing information and can change urgency, while never establishing a cause or a disorder on its own.",
    },
    readings: [
      {
        title: 'PMC, The importance of functional impairment to mental health outcomes',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2814224/',
        note:
          'Read it for the argument that symptom change and functional change are related but not interchangeable, and that functioning often lags behind symptoms. It supports the claim in this lesson that a timeline should record what the person can do, not only what they feel.',
      },
      {
        title: 'OpenStax Psychology 2e, 15.2 Diagnosing and Classifying Psychological Disorders',
        url: 'https://openstax.org/books/psychology-2e/pages/15-2-diagnosing-and-classifying-psychological-disorders',
        note:
          'The section explains how classifications use criteria sets that include duration and course, and why such systems need periodic revision. Read it for the vocabulary of onset and course that this lesson applies to a single fictional timeline.',
      },
    ],
    visual: {
      title: 'Build a timeline that can change your mind',
      description:
        'A reading order for converting a symptom story into a chronology, with the comparison against baseline and the missing dates named explicitly.',
      steps: [
        'State the baseline period and what the person could do then',
        'Mark the onset of each change, with a range rather than false precision',
        'Describe the course since onset: stable, fluctuating, improving, or recurring',
        'Note what else changed in the same period, without assuming order proves cause',
        'Ask who else observed that period and record what they remember',
        'Name one event that, if it had happened earlier, would rewrite your explanation',
      ],
    },
  },
  '06': {
    explanation:
      "Objective: describe what the mental status examination records and what one examination cannot establish. The mental status examination is a structured description of a person's current functioning across domains such as appearance, behaviour, speech, mood, affect, thought process, thought content, perception, cognition, insight and judgment. It is an observation made during an encounter, written in shared vocabulary so that another clinician can understand what was seen. Because it is cross-sectional, it describes a single point in time, and that is its main limit. A calm interview today does not erase a report of severe distress last week, and a composed presentation does not prove that nothing has changed. The examination is also shaped by its conditions: a noisy room, a language the person is still learning, an unfamiliar setting, pain, or an examiner whose expectations about eye contact differ from the person's habits can all change what is recorded. Good practice writes observable findings first, marks the person's own report separately, and keeps interpretation for the formulation. This lesson is about that record discipline. It is an educational description of clinical practice, not a procedure for the reader to perform.",
    example:
      "Compare two notes of the same fictional interview. The first says: psychotic and hostile. The second says: speech was rapid and hard to interrupt; the person reported hearing two voices commenting on their actions and twice paused and looked to one side; they declined to discuss the referral and asked three times when the interview would end; they described their difficulties as caused entirely by their employer. The second note can be checked, discussed and compared with a later examination. The first compresses observation and inference into single words and leaves nothing for anyone to reassess. Notice that neither note is a diagnosis, and that both could accompany several different explanations. The disciplined record is the one that keeps apart what was seen, what was reported, and what was concluded. It also records the conditions of the encounter, because a reader who does not know the room was crowded cannot judge how much of the brevity belonged to the person.",
    depth: {
      definitions:
        "The mental status examination is a structured, cross-sectional description of a person's current state during an encounter. Mood is the emotion the person reports, and affect is the examiner's description of the expression observed. Thought process concerns the form and flow of thinking, while thought content concerns what the thinking is about. Perception covers hallucinations and illusions. Cognition covers attention, memory and orientation as tested. Insight is the person's understanding of their situation, and judgment concerns reasoning about practical decisions. These domains are conventions of record-keeping for communication. They are not natural divisions of the mind, and they are not diagnostic categories in themselves.",
      mechanism:
        "Structure improves communication and reduces the chance that an important area is silently omitted. It also creates a specific hazard, because a categorical descriptor such as flat affect compresses a judgment into a word that later readers may treat as an observation. Reliability between examiners depends on shared definitions and on the conditions of the encounter, which is why the conditions belong in the record. The same person can be described very differently in a busy emergency department, in a second language, or by an examiner with different expectations about eye contact and turn-taking. Interpretation should therefore sit in the formulation, where it can be argued with, and the examination should be written so that a second clinician could produce a similar description from your note. Reusable description is the point of the whole exercise.",
      secondExample:
        "Contrast the first interview with a second one held in a quiet room with an interpreter present and written questions offered. The person speaks at greater length, describes the voices as occurring only while falling asleep, and reports that they are currently working and managing. The two examinations differ in conclusion as well as tone. This does not show that the louder account of distress was false, and it does not show that the calmer account is the reliable one. It shows that a cross-sectional record is inseparable from its setting, and that a change in conditions can change what is observed without changing the person. A well-written examination includes enough context for a reader to judge how much of what was described belongs to the person and how much belongs to the room.",
      mistake:
        "One common error is treating mental status descriptors as diagnostic conclusions, so that agitated or flat affect becomes a proxy for a category. Another is using mood and affect interchangeably, which makes the note ambiguous about who said what. A third is using jargon as efficient shorthand, so that poorly engaged conceals the observable fact that the person answered briefly while checking messages about childcare. Correct these by writing what was observable first, adding a separate clause for what the person reported about their own state, and reserving interpretation for the formulation. If a second clinician could not arrive at a similar description from your note, the note is not yet a record of the examination.",
      application:
        "Practice without recording any real encounter. Rewrite this fictional note, which contains no observation at all: the patient was a poor historian, thought-disordered and insightless. Separate it into an observable description, the person's own report, and whatever inference remains. A model response notes that dates were uncertain and inconsistent, that speech moved repeatedly between unrelated topics, and that the person described their difficulties as caused entirely by their employer, and it then labels the remaining inference as a hypothesis. Self-review: every sentence traces either to something observed or to something reported, no sentence presents an inference as a finding, and the conditions of the encounter appear somewhere.",
      summary:
        "A mental status examination is a structured snapshot of the current encounter, informative when its conditions are recorded and limited because a moment cannot display a history.",
    },
    readings: [
      {
        title: 'PMC, Mental State Examination and Its Procedures: narrative review of descriptive psychopathology',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6413621/',
        note:
          'A narrative review of how the mental state examination is organised and taught within a descriptive psychopathology tradition. Read the sections on method and on mental functions for how the domains are defined and why the order of examination matters.',
      },
      {
        title: 'PMC, From observation to evidence: harnessing the mental status examination as a real-world data source',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13442830/',
        note:
          'Read it for a practical consequence of the point this lesson makes: because the examination is written description, its quality and its wording determine what can later be concluded from it. A useful reminder that a note is evidence for other readers.',
      },
    ],
    visual: {
      title: 'Write a mental status note that can be reused',
      description:
        'A reading order for turning an interview into a description, keeping observation, report and inference in separate places and recording the conditions of the encounter.',
      steps: [
        'Record the setting, the language and anything that constrained the interview',
        'Write the observable findings first: appearance, behaviour, speech, expression',
        'Add what the person said about their mood, marked as reported',
        'Describe thought form and content with examples rather than adjectives alone',
        'Note cognition and insight only as far as they were actually tested',
        'Move every interpretation into the formulation and check a second reader could follow the note',
      ],
    },
  },
  '07': {
    explanation:
      "Objective: distinguish screening from diagnosis, and explain why a score is an entry point rather than a conclusion. A screening tool is a short, standardised set of questions given to identify people who may benefit from further assessment. Its purpose is to be quick and to catch people who would otherwise be missed. Diagnosis is a different activity: it weighs history, course, function, physical health, context and alternative explanations, and decides whether a defined criteria set is met. Screening results can be wrong in both directions. A false positive occurs when a person with a high score does not have the condition being looked for, and false positives are expected whenever a tool is used across a wide population, because many difficulties produce similar scores. A false negative occurs when someone with the condition scores low, which can happen through reluctance to disclose, through atypical presentation or through unmeasured features. For those reasons a threshold is not a self-sufficient diagnosis, and no score is a treatment decision. A positive screen appropriately prompts further assessment: symptoms, safety, alternatives and context. That sequence protects people from both overreliance and dismissal.",
    example:
      "A person completes a depression questionnaire at a clinic before a routine appointment. The score is above the published threshold. What follows appropriately is a conversation with a qualified clinician: what the person has noticed, how long it has lasted, how it affects work and sleep, whether there is any thought of self-harm, and what else is happening in their life. It is also worth asking how the questions were understood, since a person reading them in a second language or through pain may answer differently. Consider the alternative handling. The first approach treats the score as a diagnosis and moves directly to a treatment discussion, skipping the questions that would have changed the conclusion. The second dismisses the score as meaningless because it is not a diagnosis. Both are wrong. What the score did was select this person for a fuller look; what the fuller look does is decide what, if anything, is warranted. In a real setting, an immediate safety concern overrides the sequence entirely, and the person should be directed to urgent professional help.",
    depth: {
      definitions:
        "Screening is the use of a brief standardised measure to identify people who may warrant further assessment. Diagnosis is the process of deciding whether a defined criteria set is met, using history, examination and context. Sensitivity is the proportion of people with the condition whom the tool correctly flags, and specificity is the proportion without it whom the tool correctly clears. Positive predictive value is the proportion of positive results that correspond to the condition in a given setting, and it depends on how common the condition is there. A threshold is the cut-off chosen for a stated purpose. A false positive flags someone who does not have the condition, and a false negative misses someone who does.",
      mechanism:
        "Why do thresholds fail as diagnoses? Because a threshold groups people by score rather than by cause, and because scores were validated for specific purposes and populations. When a condition is uncommon in the tested group, people without it can produce many positive results even if the tool performs well, so a positive result carries less information than intuition suggests. When a tool is used in a population unlike the validation sample, both sensitivity and specificity may shift. Choosing a threshold also involves a trade-off: lowering it catches more cases and produces more false alarms, and raising it does the reverse. Screening programmes therefore combine a tool with a pathway for assessment. Without the pathway, a screen produces labels and anxiety instead of care, which is why the tool is only ever the first step.",
      secondExample:
        "Imagine two people with the same positive score. The first has been sleeping four hours a night for three weeks while caring for a sick relative, and describes exhaustion and no appetite. The second describes months of hopelessness with early waking and no interest in anything, and mentions that they stopped answering friends. The same number conceals different patterns, different durations and different urgency. A screening pathway does not need to decide which person has a condition at the point of the score; it needs to get both into an assessment that will ask. It should also ask about safety in either case, since a positive screen on a mood questionnaire is not a safety assessment. This comparison is the practical reason the lesson insists that the score selects and the assessment decides.",
      mistake:
        "The most common mistake is arguing from a low score that there is no concern, which ignores false negatives and unmeasured experiences. A related mistake is treating a score as more credible than the person's detailed account because it is numerical. A third is comparing thresholds across tools as though a point meant the same thing on each. Correct the first by asking what the measure does not cover, such as functioning, safety or recent change. Correct the second by treating the score as a summary of answers given under particular conditions. Correct the third by asking which instrument, which version, which population and which decision the threshold was chosen for.",
      application:
        "Practice with this invented clinic sentence: the score was positive, so the person has depression. Rewrite it as a defensible statement and say what is missing. A model answer says the screen was positive on this instrument under these conditions, so further assessment is indicated, and that duration, function, safety, alternative explanations and the person's own goals still need to be established. Self-review: you named the instrument role without turning it into a diagnosis, you included at least one non-score outcome, and you stated a follow-up action rather than a verdict. If your statement would change if the same person scored one point higher, it is still treating the number as the decision.",
      summary:
        "Screening selects people for assessment and diagnosis decides what the evidence supports, so a threshold is a doorway and never a conclusion.",
    },
    readings: [
      {
        title: 'PMC, Accuracy of the Patient Health Questionnaire-9 for screening to detect major depression',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8491108/',
        note:
          'An individual participant data meta-analysis of a widely used depression screening tool, reporting accuracy overall and by subgroup. Read the results and limitations for how accuracy varies with setting and threshold, which is exactly what the lesson asks you not to collapse into a verdict.',
      },
      {
        title: 'PMC, Recommendation on screening adults for depression using a screening tool',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12534120/',
        note:
          'A guideline recommendation about instrument-based screening, with the evidence review behind it. Read the rationale to see a group of reviewers reasoning explicitly about what a positive screen can and cannot justify in a general population.',
      },
    ],
    visual: {
      title: 'Follow a screen through to the right next step',
      description:
        'A reading order for handling a screening result without converting a score into a diagnosis, including the safety question that sits outside the score.',
      steps: [
        'Name the instrument, the version and the population it was validated in',
        'Record the score and the conditions under which the questions were answered',
        'Ask what the instrument does not measure, including function and safety',
        'Ask about duration, course and alternative explanations',
        'State the next step as further assessment rather than a diagnosis',
        'Note which answers would change the next step, and escalate any immediate safety concern',
      ],
    },
  },
  '08': {
    explanation:
      "Objective: distinguish mood from affect and explain what an apparent mismatch means. Mood refers broadly to a sustained subjective emotional state as the person describes it. Affect concerns expressed emotion as an observer notices it during an encounter: its range, its variability, and whether it seems to fit what is being discussed. The two come from different sources, which is why they can differ without either being false. Someone may report a low mood sustained over weeks while smiling during the interview, and the smile may be serving social regulation, politeness, or a wish not to burden a stranger. Assessment asks about context rather than treating the mismatch as evidence that the report is untrue. It also works in the other direction: a person may appear tearful while describing a difficulty they do not consider distressing, and that observation is worth asking about rather than interpreting alone. Emotion is expressed differently across cultures, families, settings and professions, and the same face can mean different things to different observers. The clinical skill is to record what was reported and what was observed, ask about the difference, and avoid both dismissal and overinterpretation. This lesson is about that inquiry.",
    example:
      "A person describes weeks of low mood and no interest in anything, and smiles nervously several times during the interview, making small jokes about their own situation. An unhelpful response says the smile shows the account is exaggerated. A better response asks what the smiling is for. It may be politeness, discomfort with silence, a way to manage rising tears, a habit learned in a family where distress was not discussed, or genuine warmth toward the interviewer. Asking does not require accusation; it can be framed as noticing: you smiled then, and I am wondering what that was like for you. The answer may be more informative than either the smile alone or the report alone. Note also what the professional should not do: they should not conclude from a smiling presentation that a safety question is unnecessary. Expression and internal state do not map one to one, which is exactly why inquiry, and not inference from appearance, is the appropriate response.",
    depth: {
      definitions:
        "Mood is the person's reported emotional state over a period, described in their own words and marked as reported. Affect is the observed expression of emotion during an encounter, often described in terms of range, reactivity, congruence and stability. Congruence concerns whether the observed expression appears to fit the content being discussed. A sustained state lasts over a period, whereas an expression is momentary. Social regulation means managing an interaction or another person's response, which can shape expression independently of inner state. Cultural display norms influence how emotion is shown, tolerated and interpreted. Recording both, with their sources, is what allows a later reader to see the difference rather than only its interpretation.",
      mechanism:
        "Why do reports and expressions diverge? Expression serves more than one function at once. It communicates feeling, and it regulates a social situation, and those aims can pull in different directions. Fatigue, medication, neurological conditions and pain can flatten expression while mood is unchanged, and habitual ways of masking distress can preserve a composed surface through severe suffering. Observers are also not neutral instruments: expectations, cultural familiarity and the examiner's own discomfort shape what is seen and how it is described. This is why affect terms need shared definitions to be reliable across examiners, and why an unusual expression is a prompt for inquiry rather than a conclusion. The practical consequence is that the record should preserve both sources instead of letting one override the other, and the formulation should say which interpretation is being considered and on what evidence.",
      secondExample:
        "Consider the reverse case. A person is visibly tearful while describing a change at work, and when asked says that they are not distressed at all, that they cry easily at films and that the real problem is difficulty concentrating. Taken alone, the tears suggest high distress; taken alone, the report suggests something else. Asking about both produces a third account: a longstanding tendency to cry when moved, plus a concentration change that the person finds more troubling. Neither the tears nor the report is discarded. A second variation: a person with immobile facial expression after a medication change may be described as having blunted affect, and the description would say something about the medicine rather than about their feelings. Both examples show why a mismatch, or an unusual expression, is a question to be asked rather than a finding to be trusted.",
      mistake:
        "The frequent error is to treat an observed expression as a test of the report, so that a smiling person is judged not to be suffering. A second error is the opposite, ignoring expression entirely and missing information the person cannot describe. A third is using affect words loosely, so that flat, blunted and restricted are used interchangeably and the note becomes uninformative. Correct these by asking about the meaning of the expression, by describing the observed behaviour before naming it, and by defining terms consistently so another clinician would understand what you meant. Never use a mismatch as grounds to stop asking about safety, and never use a single expression to characterise a whole person.",
      application:
        "Practice without any real encounter. Take this fictional note: affect incongruent, likely exaggerating. Rewrite it as three sentences: what was observed, what was reported, and the question you would ask next. Then add one alternative explanation for the observed expression that does not involve dishonesty. Self-review: the observed behaviour is described without adjectives of character, the person's report appears in their own terms, and your question is one that could be answered rather than a challenge. If your note would make a colleague distrust the person, rewrite it until it would make them curious instead.",
      summary:
        "Mood is reported and affect is observed, so a mismatch between them is information for inquiry rather than proof that one source is unreliable.",
    },
    readings: [
      {
        title: 'PMC, The conceptualization of terms: Mood and affect in academic trainees of mental health',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2802377/',
        note:
          'A study of how trainees understand and use these two terms, and useful evidence that the distinction is not automatically shared even among professionals. Read it for why definitions need to be stated rather than assumed in a record.',
      },
      {
        title: 'OpenStax Psychology 2e, 15.7 Mood Disorders',
        url: 'https://openstax.org/books/psychology-2e/pages/15-7-mood-disorders',
        note:
          'Read the descriptions of mood episodes for how sustained emotional states are described in a classification system, and notice the difference between that general vocabulary and an observer account of expression during one interview.',
      },
    ],
    visual: {
      title: 'Keep report and expression in separate columns',
      description:
        'A reading order for a moment where the reported mood and the visible expression seem to disagree, written so that the disagreement becomes a question.',
      steps: [
        'Write what the person reported about their mood, marked as reported',
        'Describe the observed expression behaviourally, without character words',
        'Ask what the expression was for, and record the answer',
        'Offer one alternative explanation that does not imply dishonesty',
        'Check whether the setting, culture or language could account for the difference',
        'Ask the safety question regardless, and keep both sources visible in the record',
      ],
    },
  },
  '09': {
    explanation:
      "Objective: explain why anxiety is not defined by the presence of worry, and what assessment asks instead. Anxiety involves anticipation of threat. In that broad sense it is ordinary and often useful: it prepares a person for a hazard, sharpens attention and prompts preparation. Assessment therefore does not ask whether anxiety occurs but what it does. Useful questions include what the person anticipates, how often the anticipation occurs without a current trigger, how much distress it carries, what the person does to manage it, and what those actions cost. Avoidance is a central feature to explore, because it can be adaptive, as when someone avoids a genuinely unsafe route, or impairing, as when repeated checking prevents leaving the house. Bodily effects matter too, since palpitations, nausea, muscle tension and disturbed sleep can be both consequence and contributor. Functional impact is the practical test: what has the person stopped doing, and what does the pattern cost them in work, study, relationships or rest? Frequency, function and consequence matter more than the name of the behaviour. All worry is not pathology, and all checking is not a symptom. The assessment task is to characterise the pattern carefully and consider alternatives, not to label a normal response as a disorder.",
    example:
      "Two people check things before travelling. The first checks that they have their ticket and passport once, notices mild nervousness, and leaves. The second checks the itinerary many times, then checks the door, then returns to check again, and recently missed a trip because leaving felt impossible. The behaviour shares a name, and the two patterns are not clinically similar. What distinguishes them? The second pattern is difficult to stop even when the person wants to, it occupies substantial time, it has narrowed what they can do, and the checking has become part of the problem rather than a preparation for it. An assessment would ask about onset, whether other areas of life are affected, whether there is a specific feared outcome the person can name, whether there are physical symptoms, and what the person has already tried. It would also consider alternatives: an untreated medical condition, a medication effect, a realistic threat in the person's circumstances, or a habit rather than a disorder. Nothing here supplies a diagnosis, and the difference in pattern is what guides the next step.",
    depth: {
      definitions:
        "Anxiety is a state of anticipating threat, involving subjective apprehension, bodily arousal and behavioural preparation. Fear is usually described as a response to a present or immediate threat, though the terms overlap in ordinary use. Avoidance is action taken to prevent an anticipated outcome. Safety behaviour is an action intended to reduce anticipated harm, which may help in the short term and maintain the problem if it prevents learning. Functional impact describes reduced activity or role performance. A trigger is a cue associated with threat. A pattern is a recurring relationship among these elements, which is what assessment tries to characterise instead of a single instance. Distress and impairment are separate thresholds, and either can justify help.",
      mechanism:
        "Why does avoidance matter clinically? Because it works immediately and costs later. Avoiding a feared situation reliably reduces distress in the short term, which reinforces the avoidance, while removing the opportunity to observe what would actually have happened. Safety behaviours can work the same way, reducing anxiety enough to allow an activity while preventing the person from learning that the activity was bearable on its own. This is a proposed mechanism rather than a law, and assessment should ask what the person has observed. Sometimes the threat is real: a genuinely unsafe route, a hostile workplace, an untreated illness. In those cases the behaviour is proportionate and the assessment should address the hazard, not the person's thinking. That distinction is why frequency and consequence, rather than the behaviour itself, carry the clinical weight.",
      secondExample:
        "Consider a student who reports constant worry about examinations and a colleague who reports constant worry about being criticised in meetings. Both describe frequent apprehension and both lose sleep. What differs may be what the worry is doing: the student studies more, sleeps less and passes; the colleague rereads emails for an hour and avoids contributing, which protects them from criticism and slowly removes them from the work they value. Or the opposite arrangement, where the student is paralysed and the colleague is simply conscientious. The lesson is that the same description can sit inside very different patterns, and that the pattern, not the word worry, decides what needs attention. Add a third case in which worry has a clear realistic basis, such as a genuine risk of losing housing, and the assessment task becomes practical support rather than symptom management.",
      mistake:
        "The common error is treating all anxiety as pathology, so that ordinary preparatory nervousness is described as a disorder and the person is offered a label instead of a conversation. The opposite error is dismissing persistent, impairing anxiety as a personality trait or as something everyone experiences. A third error is assuming that reassurance resolves the pattern, which it sometimes does temporarily and rarely does when checking or avoidance is maintaining it. Correct these by asking about duration, frequency, difficulty disengaging, functional cost and what the person has already tried. Ask also whether the feared outcome is realistic in the person's circumstances, and record the answer, because a proportionate response to real danger is not the same problem as an overestimated one.",
      application:
        "Practice without using personal information. Choose a fictional example of a repeated safety behaviour, and write four questions that would distinguish a proportionate precaution from an impairing pattern: onset and course, difficulty stopping, functional cost, and what the person expects to happen if they stop. Then write one alternative explanation that does not involve anxiety at all. Self-review: your questions target pattern and consequence rather than the behaviour name, at least one question invites the person's own understanding, and your alternative explanation is plausible rather than decorative. If your questions could only confirm an anxiety explanation, add one that could weaken it.",
      summary:
        "Anxiety becomes a clinical question through its pattern, its difficulty to disengage from and its cost to functioning, not through the presence of worry at all.",
    },
    readings: [
      {
        title: 'OpenStax Psychology 2e, 15.4 Anxiety Disorders',
        url: 'https://openstax.org/books/psychology-2e/pages/15-4-anxiety-disorders',
        note:
          'Read the descriptions of anxiety and related patterns for how the classification systems require persistence and impairment rather than the presence of worry. It gives the general vocabulary this lesson complicates with the question of function.',
      },
      {
        title: 'OpenStax Psychology 2e, 15.5 Obsessive-Compulsive and Related Disorders',
        url: 'https://openstax.org/books/psychology-2e/pages/15-5-obsessive-compulsive-and-related-disorders',
        note:
          'The section describes checking and related behaviour in a way that makes the lesson example concrete. Read it for the distinction between an intrusive thought or habitual action and a pattern that consumes time and narrows what a person can do.',
      },
    ],
    visual: {
      title: 'Characterise an anxiety pattern instead of naming it',
      description:
        'A reading order for a report of worry or checking, moving from the behaviour itself to the pattern, its function and its cost.',
      steps: [
        'Name the anticipated outcome the person can describe',
        'Ask how often the anticipation occurs without a current trigger',
        'Ask what the person does to manage it, including small safety behaviours',
        'Ask what stopping would mean, and how difficult stopping feels',
        'Record the functional cost: what has been given up or narrowed',
        'Check for realistic threat and for other explanations before calling it a pattern',
      ],
    },
  },
  '10': {
    explanation:
      "Objective: explain why sleep and mental health are described as influencing each other, and why an association does not settle direction. Sleep affects attention, emotional regulation, pain tolerance and energy, so poor sleep can change how a person thinks and feels during the day. Distress, in turn, affects sleep: worry delays sleep onset, low mood brings early waking, and heightened arousal fragments the night. Physical conditions, medication, shift work, caring responsibilities, noise and money worries can affect both at once. The result is a set of relationships that plausibly run in both directions and can share causes, which means an observed association between poor sleep and anxiety does not establish which came first or whether a third factor drives both. That does not make the association irrelevant. It makes it a prompt for better questions: what is the time course, what changed first, what else changed at the same time, and what would the person like help with? Sleep is also modifiable in practical ways, which is why it is worth asking about even when the causal direction is unclear. This lesson teaches that reasoning and does not prescribe any treatment for sleep or for distress.",
    example:
      "A study reports that poor sleep is associated with anxiety symptoms. A headline says poor sleep causes anxiety. What the study supports depends on its design. If it measured sleep and anxiety at the same time, it can describe a relationship and cannot order the two. If it followed people over time and found that poor sleep predicted later anxiety more strongly than the reverse, that is better evidence for one direction, though still compatible with a shared cause such as pain, shift work or financial strain. If it randomised people to a sleep intervention and measured anxiety afterwards, the inference is stronger again, provided the intervention worked and the comparison was fair. The lesson for a reader is to ask which of these designs produced the claim before accepting the direction. The lesson for a clinician is to ask the person about sequence: which came first, what has changed recently, and what happens on nights when sleep is better.",
    depth: {
      definitions:
        "Insomnia describes difficulty initiating or maintaining sleep, or early waking, with daytime consequences. Sleep quality and sleep duration are separate measurements. A bidirectional relationship means each factor can influence the other over time. A confounder is a third factor associated with both, such as pain or shift work. Temporal precedence means one factor reliably occurs before the other. A longitudinal study follows people over time, and a cross-sectional study measures at one point. An association is a statistical relationship, while causation requires evidence about mechanism, order and the exclusion of alternatives. None of these terms licenses a diagnosis or a treatment choice by a reader.",
      mechanism:
        "Several plausible mechanisms connect sleep and distress, and they can operate at once. Sleep loss raises emotional reactivity and reduces the ability to reappraise a situation, which can make ordinary difficulties feel worse. Anticipation and worry at night prolong sleep onset, and a short night increases the next day's apprehension, which is a feedback loop rather than a single arrow. Bodily contributors such as pain, breathing difficulty or an overactive thyroid can disturb sleep and also affect mood and energy, which produces a shared cause rather than a direct effect. Substances including caffeine, alcohol and some medicines alter sleep architecture. Because these paths overlap, a correlation is compatible with several arrangements, and the practical response is to gather the timeline and the modifying factors rather than to announce a direction.",
      secondExample:
        "Compare two people with the same complaint. The first has had disrupted sleep for two months after starting shift work, and describes irritability and poor concentration that ease on days off. The second has had early waking for months with low mood, and describes the waking as one of several changes. In the first, the sleep disruption is the recent change and the daytime difficulties follow it, which makes sleep a sensible focus for the conversation. In the second, the waking sits inside a broader pattern that needs assessment, and treating it only as a sleep problem would miss the point. Now imagine a third person whose sleep worsened after a bereavement and improved over months without any specific help. Three similar complaints, three different stories, and the difference came from the timeline rather than from the sleep measure.",
      mistake:
        "The frequent mistake is to convert an association into a causal direction, so that poor sleep is said to cause an anxiety disorder or that anxiety is said to be the only cause of poor sleep. A second mistake is to treat uncertain causality as a reason to ignore sleep entirely, which discards a modifiable factor that the person may care about. A third is to assume that a sleep app or a single night of data describes a pattern. Correct these by asking about design when reading a study, by separating what is known from what is likely, and by using enough nights of information to see a pattern. Where sleep difficulties are severe or accompanied by other worrying changes, the appropriate step is qualified assessment rather than self-experimentation.",
      application:
        "Practice without describing your own sleep. Take the invented claim: people who sleep badly are more anxious, so fixing sleep will fix anxiety. Write a short response naming one alternative arrangement, one design that would test direction, and one practical question you would ask the person first. Self-review: your alternative is a real mechanism rather than a vague possibility, your proposed design could actually distinguish the arrangements, and your question is about the person's circumstances rather than about their diagnosis. If your response asserts a direction, delete the assertion and keep the questions.",
      summary:
        "Sleep and distress influence each other and can share causes, so the useful output of an association is a timeline and a set of questions rather than a claim about direction.",
    },
    readings: [
      {
        title: 'PMC, A Systematic Review Assessing Bidirectionality between Sleep Disturbances, Anxiety, and Depression',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3669059/',
        note:
          'A review that assesses evidence in both directions between sleep disturbance and anxiety or depression. Read the methods and the conclusions for how the authors handle studies of differing design, which is the reasoning this lesson asks you to practise on a single claim.',
      },
      {
        title: 'OpenStax Psychology 2e, 15.4 Anxiety Disorders',
        url: 'https://openstax.org/books/psychology-2e/pages/15-4-anxiety-disorders',
        note:
          'Read the sections on bodily and physiological aspects of anxiety for how sleep, arousal and physical symptoms appear together. It gives the descriptive vocabulary behind the claim that the two influence each other.',
      },
    ],
    visual: {
      title: 'Test a direction of influence',
      description:
        'A reading order for an association between sleep and distress, checking what the design supports before accepting a causal claim.',
      steps: [
        'State the association exactly as reported, with its population and measurement',
        'Ask whether the data were collected at one point or over time',
        'Identify a third factor that could affect both, such as pain, shifts or money',
        'Ask the person which change came first and what else changed then',
        'Name the design that would best test direction, and what it could not rule out',
        'Decide what practical question follows, without asserting a cause',
      ],
    },
  },
  '11': {
    explanation:
      "Objective: explain what a differential is and why stopping at the first plausible label is a reasoning error. A differential is a working list of plausible explanations, each with the evidence for and against it. In mental health, that list has to be broader than psychiatric categories. Relevant possibilities include a physical illness that affects thinking, mood, energy or perception; the effects of prescribed medication; substance use including alcohol, stimulants and withdrawal states; sleep loss and shift work; pain; hormonal and metabolic changes; and contextual factors such as grief, housing insecurity, danger at home or a recent loss. None of these excludes a psychiatric explanation, and a psychiatric history does not exclude any of them. Premature closure is the error of accepting the first explanation that seems to fit and stopping the search. Its cost is a missed alternative, which can matter a great deal when the missed alternative is treatable or urgent. A familiar label that ends inquiry has stopped doing clinical work. The skill is to keep two or three explanations alive, say what would discriminate between them, and know when the tempo of change requires urgent assessment.",
    example:
      "A person with a known history of depression becomes suddenly more withdrawn and confused over two days. The available label fits: depression can include withdrawal. Closing the case there would be the error. A differential keeps at least three possibilities open. Depression has worsened, which would usually show a gradual course. A physical illness is present and is affecting attention and awareness, which would fit a sudden onset and a fluctuating course and would be urgent. A medication change or an interaction is responsible, which would show a clear temporal link to the change. Substance use, pain and poor sleep belong on the list too. Note what the reasoning does: it does not decide, and it does not dilute the psychiatric explanation. It changes the priority from a routine follow-up to urgent clinical attention, and it names the questions that would discriminate. In a real situation with a sudden severe change, the correct action is to seek urgent professional assessment.",
    depth: {
      definitions:
        "A differential diagnosis is a working list of plausible explanations, ranked by likelihood and by the consequences of missing them. Premature closure is accepting an explanation before alternatives have been considered. A medical mimic is a physical condition presenting with psychiatric features. Diagnostic overshadowing is attributing a new symptom to an existing condition and therefore failing to assess it. A base rate is how common a condition is in a given setting. A discriminating question is one whose answer differs depending on which explanation is true. Urgency concerns how quickly assessment is needed, and it is set by tempo and potential consequence rather than by the familiarity of the label.",
      mechanism:
        "Why does the first plausible label win so often? Because it is available, and because once a story makes sense, subsequent information tends to be read in its light. An existing diagnosis makes this worse, since it supplies a ready explanation for every new symptom. That is why the reasoning discipline has to be procedural: write the list before choosing, ask each explanation what it predicts, and look for the question whose answers diverge. Tempo does distinct work. Conditions that develop over hours or days raise possibilities that develop slowly over months rarely do, and some of those are urgent. None of this requires a reader to diagnose. It requires recognising when the usual explanation is being assumed rather than demonstrated, and knowing that a sudden change with fluctuating attention belongs with a clinician urgently.",
      secondExample:
        "Consider a person whose longstanding anxiety has recently worsened, and who is found to have been started on a new medicine six weeks earlier. The anxiety label is not wrong, and it is incomplete. A differential would ask whether the timing fits the medicine, whether there is any other new physical symptom, whether substance use changed, and whether the pattern differs from previous episodes. Now consider a second person whose presentation is identical and whose life has changed instead: a new caring role, lost sleep, and a housing dispute. Same description, different list. The comparison is not about deciding which is right from an armchair. It shows that the label alone does not specify what to ask, and that the questions, not the category, are where the clinical value sits.",
      mistake:
        "The main error is closure: a familiar diagnosis is offered and inquiry stops. A second error is treating the differential as exhaustive box-ticking, which produces long lists and no reasoning about which items matter. A third is the opposite overcorrection, in which every possibility is pursued with equal weight so that the person is subjected to endless questions and the urgent option is lost in the list. Correct these by ranking the list by likelihood and by the cost of missing each item, by writing the discriminating question next to each entry, and by escalating when the tempo suggests urgency. Reassurance that arrives before the alternatives have been considered is not reassurance; it is a guess with good manners.",
      application:
        "Practice with a fictional case: an adult with a known anxiety diagnosis is suddenly less responsive and more confused than usual. Write a differential of at least four entries, and for each one write the single question or observation that would most discriminate it. Then state which entry you would act on first and why. Self-review: your list includes physical, medication and substance possibilities alongside the psychiatric one, at least one entry changes the urgency, and none of your entries asserts a diagnosis. If your reasoning would look the same whatever the person said next, the differential is decorative rather than functional.",
      summary:
        "A differential keeps several explanations alive with the questions that discriminate them, because premature closure risks missing the alternative that matters most.",
    },
    readings: [
      {
        title: 'PMC, Medical mimics: Differential diagnostic considerations for psychiatric symptoms',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6007536/',
        note:
          'Read it for how underlying medical conditions can present with predominantly psychiatric symptoms, including in people who already have a psychiatric diagnosis. It is the evidence base for keeping physical possibilities on the list in this lesson.',
      },
      {
        title: 'PMC, Diagnostic overshadowing: An evolutionary concept analysis',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9796883/',
        note:
          'A concept analysis of attributing physical symptoms to an existing mental health condition, with the consequences for care spelled out. Read the definition and the discussion for why a familiar label can make a new finding easier to ignore than to assess.',
      },
    ],
    visual: {
      title: 'Keep a differential alive and ranked',
      description:
        'A reading order for a presentation that one familiar label seems to explain, written so that missing an urgent alternative is less likely.',
      steps: [
        'Write what was observed and reported, including the tempo of change',
        'List at least four explanations including physical, medication and substance ones',
        'Write for each entry the question whose answer differs if it is true',
        'Rank by likelihood and by the consequence of missing it',
        'State which entry changes urgency and what action it implies',
        'Re-read the account for anything the leading label does not explain',
      ],
    },
  },
  '12': {
    explanation:
      "Objective: explain what developmental assessment examines and what a diagnostic label does not tell you about a person. Developmental assessment looks at patterns across time and across settings. It asks how the person has functioned at home, at school, at work and in unfamiliar environments, what has changed and what has stayed constant, and which differences have caused difficulty for this person rather than only standing out to an observer. It also asks what support has been tried and what happened. Nothing in that process licenses a stereotype. Neurodevelopmental differences do not determine intelligence, personality, employability or an identical set of support needs, and the same named condition can describe people with very different sensory profiles, communication preferences, strengths and difficulties. Support should therefore follow the person's actual needs and stated preferences rather than a generic template attached to a label. Assessment also has to consider what the environment contributes: a work environment with fluorescent lighting and open-plan noise creates disablement for some people and not others. This lesson uses fictional examples and teaches reasoning about support, not a diagnostic method.",
    example:
      "Two autistic adults describe different experiences. The first finds group conversation exhausting, prefers written instructions, and values long periods of focused solitary work. The second seeks company, finds unstructured social events difficult to navigate, and benefits from a predictable schedule with advance notice of changes. Both are autistic, and the supports that would help them are not the same. A template approach that offers one package to everyone labelled autistic would probably suit neither. The individual version asks what the person wants to do and what is currently blocking it, whether that is noise, unclear expectations, unexpected change, sensory pain or a social demand that could be met differently. It also asks who decides, because support imposed on someone is not support. The example shows why an assessment that stops at the category cannot answer the question the person actually has, which is usually about a specific activity, setting or relationship rather than about their identity.",
    depth: {
      definitions:
        "Developmental assessment describes patterns of functioning across time and settings, using history, observation and information from people who know the person well. A neurodevelopmental difference refers to variation in development affecting areas such as social communication, sensory processing, attention or movement. Heterogeneity means that people with the same label differ substantially in features, strengths and needs. A support need describes what is required for a person to do something they want to do. Accommodation means a change to the environment or expectations. A stereotype is an assumption about an individual derived from a category. Baseline describes the person's usual functioning, which is the proper comparison for judging change.",
      mechanism:
        "Why does heterogeneity matter so much in practice? Because a category groups people by a set of shared features, and those features do not determine the rest of a life. Sensory processing, language, intelligence, co-occurring conditions and available support all vary independently to a large degree, so predicting a person's needs from a label is unreliable. Overlapping presentations make it worse: the same difficulty with social interaction may arise from social anxiety, from language difference, from hearing difficulty, from cultural unfamiliarity or from an autism spectrum difference, and the helpful response differs. That is why assessment compares across settings and takes history seriously. It is also why the environment belongs in the analysis: a change to lighting, scheduling or written communication can remove a barrier without requiring the person to change at all.",
      secondExample:
        "Consider a student who is described as not paying attention in class. One account says inattention, implying a problem within the student. A developmental account asks whether the difficulty is present in every class or only in the noisy one after lunch, whether it began recently, whether hearing or sleep or pain is involved, and whether the material is too easy or too hard. Perhaps the same student concentrates for hours on a topic of interest at home. That difference across settings and tasks is exactly what developmental assessment is designed to detect, and it changes the recommended next step from an intervention on the student to a change in the classroom. The comparison is not an argument that difficulties are never internal. It shows that the setting has to be examined before a within-person explanation is assumed.",
      mistake:
        "The common errors run in both directions. One is to treat a category as a full description of a person, so that assumptions about competence, sociability or independence follow from a label. The other is to deny that any difficulties are real because categories are imperfect. A third error is comparing the person with a stereotype of typical development instead of with their own history across settings. Correct these by asking what the person can do, in which conditions, and what they want; by recording observations from more than one setting; and by treating the label as a summary that has to be filled in with individual information. Ask about preferences directly rather than inferring them from the category.",
      application:
        "Practice without using personal information. Write two support plans for a fictional autistic adult who wants to return to study: one derived from a generic template, and one derived from three specific questions you would ask the person. Then state which parts of the template you would keep and why. Self-review: the individual plan names functional needs rather than traits, it includes a preference the person would state rather than a guess, and it does not assume a level of independence or a communication style. If your template plan contains advice the person did not ask for, that is the part to delete.",
      summary:
        "Developmental assessment compares patterns across time and settings, and support follows individual needs and preferences rather than what a label is assumed to imply.",
    },
    readings: [
      {
        title: 'PMC, An Overview of Autism Spectrum Disorder, Heterogeneity and Treatment Options',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5360849/',
        note:
          'A review describing the diagnostic history and the substantial heterogeneity within the autism spectrum. Read the sections on heterogeneity and on intervention approaches for why one description does not specify one set of needs or one plan.',
      },
      {
        title: 'PMC, Heterogeneity within Autism Spectrum Disorders: What have We Learned from Neuroimaging Studies?',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3812662/',
        note:
          'Read the introduction and discussion for how research has moved between looking for common features and studying variation between individuals. It is a concrete illustration of the lesson claim that group-level findings do not describe every member of the group.',
      },
    ],
    visual: {
      title: 'Derive support from needs rather than from a label',
      description:
        "A reading order for planning support for a fictional person, keeping the category in the background and the person's own goals and settings in front.",
      steps: [
        'Ask what the person wants to be able to do, in their words',
        'Record what currently blocks that, in the specific setting',
        'Compare functioning across at least two settings and across time',
        'List the environmental changes that could remove a barrier',
        'Ask which supports the person would accept, and which they would refuse',
        'Review whether the support helped, using the activity rather than the label',
      ],
    },
  },
  '13': {
    explanation:
      "Objective: explain what trauma-informed practice changes about the way questions are asked, and what it does not claim. Trauma-informed practice is an approach to services and encounters that emphasises safety, choice, collaboration and the avoidance of unnecessary retraumatisation. It applies to everyone in a service rather than only to people with a known trauma history, because disclosure is not a precondition for respectful treatment. In practice it changes small things that matter: explaining why a sensitive question is being asked, saying what will happen with the answer, allowing pauses and the option to decline, being predictable about time and process, and checking what would make the conversation safer. It does not require assuming that every difficulty has a trauma cause. Attributing all distress to trauma is as reductive as ignoring trauma entirely, and it can close the differential questions that a careful assessment would keep open. Nor does it make disclosure mandatory: a person need not describe an event in detail to deserve care, and a forced narrative can undermine both safety and the accuracy of the history. The approach is about the conditions of inquiry. It is not a treatment, a diagnosis, or a substitute for assessment by a qualified professional.",
    example:
      "Before asking about a difficult history, a clinician explains what the questions are for, how the information will be recorded, who may see it and what can be left out. They offer a pause, note that the person can stop at any point, and ask what would make the room easier, such as a chair facing the door or a written list of questions. The person answers some items briefly, declines two, and says they would rather not go into detail today. This is not a failed interview. It has produced usable information, kept the person willing to continue, and recorded exactly what was and was not covered. Compare it with the alternative: a rapid sequence of detailed questions, no explanation of purpose, and a note describing the person as guarded. The second yields less information and damages the working relationship. What the first approach did not do was decide what caused the person's difficulties. The respectful conditions made a fuller assessment possible; they did not substitute for one.",
    depth: {
      definitions:
        "Trauma-informed practice is an organisational and interpersonal approach that assumes a high prevalence of trauma and adjusts services to avoid harm and support choice. Trauma-specific treatment means interventions designed to treat trauma-related difficulties, which is a different activity. Retraumatisation describes distress or harm caused by an encounter that reproduces aspects of a harmful experience, such as loss of control or forced disclosure. Informed consent in this context means the person understands what is being asked, why, and what will happen with the information. Choice means real options, including declining. Collaboration means the person has a say in how the encounter proceeds. Safety includes physical, emotional and cultural dimensions, and it is assessed rather than assumed.",
      mechanism:
        "Why do these conditions change what an assessment can find? Because disclosures depend on perceived risk. A person who expects disbelief, blame, or loss of control has reason to give a minimal account, and a minimal account is then read as guardedness or as an absence of difficulty. Naming the purpose and offering control lowers that risk, which makes the information more complete and more accurate. The approach also constrains the clinician's inference: a pause or a refusal is information about safety, not evidence about the person's character. And it protects against the reductive error of assigning a trauma cause to everything, since trauma-informed practice is silent on aetiology in the individual case and asks instead what conditions allow a good assessment. That silence is a feature. It keeps the aetiological questions where they belong, in the differential, assessed with evidence.",
      secondExample:
        "Consider two people who both decline to describe an event. The first says the memory is too distressing and asks to stop. The second says they do not think anything like that happened. A trauma-informed approach responds differently in each case while respecting both. For the first, it records that the topic was declined and what support is needed; it does not press, and it does not infer that trauma definitely occurred. For the second, the decline is not a reason to insist either, and the assessment continues with other questions. In neither case does the professional decide in advance that trauma explains the presentation. Nor does either case rule it out as one possibility to hold open. The approach is a way of asking, and the answers still have to be reasoned about.",
      mistake:
        "The common error is treating trauma as the universal explanation, so that any service difficulty, relationship problem or symptom is assigned to an assumed history the person has not described. A second error is treating trauma-informed practice as a licence to avoid all difficult questions, which leaves important possibilities unassessed. A third is requiring disclosure as proof of seriousness, which confuses cooperation with suffering. Correct these by separating the conditions of inquiry from its conclusions, by asking about experiences without insisting on detail, and by keeping the differential open on the evidence. Where a person wants help for trauma-related difficulties, that belongs with qualified services rather than with a course or a general lesson.",
      application:
        "Practice without using personal information. Take the fictional instruction: find out exactly what happened to them last year. Rewrite it as an approach that keeps the clinical question while supporting safety and choice. Then write the two sentences you would say to explain why the question matters. Self-review: your rewrite names the purpose, offers the option to decline or pause, does not assume an event occurred, and does not abandon the assessment question. If your version would make a person feel they had to produce a detailed narrative to be taken seriously, it has moved from inquiry to pressure.",
      summary:
        "Trauma-informed practice changes the conditions of inquiry by supporting safety, choice and collaboration, while leaving the question of what actually caused a difficulty to assessment.",
    },
    readings: [
      {
        title: 'PMC, How is trauma-informed care conceptualised in mental health services? A systematic scoping review protocol',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12438948/',
        note:
          'Read the background section for how trauma-informed care is defined across services and why the definitions vary. It is a useful corrective to treating the phrase as a single settled procedure, which is exactly the caution this lesson applies.',
      },
      {
        title: 'PMC, Trauma-informed care: Better care for everyone',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5851387/',
        note:
          'A short clinical commentary on what trauma-informed care asks of services in everyday practice. Read it alongside the lesson for the point that the approach applies to all patients rather than only to those with a disclosed history.',
      },
    ],
    visual: {
      title: 'Ask a sensitive question well',
      description:
        'A reading order for a difficult question, keeping purpose, choice and record-keeping explicit so that cooperation is not confused with disclosure.',
      steps: [
        'State why the question matters and what will be done with the answer',
        'Offer an explicit option to pause, skip or come back later',
        'Ask what would make the setting or format easier, and adjust it',
        'Ask about current safety and support before asking for detail',
        'Record what was declined as well as what was given',
        'Keep the causal question open and note which alternatives remain possible',
      ],
    },
  },
  '14': {
    explanation:
      "Objective: explain what psychosis describes and how to ask about it without converting a symptom into a judgement about a person. Psychosis is a clinical term for experiences such as hallucinations and delusions, considered together with their effect on the person's contact with shared reality. It is a description of experiences, not a claim about dangerousness, character or identity. Those experiences can occur for different reasons: several psychiatric conditions, sleep deprivation, substance use, some physical illnesses, medication effects and neurological conditions can all produce or contribute to them. Because the reasons differ, the assessment task is clarification. What exactly is the experience? Is it new or longstanding? How often does it occur, and in what circumstances? Is it distressing, and what does the person make of it? Are there other changes, such as to sleep, mood, attention or physical health? Is there any risk to the person or to others that needs urgent attention? Asking these questions respectfully produces more information than reacting to the presence of a symptom. Language matters too, because stigmatising words shape how a person is treated by others and how they see themselves. This lesson teaches careful language and clarification and does not diagnose.",
    example:
      "Someone mentions hearing a voice. An unhelpful response is to assume danger, raise the alarm and describe the person as psychotic in the corridor. A careful response asks for detail. When does it happen: while falling asleep, when stressed, always? Is it one voice or several, and does it say anything the person finds threatening or commanding? Is it experienced as outside the person or as their own thoughts? How long has it been happening, and what else has changed recently, including sleep, alcohol or other substances, medicines and physical health? What has the person tried, and what do they think it is? Notice that none of these questions requires the professional to accept or reject a particular explanation, and that the last question treats the person as a source of information rather than as an object of observation. In a real situation any indication of immediate risk to the person or someone else means urgent professional help, and that takes priority over the full sequence of questions.",
    depth: {
      definitions:
        "A hallucination is a perception experienced without a corresponding external stimulus, in a waking state. An illusion is a misperception of something that is present. A delusion is a fixed belief held with strong conviction despite evidence or common agreement, which is not explained by the person's culture or background. Psychosis is the clinical description covering such experiences, together with their effect on functioning or reality testing. Reality testing describes the person's ability to compare their experience with shared accounts. Stigma is a negative attribute assigned to a person because of a category, and person-first language describes the person before the condition. These terms are descriptive tools for planning care, not verdicts about worth.",
      mechanism:
        "Why does language change what happens next? Because stigma is not merely a matter of manners. Shared words shape expectations: a person described as violent is more likely to be treated with force, and a person described as hearing voices is more likely to be asked about the experience. Those expectations then influence what the person is willing to disclose, which influences the information available to the assessment, which influences the plan. Careful language therefore improves accuracy as well as respect. Underlying causes also affect the interpretation: a voice reported only while falling asleep, a voice with no other accompanying change, and a voice accompanied by confusion in an unwell person are different observations that suggest different questions. Grouping all three as psychosis and stopping there loses the information the assessment exists to obtain.",
      secondExample:
        "Consider a person who says their neighbours are monitoring them, with no other change, a longstanding difficult situation with those neighbours, and evidence of an actual dispute. That is different from the same report in a person with no history of conflict who has also stopped sleeping and hears voices. In the first case the belief may reflect a real, if contested, situation and requires a different kind of response. In the second, a broader assessment is needed. Now add a third case: a person who describes a spiritual experience shared by others in their community and who is not distressed or impaired. A respectful assessment explores meaning, whether the experience is new, and whether there is distress or impairment, and it does not certify the belief as true or false. The three cases show that clarification, not the presence of unusual content, is where clinical value lies.",
      mistake:
        "The frequent error is to treat a symptom as evidence about the person's character, so that hearing a voice becomes a reason to fear them. A second error is to assume the first explanation that fits, which in practice means a psychiatric label without checking for physical illness, medication effects, sleep loss or substance use. A third error is dismissing or arguing with the person's experience, which produces less information and less trust. Correct these by asking about the experience in detail, by keeping physical and substance possibilities on the list, and by using language that describes rather than condemns. A fourth error is the opposite one, treating all unusual experience as harmless, which can leave urgent deterioration unaddressed.",
      application:
        "Practice without using personal information. Take the fictional note: patient psychotic and potentially violent, no further detail. Rewrite it in three parts: what was reported, what was observed, and what remains unknown and needs asking. Then write one question for each of the four areas the lesson asks about: frequency and circumstance, quality, distress and meaning, and other recent changes. Self-review: no part of your note assigns character or predicts violence from a symptom, the unknowns are stated as gaps rather than conclusions, and one question concerns general health rather than only mental state.",
      summary:
        "Psychosis names experiences with several possible causes, so a careful assessment clarifies frequency, quality, distress, meaning and other changes instead of inferring dangerousness.",
    },
    readings: [
      {
        title: 'PMC, Choosing appropriate language to reduce the stigma around mental illness and substance use disorders',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8580983/',
        note:
          'A short piece on why word choice in clinical and research writing matters for stigma. Read it for the concrete substitutions it recommends, which is what this lesson means by careful language rather than caution alone.',
      },
      {
        title: 'OpenStax Psychology 2e, 15.8 Schizophrenia',
        url: 'https://openstax.org/books/psychology-2e/pages/15-8-schizophrenia',
        note:
          'Read the sections on positive and negative symptoms for the descriptive vocabulary of hallucinations and delusions and for how varied the presentation is. The lesson applies that vocabulary to the question of how to ask rather than to how to classify.',
      },
    ],
    visual: {
      title: 'Clarify an unusual experience before interpreting it',
      description:
        'A reading order for a report of an unusual experience, moving from the reported experience to the questions that discriminate between explanations.',
      steps: [
        'Ask the person to describe the experience in their own words, without comment',
        'Ask about frequency, circumstances and whether it is new or longstanding',
        'Ask about distress, meaning and whether the person can compare it with shared accounts',
        'Ask about sleep, physical health, medication, alcohol and other substances',
        'State plainly what remains unknown and what requires urgent attention',
        'Record description rather than judgement, and check any assumption about dangerousness',
      ],
    },
  },
  '15': {
    explanation:
      "Objective: explain why risk assessment is treated as dynamic, and why no score can guarantee safety. Risk assessment integrates several kinds of information: current intent, recent behaviour, access to means, history of similar difficulties, what has changed recently, who is available to help, and what the person says would make things worse or better. Each of these can change after an assessment, sometimes within hours, which is why the process is described as dynamic rather than as a classification. No score, checklist or global label can guarantee safety, and a reassuring result cannot overrule a credible report of immediate intent to harm. The practical consequence is that assessment has to produce actions rather than a verdict: who is contacted, what the person can do at two in the morning, what would prompt earlier contact, and whose responsibility it is to follow up. Immediate danger is different in kind from everything else in this course. It calls for urgent real-time professional help or emergency services, and educational material cannot provide assessment, protection or monitoring. Nothing in this lesson is a protocol, and reading a lesson is not a substitute for qualified care at the moment it is needed.",
    example:
      "A screening form for a fictional patient returns a reassuring score and the note records low risk with a routine follow-up in three weeks. During the same conversation the person says that they intend to end their life tonight and have decided how. The score is irrelevant to what happens next. The credible report of immediate intent governs the response, and the appropriate action is urgent professional assessment through emergency or crisis services, with the person not left alone while that happens. Consider a less acute version: the person says they have had thoughts of not wanting to be alive for months, that the thoughts are stronger when they have been drinking, and that they have a sister they can call. That is a situation for a qualified clinician to assess and plan for, with attention to the drinking and to whether the sister is actually reachable. In both versions the useful output is an action and a named responsibility, not a category.",
    depth: {
      definitions:
        "Risk assessment is the structured gathering and integration of information relevant to future harm, used to guide action. Risk formulation is a contextual account of vulnerabilities, current circumstances, possible changes and protective factors. A protective factor is something that plausibly reduces risk, such as an available and willing support or a reason to keep going, and it must be reachable to count. Access to means concerns what is practically available to a person and is a modifiable factor. A safety plan is a collaborative plan for responding to rising distress. A global risk category is a summary label such as low or high, and this lesson treats it as a poor substitute for specifics. Dynamic means changing over time, and escalation means moving to a more urgent level of response.",
      mechanism:
        "Why is prediction limited? Because future behaviour depends on circumstances that have not happened yet and on information the assessment does not have. A person may lose housing, a relationship or a job after the interview, or lose access to the person who was going to help. Even a well-conducted assessment samples a moment. This is not an argument for fatalism, and it is an argument for designing responses that do not require prediction to work: reachable contacts, clear routes back into care, and plans that name what to do if distress rises. Protective factors have to be tested for availability rather than listed. An assessment that ends with a label and no route has produced an impression of certainty and no protection. The practical aim is a plan that remains useful when circumstances change.",
      secondExample:
        "Consider two fictional follow-ups. In the first, a person is seen, told they are at low risk, and given an appointment six weeks away with no interim contact details. Their distress increases after a job loss two weeks later, and they have no one to call. In the second, the same person is seen, the clinician discusses what tends to precede their worst periods, identifies two people they are willing to contact and checks that those people are reachable, agrees what should prompt earlier contact, and records who is responsible for the next review. Nothing about the prediction has improved. The support is different. The second version does not promise that harm will never occur, and it does provide a route for the person and for the service if things change. That is the difference between documenting concern and acting on it.",
      mistake:
        "The common error is treating a score or a category as a guarantee, so that a reassuring label substitutes for a plan. A second is using a promise not to act as a substitute for assessment, which places responsibility on the person and removes it from the service. A third is withholding help because someone does not fit a high-risk description, when the appropriate question is what they need now. A fourth is listing protective factors that are not actually available, such as a relative who cannot be reached. Correct all four by asking what needs attention now, what could change, who will act, and how the plan would be reviewed. If the plan requires everything to go as expected, it is not a plan.",
      application:
        "Practice without describing any real situation. Take a fictional discharge summary that reads: low risk, follow up in four weeks, no interim contact. Write four questions you would want the team to answer before discharge: what the person would do if distress increased at night, who they would contact, what warning signs they have noticed previously, and who is responsible for review. Self-review: your questions ask for actions and named responsibility rather than for a different label, none of them asks for detail about methods of harm, and you state plainly that immediate danger requires urgent professional help rather than a plan on paper.",
      summary:
        "Risk assessment is dynamic and action-oriented, so its output should be reachable supports and named responsibility, never a score treated as a guarantee of safety.",
    },
    readings: [
      {
        title: 'PMC, Suicide Risk Assessment and Prevention: Challenges and Opportunities',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7587888/',
        note:
          'Read the sections on the limits of prediction and on assessment approaches for why no instrument settles the question. The article is written for clinicians and frames risk assessment as a component of the psychiatric evaluation rather than as a score.',
      },
      {
        title: 'PMC, Context, Timing and Individualized Care: A Realist Evaluation of Safety Planning',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12194053/',
        note:
          'A qualitative study of what helps and hinders safety planning, from the perspective of service users, families and providers. Read the findings for why an accessible plan and the right timing matter more than a documented category.',
      },
    ],
    visual: {
      title: 'Turn risk assessment into action',
      description:
        'A reading order for a fictional risk discussion, ending in named supports and responsibilities rather than a category.',
      steps: [
        'Record current intent, recent behaviour and what has changed recently',
        'Ask what is available to the person if distress increases, and check it is reachable',
        'Ask what the person has noticed precedes their worst periods',
        'Agree what should prompt earlier contact and with whom',
        'Name who is responsible for the next review and when it happens',
        'State plainly that immediate danger requires urgent professional help now',
      ],
    },
  },
  '16': {
    explanation:
      "Objective: explain how psychotherapy is reasoned about rather than merely named. Psychotherapies differ in their models and techniques, and they share some features that matter as much as the technique: an agreed goal, a collaborative working relationship, a formulation that makes sense of the difficulty, and review over time. A technique should be connected to that formulation, applied in a way the person can manage, and evaluated on what follows. The clearest example of the reasoning is the behavioural experiment. It starts with a specific, testable prediction, such as what the person expects will happen if they ask a colleague a question. It then arranges an appropriate observation, and it treats the outcome as information about both the person's prediction and the professional's hypothesis. That is very different from reassurance, which repeats a conclusion without generating evidence. A therapy name does not explain a session, and a plausible rationale is not evidence of effectiveness. This lesson teaches how to reason about technique and feedback. It does not instruct a reader to carry out clinical techniques, and those belong with qualified practitioners.",
    example:
      "A person believes that asking a colleague one ordinary clarification question will lead to humiliation. A behavioural experiment, designed with a therapist in a suitable context, first clarifies the prediction precisely: what exactly is expected, from whom, and how bad would it be. It then checks whether the situation is genuinely safe, since the belief may be accurate. An appropriately bounded test follows, and afterwards the question is what happened, not whether anxiety disappeared. Suppose the colleague answered helpfully and the person still felt anxious for an hour. The prediction about humiliation was not supported, even though the anxiety remained. Suppose instead the colleague was dismissive. The formulation now has to address the environment rather than insisting that the person misread it. Either outcome produces usable information, which is what distinguishes an experiment from a reassurance that can only be confirmed.",
    depth: {
      definitions:
        "A formulation in therapy is a shared account of what maintains a difficulty. A target is the process an intervention aims to change, such as withdrawal from valued activity. A technique is a specific procedure, and a rationale explains why it might help. A behavioural experiment is a planned activity that tests a specified prediction and yields information. A safety behaviour is something done to prevent an anticipated harm, which can interfere with what a test shows. A mediator is a proposed process through which change occurs, and observing a mediator and an outcome move together does not by itself prove mediation. Reassurance supplies a conclusion without new evidence. Review means returning to the plan and asking what has changed.",
      mechanism:
        "Why insist on a testable prediction? Because it is the only way an intervention can be wrong. If every outcome is read as support for the professional's account, nothing has been tested and the person's own observation is discarded. Specifying the prediction in advance also separates two things that are easily confused: whether the feared outcome occurred, and whether the person felt better. Those can diverge, and each is informative. Collaboration matters for the same reason, since the person's report is what reveals that a task was misunderstood, unsafe, inaccessible or done with a hidden safety behaviour. Feedback then loops back into the formulation, which may need revision. This is why a psychotherapy rationale is better treated as a hypothesis about a mechanism, in a chain of formulation, target, task, observation and revision, than as a description of what treatment does.",
      secondExample:
        "Contrast the social prediction case with a person whose reduced participation follows pain, limited transport and the loss of roles they valued. An instruction to schedule more activity could fail, and the failure would not show that the person is unmotivated. A better conceptual plan distinguishes activities that are meaningful, feasible and appropriately supported from demands that simply add burden. If participation improves once physical limits and access are addressed, the improvement may reflect restored opportunity rather than any change in beliefs. That does not discredit psychological work; it locates the active ingredient for this person in a different place. The same discipline applies to any named therapy: ask what the technique is supposed to change here, whether the plan makes that possible, and what would show that the supposed mechanism was not the one at work.",
    mistake:
        "A frequent error is designing a test so that only the preferred explanation can win, which turns an experiment into a demonstration. Another is equating distress during a task with harm, or relief with benefit, without asking about context, consent, pacing and what happened afterwards. A third is treating non-improvement as evidence of a character flaw in the person rather than as information about the formulation or the plan. Correct these by writing down in advance what would count against the professional's hypothesis, by asking what the person understood and agreed to, and by reviewing outcomes against the original goal. Where a plan is not working, the appropriate response is to revise the formulation, not to blame the person.",
      application:
        "Practice without performing any technique. Take this fictional instruction: attend the meeting and you will see that nothing bad happens. Rewrite it as a plan that states a specific prediction, checks whether the setting is safe and accessible, asks what the person is willing to try, and names two observations that would support different conclusions. Self-review: your plan permits a result that would revise the professional's view, it does not promise a particular emotional response, and it includes a review step. If your rewrite could not fail, it is reassurance wearing the vocabulary of an experiment.",
      summary:
        "Technique earns its place by testing a stated prediction and feeding the result back into the formulation, while a named therapy and a plausible rationale prove nothing on their own.",
    },
    readings: [
      {
        title: 'PMC, Behavioural Experiments in Cognitive Therapy for Posttraumatic Stress Disorder',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7611432/',
        note:
          'Read the sections on why experiments are used and on designing them, including what to do when an outcome is unexpected. It is the clearest available account of the difference between testing a prediction and offering reassurance.',
      },
      {
        title: 'PMC, How do psychological treatments work? Investigating mediators of change',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2726923/',
        note:
          'A methods paper about studying the processes through which psychological treatments have their effects. Read it for the conceptual difficulties in identifying a mechanism, which is why this lesson treats a therapy rationale as a hypothesis rather than an explanation.',
      },
    ],
    visual: {
      title: 'Reason from formulation to feedback',
      description:
        'A reading order for a proposed therapeutic technique, checking each link from the formulation through the task to the review.',
      steps: [
        'State the formulation and the process it says is maintaining the difficulty',
        'Name the specific prediction the plan is meant to test',
        'Check the setting is safe, accessible and acceptable to the person',
        'Define in advance what each possible outcome would mean',
        'Record what was predicted, what happened and how the person understood it',
        'Revise the formulation or the plan on the basis of what was observed',
      ],
    },
  },
  '17': {
    explanation:
      "Objective: explain what a reader needs to understand about psychiatric medication decisions, and what this course will not do. Medication decisions require individualised discussion of potential benefits, possible adverse effects, interactions with other medicines and health conditions, monitoring arrangements, and the person's own priorities. Those decisions belong with a qualified prescriber who knows the person, and this course does not select drugs, recommend any treatment, or instruct anyone to start, stop or change a dose. What a course can teach is literacy: the vocabulary and the reasoning that make a conversation with a prescriber more useful. That includes understanding the difference between a study average and an individual outcome, the difference between an adverse event and an established adverse effect, why timing matters when a new symptom appears, and why benefit and burden can coexist. It also includes practical habits: keep a dated record of what changed and when, note what improved as carefully as what worsened, and bring questions rather than conclusions. A new symptom during treatment deserves attention, not dismissal, and it does not by itself prove that the medicine caused it. Where help is needed, the prescribing clinician is the right person.",
    example:
      "A person starts a treatment and two weeks later notices daytime tiredness while their mood has improved. Two careless conclusions are available: the treatment is working so the tiredness does not matter, or the tiredness proves the treatment is harmful and should be stopped abruptly. Neither is a sound next step. The useful response separates the observations. What improved, and how is that measured from the person's point of view? What became difficult, and when did it start relative to the treatment change? What else changed in the same period, such as sleep, shift patterns, other medicines, alcohol, or a new physical symptom? The record then goes to the prescriber, who can weigh possible causes, consider monitoring, and discuss options with the person. The person's ability to drive, work or study may make the tiredness important even if the mood benefit is real. Notice that the educational contribution is a well-organised account and a set of questions, and the clinical decision stays where it belongs.",
    depth: {
      definitions:
        "An adverse event is an unwanted occurrence during treatment, whether or not the treatment caused it. An adverse effect implies that a causal relationship is suspected or supported. Response means improvement according to a defined criterion, while remission means falling below a defined symptom threshold, which is not the same as recovered function. Monitoring is the planned collection and interpretation of information to guide care, such as symptom change, adverse effects and relevant physical measurements. Interaction describes how one medicine or condition affects another. Adherence describes whether a person takes a medicine as agreed, and it is a description rather than a moral judgement. Informed discussion means benefits, harms, alternatives and uncertainty have been explained.",
      mechanism:
        "Why is causality difficult here? Because a new symptom has many possible sources, and timing alone raises suspicion without settling it. The person may have developed an unrelated illness, changed their sleep, started another medicine, or be under new stress. Equally, dismissing a temporal link because it is not proof can miss a real effect. The practical response is to record the sequence and consult the prescriber, who can consider mechanisms, ask about interactions and arrange monitoring. A second point concerns explanation: a medicine acting on a neurotransmitter system does not show that the person's difficulty was caused by a shortage of that transmitter, and improvement after treatment does not identify the mechanism. Biological actions are real and worth understanding, while the causes of a person's difficulties usually remain multifactorial and incompletely understood.",
      secondExample:
        "Consider a person who stopped a medicine without guidance and then felt unwell. Several explanations are possible, including effects of stopping, a return of the original difficulty, or another change in circumstances, and the two can look similar. The educational response is to record the sequence, describe what changed and when, and contact the prescriber promptly rather than attempting to work out the cause or restart the medicine independently. If the symptoms are severe, or there is any immediate risk, urgent care takes priority over the question of cause. A third case: a person reports a new physical symptom months after a stable dose, with no recent change. That timing makes a medication cause less likely but does not make the symptom unimportant. In all three cases, the same habit applies: describe, date, and discuss, without concluding on your own.",
      mistake:
        "The misconception is that deciding whether a medicine is good requires a single overall verdict, when in fact benefit and burden can coexist and their balance differs between people and across goals. Another mistake is assuming a familiar adverse-effect label explains every new physical symptom, which can delay attention to an unrelated illness. A third is using a favourable study average to dismiss a person's own experience. Correct these by keeping separate domains: symptom benefit, adverse effects, function, and the person's priorities. Never use a lesson of this kind to advise someone else to change a medicine, and never present a general statement about a drug class as a recommendation for an individual. Questions are educational; decisions are clinical.",
      application:
        "Practice without describing your own treatment. Write a short message to a fictional prescriber about a new symptom reported after a treatment change. Include the timing of the change, what improved, what became difficult, the effect on daily activities, and any other recent changes known. Then write the two questions you would want answered. Self-review: your message makes no causal claim, it represents both benefit and burden, it names no dose or stopping instruction, and it asks for assessment rather than asserting a conclusion. If your message recommends an action on the medicine, delete it and replace it with a question.",
      summary:
        "Medication literacy means organising dated observations and good questions for a prescriber, while benefit and burden are weighed clinically rather than decided from a lesson.",
    },
    readings: [
      {
        title: 'PMC, Antidepressant and antipsychotic side-effects and personalised prescribing: a systematic review',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10878984/',
        note:
          'Read the background and the discussion for why adverse effects deserve systematic attention in treatment decisions rather than being treated as a footnote to benefit. It is written for prescribers, and it explains why careful discussion belongs in the consultation.',
      },
      {
        title: 'OpenStax Psychology 2e, 16.3 Treatment Modalities',
        url: 'https://openstax.org/books/psychology-2e/pages/16-3-treatment-modalities',
        note:
          'Read the biomedical treatment section for the general vocabulary of how medication approaches are described and evaluated. It gives the background for the distinctions this lesson draws between study averages and individual decisions.',
      },
    ],
    visual: {
      title: 'Record a medication concern so it can be reviewed',
      description:
        'A reading order for an adverse-event account, keeping timing, benefit, burden and daily impact separate and ending in a question rather than a decision.',
      steps: [
        'Note the date of the treatment change and of the new symptom',
        'Record what improved and by what measure the person judges it',
        'Describe the new symptom and its effect on sleep, work or driving',
        'List other changes in the same period, including other medicines and alcohol',
        'Ask about interactions and monitoring rather than adjusting anything',
        'Escalate immediately if the symptom is severe or safety is a concern',
      ],
    },
  },
  '18': {
    explanation:
      "Objective: explain what shared decision-making adds to a treatment discussion, and what it is not. Shared decision-making combines clinical evidence with the person's goals and preferences. It is not the clinician handing over an unexplained menu, and it is not agreement extracted from authority. A decision is well made when the person understands the realistic options, including the option of waiting or of no change where that is reasonable; when benefits, burdens, alternatives and uncertainty have been discussed in terms they can use; when their priorities are on the record; and when there is a plan for review. Consent has to include alternatives and uncertainty rather than only the preferred option. When a treatment might reduce symptoms and also create an adverse effect the person finds unacceptable, the trade-off is a real part of the decision rather than an objection to be managed. Disagreement is information to explore, not evidence of noncompliance. Shared decision-making also does not override local legal or clinical processes where capacity is in question, and it does not guarantee a good outcome. It improves the quality of the process under uncertainty, which is a different and achievable aim.",
    example:
      "A person wants to return to study without feeling exhausted. A clinician explains an option's likely symptom benefit but omits the practical demands and the possible burdens. The person says yes because they believe there is no alternative. The agreement is documented and the process was poor. A better conversation asks what studying actually requires, what the person would find unacceptable, and what the alternatives are, including the consequences of not changing anything at this point. It explains what is uncertain, checks understanding by inviting the person to say the options back in their own words, and corrects the explanation if something was unclear. The person's eventual choice might be identical to the first version. The difference is that in the second version the choice rests on evidence they understood and priorities they stated, which makes it revisable when circumstances change rather than brittle compliance.",
    depth: {
      definitions:
        "Shared decision-making is a collaborative process combining evidence, clinical expertise and the person's values to reach a decision. A preference is how a person values the attributes of an option, and it can develop as information becomes clearer. A decision aid organises options and trade-offs to support discussion without replacing it. Teach-back asks the person to explain the information in their own words so that the explanation can be improved. Deliberation is the process of considering options before choosing. A review plan states when and how the decision will be revisited. Reconsideration is part of competent decision-making rather than a sign that the first choice was wrong. Informed consent requires understanding of alternatives and uncertainty, not merely assent.",
      mechanism:
        "Why does the format of the discussion change the decision? Because understanding depends on how information is presented. Relative statements such as doubling the risk say nothing without the starting risk, and words such as rare are interpreted differently by different people. Absolute risks, natural frequencies, a defined time period and both positive and negative framing make options comparable. That is a communication requirement, not a demand for statistical fluency. Collaboration also improves the information available in the other direction: the clinician learns what the person actually values, which often differs from what was assumed. Accessible communication may require an interpreter, written material, extra time or a different format, and agreement obtained through inaccessible information is not meaningful participation. Checking understanding, and correcting the explanation rather than the person, is the practical mechanism.",
      secondExample:
        "Consider a person who would rather defer a non-urgent decision until a trusted supporter can join the conversation. Shared decision-making can accommodate that preference, while keeping ownership of the choice with the person. Ask whom they want involved, what may be shared, and which part of the decision they want to keep. The supporter may emphasise convenience while the person emphasises privacy, and that disagreement is information rather than obstruction. Now consider the reverse: a person who wants to decide immediately, against advice, having understood the information. Respecting that does not mean abandoning the relationship; it means documenting the discussion, offering review, and keeping the route back open. Both cases require the same discipline about who is deciding and on what basis.",
      mistake:
        "A common mistake is labelling a declined recommendation as noncompliance before asking what shaped the choice. The person may have understood the evidence and valued the trade-off differently, or they may have misunderstood a key point, and these require different responses. Another mistake is treating teach-back as a test the person must pass to deserve care, when it is a check on the clinician's explanation. A third is offering a menu of options without any information about consequences, which produces the appearance of choice without its substance. Correct these by asking what concerned the person, by framing understanding checks as the professional's responsibility, and by making sure every option on the list has its realistic benefits and burdens attached.",
      application:
        "Practice with this fictional sentence: this is the best option, please agree today. Rewrite it as a short opening to a shared decision, then add a record entry. Your opening should name that there are options, ask what outcome matters most, explain that benefits and burdens differ, and offer to check understanding before deciding. Self-review: your rewrite includes values, alternatives, uncertainty, an accessible explanation and a review step, and your record entry captures the person's stated priority rather than only the action taken. A courteous tone is not sufficient if the alternatives are concealed.",
      summary:
        "A shared decision is one the person can reconstruct, with evidence, alternatives, their own priorities and uncertainty on the record, plus a plan for review.",
    },
    readings: [
      {
        title: 'PMC, Trends, challenges, and priorities for shared decision making in mental health: the first umbrella review',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10240653/',
        note:
          'Read the background and the limitations section for how inconsistently shared decision-making is defined and measured, and for what that means when a service claims to practise it. It supports the emphasis in this lesson on process quality rather than on agreement.',
      },
      {
        title: 'PMC, Shared decision-making interventions for people with mental health conditions',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9650912/',
        note:
          'A systematic review of interventions intended to increase shared decision-making in mental health care. Read the methods and the outcome measures to see what researchers treat as evidence that a decision was genuinely shared.',
      },
    ],
    visual: {
      title: 'Audit a treatment conversation',
      description:
        'A reading order for checking the quality of a decision discussion, using the record to see what the person could have understood.',
      steps: [
        'List the realistic options, including no change where appropriate',
        'For each option, write the expected benefit, the possible burden and the uncertainty',
        'Ask the person what matters most to them and record it in their words',
        'Check understanding by inviting them to explain it back, and revise your explanation',
        'Record the decision and what would justify reconsidering it',
        'Note who is responsible for review and when it happens',
      ],
    },
  },
  '19': {
    explanation:
      "Objective: explain what a treatment study establishes and what has to be examined before its result is applied to a person. Studies estimate outcomes under particular conditions: a defined population, a defined comparison, defined outcomes, and a defined period of observation. The population includes rules about who was eligible, which often exclude people with co-occurring conditions, recent substance use, pregnancy, or age ranges outside a band. Those rules exist to make the comparison cleaner, and they also make the studied group different from many people who later seek care. Group averages then describe the group, not any individual, and a person who resembles the average is not thereby guaranteed to respond in the same way. Statistical significance is about whether a difference is unlikely to be due to chance in the study; it says nothing about whether the difference is large enough to matter to a particular person. Before applying a result, ask how the population and conditions compare with the person, what the comparison actually was, what outcomes were measured and for how long, and how uncertain the estimate is. This lesson teaches appraisal. It does not recommend any treatment.",
    example:
      "A headline reports that a new treatment works. Open the study and ask five questions. Who was in it, and would this person have been eligible? What was the treatment compared with: a placebo, a waiting list, or another active treatment? What was measured, and is that the outcome the person cares about? When were outcomes measured, and is that period long enough to say anything about lasting benefit? What happened to the people who dropped out, and how were missing outcomes handled? Now consider a specific mismatch: a trial excluded people with several co-occurring conditions, and the person in front of you has three. That does not invalidate the trial and it makes the result less certain for this person. The defensible conclusion is that the evidence is promising for a population like the trial's and uncertain here, which is a useful thing to say in a clinical discussion and a poor thing to turn into a promise.",
    depth: {
      definitions:
        "The population is who was studied, including inclusion and exclusion criteria. The intervention is what treatment was delivered, in what setting, with what support. The comparator is what the other group received. An outcome is a measured change, and follow-up is when it was measured. Internal validity concerns whether the study supports its causal inference, while external validity concerns whether the result applies to a population outside the study. Efficacy describes benefit under study conditions, and effectiveness describes results in ordinary practice. A subgroup analysis examines a smaller group within the study, and it is weaker evidence than a pre-planned comparison of the whole group. These terms describe a question, not a recommendation.",
      mechanism:
        "Why do comparators change what a result means? Because different comparisons answer different questions. A waiting-list comparison can include the effects of attention, expectation and structured contact, while an active comparison isolates the specific difference between two treatments. Blinding is often difficult in psychotherapy research, so outcome assessment, choice of measure and reporting deserve inspection. Missing follow-up matters because people who discontinue may differ from those who remain, so a reported average may not describe everyone enrolled. Uncertainty is not a flaw to be hidden; it is part of the finding, and it should travel with the result into any clinical discussion. A result that is statistically significant but small relative to what a person cares about has still been established and is still not necessarily worth a burden.",
      secondExample:
        "Contrast a randomised trial with a clinic report that most people who completed a programme improved. The clinic report can be useful service information and it does not establish the same causal claim. Completers differ from people who left, symptoms fluctuate over time, and other care may have happened alongside. The right response is neither to dismiss it nor to present it as a controlled comparison. Ask what outcome was tracked, who was missing, and what else changed. A second contrast: a trial in a specialist centre with unusually intensive support. Its results may not transfer to a service with brief appointments and long travel distances, and the mismatch concerns the conditions of delivery rather than the treatment concept. Naming the mismatch is more useful than declaring the evidence useless or universal.",
      mistake:
        "The mistake is treating statistical significance as a guarantee of meaningful individual benefit. A study can detect a difference that is small relative to what a person cares about, and a study can be too imprecise to settle an important question. The opposite mistake is treating imperfect applicability as proof that evidence is worthless, which leaves decisions to impression alone. Correct both by writing what transfers plausibly, what remains uncertain, and which specific mismatch matters for this person: an excluded condition, a different age group, a different setting, a shorter follow-up. Then ask what decision the evidence could inform and what it cannot, and say so in the discussion rather than in a conclusion.",
      application:
        "Practice with a fictional abstract that says a treatment was superior to a waiting list at eight weeks in adults without co-occurring conditions. Write an evidence card with five lines: population, treatment, comparator, outcome and time period. Then add one sentence describing a likely mismatch with a person who has two co-occurring conditions, and one sentence describing what would still be reasonable to discuss with them. Self-review: your card claims nothing beyond the design, your mismatch names a specific difference rather than a vague caveat, and your second sentence treats uncertainty as something to discuss rather than a reason to recommend or refuse.",
      summary:
        "Before applying a study, check its population, comparison, outcome and period, and keep uncertainty attached, since significance alone says nothing about individual fit.",
    },
    readings: [
      {
        title: 'PMC, Assessing the Generalizability of Randomized Trial Results to Target Populations',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4359056/',
        note:
          'Read the opening sections for the distinction between internal validity and generalizability and for the specific reasons a trial sample can differ from the population a decision concerns. It is the concept behind the five-question card used in this lesson.',
      },
      {
        title: 'PMC, Generalizability of randomized trial results to target populations: design and analysis possibilities',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6049838/',
        note:
          'Read the introduction and the discussion of methods for how researchers try to estimate what a result would be in a target population rather than only in the sample. Useful for seeing that generalizability is an argued inference and not an automatic transfer.',
      },
    ],
    visual: {
      title: 'Build an evidence card before you decide',
      description:
        'A reading order for turning a treatment claim into a bounded statement that can be discussed with a person without overstating it.',
      steps: [
        'State the population studied, including the exclusion rules',
        'Name the comparison, and the question that comparison answers',
        'Name the outcome measured and the person outcome it may not capture',
        'Record the follow-up period and the handling of missing data',
        'Write one specific mismatch with the person you have in mind',
        'State what the evidence supports discussing, and what remains unknown',
      ],
    },
  },
  '20': {
    explanation:
      "Objective: explain why recovery is described in more than one way and why outcomes should be defined with the person. Recovery in clinical usage can mean symptom remission, and it can also mean something broader: being able to do the things a person values, having autonomy, maintaining relationships, and living a life that feels worthwhile. These are related and not interchangeable. A symptom score can improve while study, work, caring or social participation remain blocked, and function can improve while symptoms persist at a lower level. Because the two can diverge, outcomes should be defined collaboratively and revisited. That means asking what the person wants to be able to do, what would count as progress from their point of view, and what they would not accept as a cost. It also means avoiding one universal ideal of recovery imposed on everyone, since people differ in what they consider a good life and in what they are willing to trade. Personal recovery is described in the research as a subjective, multidimensional process, which is a reason to measure it alongside symptoms rather than instead of them.",
    example:
      "A person says the thing they want most is to return to study with fatigue they can manage. Their symptom score improves over a few months, and the review records improvement. The person then reports that they still cannot attend a full day, and that the fatigue has made reading slow. The score and the goal have diverged. A useful review holds both. It asks what specifically blocks attendance, whether the timetable could change, whether the fatigue has a pattern across the week, and whether a different outcome measure would capture what improved. Perhaps sleep improved while concentration did not. Perhaps reduced demands made the score improve without restoring any activity. Neither result is simply success or failure, and a review that reported only the score would have missed the question the person came with.",
    depth: {
      definitions:
        "Symptom remission means falling below a defined symptom threshold. Functional recovery concerns everyday activities, roles and independence. Personal recovery is a subjective process of living as well as possible with or without continuing symptoms, and it is often described as multidimensional. An outcome measure is an instrument used to quantify change, and it captures only what it was designed to capture. A goal is what the person wants to achieve, and an outcome review compares progress with that goal. Shared outcome definition means agreeing in advance what will count as improvement. Follow-up is the planned return to that agreement, and outcome domains are the separate areas, such as symptoms, function, adverse effects and participation, that are reported separately rather than collapsed.",
      mechanism:
        "Why do symptom and function diverge? Because they depend on different things. A symptom score aggregates reports about internal states, while functioning depends on energy, opportunity, support, physical health and the demands of a specific environment. Improvement in one can lag, lead or plateau independently. Scores are also sensitive to how a person answers them, so greater trust can raise reported symptoms rather than lower them. That makes a single number a poor summary of a life, and it is why research on recovery describes it as multidimensional and subjective. The practical mechanism is separated reporting: record symptom burden, adverse effects, function and the person's own goals as distinct lines, so that a reader can see which moved and which did not.",
      secondExample:
        "Contrast a review in which symptom scores improve while the person remains isolated and unable to resume a valued course with one in which symptoms are unchanged while the person has returned to part-time work with support. In the first, there may be progress alongside unmet need, and the review should ask what prevents participation and whether support is accessible. In the second, the person may value the participation more than the score, and a report that leads with symptoms would misdescribe their year. Both accounts are needed. A professional might celebrate attendance at appointments while the person describes exhaustion and a loss of autonomy, and the review should be able to hold the disagreement rather than declare one account correct.",
      mistake:
        "The common error is treating a symptom score as the whole outcome, so that an improvement is announced while the person's own goal is unchanged. A second error is the reverse, dismissing measurement entirely and relying on impression. A third is imposing a single template of what recovery should look like, which can turn a person's priorities into a professional's checklist. Correct these by agreeing outcome domains in advance, which include function and the person's goals, by reporting the domains separately, and by asking at review whether the original goals still fit. Where a score and a goal diverge, treat the divergence as the finding rather than as a problem with the person's report.",
      application:
        "Practice without describing any real care. For a fictional person who wants to return to study, write an outcome plan with four lines: one symptom measure, one functional goal, one thing the person would not accept as a cost, and the date of review. Then write the two questions you would ask if the symptom measure improved but study did not. Self-review: the plan includes the person's goal in their own terms, the domains are reported separately, and the review questions could change the plan rather than justify it. If your plan could report success while the person still cannot do the thing they came for, add the missing line.",
      summary:
        "Outcomes should combine symptom measures with the person's own functional goals, reported separately and revisited, since a score can miss what care was meant to change.",
    },
    readings: [
      {
        title: 'PMC, Remission of symptoms is not equal to functional recovery: psychosocial functioning impairment in major depression',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9360322/',
        note:
          'Read it for the argument that symptom remission and functional recovery are distinct targets and that functional impairment is often the main concern. It is the direct evidence for the claim in this lesson that a score can improve while the person still cannot do what matters.',
      },
      {
        title: 'PMC, Personal Recovery in People With a Psychotic Disorder: a systematic review and meta-analysis of associated factors',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7940758/',
        note:
          'Read the background and the findings for how personal recovery is defined as subjective and multidimensional, and which clinical and social factors are associated with it. It supports treating recovery goals as individual rather than as one universal standard.',
      },
    ],
    visual: {
      title: 'Review outcomes in separate domains',
      description:
        'A reading order for an outcome review that keeps symptom measures, function and the goals the person set visible at the same time.',
      steps: [
        'State the goal the person named, in their own words, recorded at the start',
        'Record the symptom measure with the same instrument and conditions as before',
        'Record what the person can now do that they could not do before',
        'Record adverse effects and any cost the person finds unacceptable',
        'Name where the domains disagree, and treat the disagreement as the finding',
        'Ask whether the original goals still fit before agreeing the next plan',
      ],
    },
  },
};
