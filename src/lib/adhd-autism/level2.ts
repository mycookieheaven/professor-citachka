import type {AdhdAutismLesson} from './level1';

/**
 * Level two: the biology and cognition, with the evidence graded honestly.
 *
 * Development, catecholamines, executive function, motivation, prediction, social
 * cognition, sensory processing, the regulation account of attention, coordination
 * and sleep. Each lesson names what is established, what is a strong theory, and what
 * is popular overstatement.
 */
export const adhdAutismLevel2: AdhdAutismLesson[] = [
 {
  id: "11",
  title: "A developing brain, not a broken one",
  explanation: "Objective: by the end of this lesson you should be able to describe the main developmental processes that shape a neurodevelopmental condition, and to explain why a difference in timing matters as much as a difference in structure. The brain builds itself by overproducing connections and then pruning those that are not used, while the pathways that remain become insulated and faster. That sequence depends on experience, and it happens on a schedule that varies between individuals. A condition can arise from differences in how much is pruned, when a critical period closes, or how strongly experience shapes the result, without any injury or lesion being present.",
  example: "Consider two children of the same age. One has more connections than typical in a network and prunes them more slowly, which can support detailed processing and make rapid filtering harder. The other pruned early and heavily, which can support fast decisions and make novel situations more effortful. Neither brain is damaged. Now consider what happens when a child is raised in an environment that provides little predictable input: the same schedule produces a different outcome, which is why development is always an interaction rather than a script.",
  question: "Why does the timing of brain development matter, not only the final structure?",
  answer: "Because periods of pruning and plasticity are windows in which experience has a large and lasting effect",
  distractor: "Because the brain stops developing at eighteen, so anything after that cannot be affected",
  correction: "Development continues well beyond eighteen, though the balance of plasticity shifts. The point about timing is that the same experience has different effects depending on when it arrives, because the circuits being refined at that moment are the ones that will carry it forward. That is why early support can change a trajectory while later support changes what a person can do with the trajectory they have.",
  depth: {
   definitions: "Synaptic pruning is the elimination of unused connections. Myelination is the insulation that speeds transmission. A critical period is a window of heightened plasticity. Experience expectant development requires typical input to proceed; experience dependent development is shaped by individual input.",
   mechanism: "Overproduction followed by pruning allows the environment to select which circuits survive, which is efficient and also risky: if the input is atypical, the selection is atypical. Myelination then fixes the surviving pathways and makes them fast. Differences in either process produce profiles rather than deficits, and the same difference can be an advantage in one environment and a difficulty in another.",
   secondExample: "Consider a child who learns to read late and becomes an avid reader in adulthood. The circuit did not close permanently; it developed on a different schedule with different input. That is why late interventions can still work, and why a pessimistic prognosis given at seven is often wrong.",
   mistake: "The usual errors are treating a developmental difference as damage, assuming a fixed endpoint, and using early difficulty to predict adult capacity. A fourth is ignoring the environment, which is half of every developmental equation.",
   application: "This frames what support can and cannot do: it cannot rewrite the past, and it can change what the present environment asks and provides. That is a hopeful and honest position.",
   summary: "The brain overproduces connections and prunes them on a schedule shaped by experience. Differences in pruning and timing produce profiles, not lesions. Windows of plasticity mean timing matters. Development continues into adulthood.",
  },
  tips: [
   {kind: 'key', text: "Ask what the environment selected for, not only what the person lacks. Development is always an interaction."},
   {kind: 'warning', text: "Do not accept a fixed prognosis given in childhood. Plasticity continues, and the demand profile changes with age."},
   {kind: 'relevance', text: "This is the biology behind the claim that support is not the same as cure."},
  ]
 },
 {
  id: "12",
  title: "Dopamine and noradrenaline: the evidence and its limits",
  explanation: "Objective: by the end of this lesson you should be able to state what the catecholamine account of ADHD claims, what the evidence supports, and which popular version of it overreaches. The most consistent finding is that drugs which increase dopamine and noradrenaline signalling reduce ADHD symptoms, and that the effect is large. That establishes that these systems are involved in the mechanism of treatment. It does not establish that ADHD is a dopamine deficiency, because a treatment working through a system does not prove the system was deficient to begin with. Noradrenaline matters too, and the prefrontal circuits that depend on both are the ones most implicated in regulation.",
  example: "Consider a person with ADHD who responds well to a stimulant and poorly to a non stimulant that acts mainly on noradrenaline. The response says something about which system is doing the work for them, which is clinically useful. It does not tell you their baseline dopamine level, which is not routinely measurable and would not settle the question. Now consider someone who responds to neither: that happens, and a single neurotransmitter story cannot explain it.",
  question: "What does a good response to a stimulant establish about the cause of ADHD?",
  answer: "That dopamine and noradrenaline signalling is involved in the mechanism of the treatment, not that the condition is a simple deficiency",
  distractor: "That the person's dopamine levels were low before treatment, which the response confirms",
  correction: "A treatment response identifies a lever, not a cause. Many conditions respond to drugs acting on systems that are not themselves the primary lesion, and baseline neurotransmitter levels are not measured in practice. Treating the dopamine hypothesis as established fact is one of the most common overstatements in popular accounts of ADHD.",
  depth: {
   definitions: "Dopamine and noradrenaline are catecholamine neurotransmitters. A hypothesis is a proposed mechanism, not a finding. Effect size describes how large a treatment effect is. Reuptake inhibition increases the time a transmitter remains in the synapse.",
   mechanism: "Stimulants increase synaptic catecholamines by blocking reuptake and, for amphetamines, by promoting release. The prefrontal cortex, which supports working memory and inhibition, is sensitive to both. Non stimulants act more selectively, which is why their effect sizes differ and why they take weeks rather than minutes to work.",
   secondExample: "Consider a person whose attention improves on a noradrenaline reuptake inhibitor. That is evidence about their response, and it is enough to guide treatment. It is not evidence that their dopamine system was normal, because the systems interact and the drug is not selective in practice.",
   mistake: "The usual errors are treating a response as proof of cause, assuming everyone with ADHD has the same neurochemistry, and using the dopamine story to imply that medication is the only legitimate treatment.",
   application: "This matters for informed consent: what a drug does and what it proves are different claims. It also matters for self understanding, because a mechanism that sounds tidy can make a heterogeneous condition feel simpler than it is.",
   summary: "Stimulants work by increasing catecholamine signalling, and the effect on symptoms is large. That identifies a mechanism of treatment, not a deficiency. Noradrenaline matters as well, and responses differ between people. A tidy neurotransmitter story overstates what is known.",
  },
  tips: [
   {kind: 'key', text: "Separate the treatment mechanism from the cause. A lever is not an origin story."},
   {kind: 'warning', text: "Do not let a popular dopamine explanation tell you your brain is broken. The evidence does not support that phrasing."},
   {kind: 'relevance', text: "This is the difference between a clinician who says we do not fully know and one who says you have a chemical imbalance. The first is accurate."},
  ]
 },
 {
  id: "13",
  title: "Executive function: a useful model with real limits",
  explanation: "Objective: by the end of this lesson you should be able to list the main executive functions, explain the model's appeal, and state the two findings that limit it. Executive function is an umbrella for the processes that hold a goal in mind and act on it: working memory, inhibition, planning, shifting between tasks and monitoring performance. The model is attractive because it explains why a person can understand a task and still fail to start it. The limits are equally important: executive deficits are not universal in ADHD, and they are not specific to it, appearing in autism, depression, anxiety and ordinary fatigue.",
  example: "Consider two adults with ADHD. The first performs normally on every executive test and cannot manage a household. The second performs poorly on the tests and manages a demanding job with extensive scaffolding. Test performance and daily function diverge, which is why a neuropsychological score cannot substitute for a history of real life. Now consider an adult with depression who performs poorly on the same tests. The profile looks similar while the cause and the treatment are different.",
  question: "Why is executive dysfunction not sufficient to diagnose ADHD?",
  answer: "Because it is neither universal in ADHD nor specific to it, appearing in many conditions and in ordinary fatigue",
  distractor: "Because executive function cannot be measured reliably in adults, so the tests are meaningless",
  correction: "The tests measure something real and repeatable; the problem is interpretation. A poor score does not locate a cause, and a good score does not exclude the condition. That is why the diagnosis rests on history and impairment rather than on a single test profile.",
  depth: {
   definitions: "Working memory holds information briefly for use. Inhibition suppresses an automatic response. Cognitive flexibility is shifting between rules or tasks. Planning sequences actions toward a goal. These are latent constructs inferred from task performance, not directly observed entities.",
   mechanism: "Prefrontal circuits support these processes and depend on catecholamine signalling, which is why they are plausible targets. But performance also depends on motivation, sleep, anxiety and strategy, so a test score is a summary of many influences. That is why the correlation between test scores and daily function is moderate at best.",
   secondExample: "Consider a student who fails an exam and functions well in a kitchen. The exam demands sustained inhibition and working memory with no external structure; the kitchen provides immediate feedback and a physical sequence. Same person, different demand profile. The executive account predicts the difference, and the diagnosis should be based on the pattern rather than on one setting.",
   mistake: "The usual errors are treating a test score as a diagnosis, assuming every difficulty is executive, and using the label to excuse rather than to support. A fourth is ignoring sleep and anxiety, which mimic the profile closely.",
   application: "This shapes how to request assessment and how to design support: externalise the function rather than trying to strengthen it. A checklist, a timer and a body double are executive supports, and they work whether or not a test score is abnormal.",
   summary: "Executive function covers working memory, inhibition, planning and flexibility. It explains some of the difficulty but is not universal or specific. Tests and daily life diverge. Support works by externalising the function.",
  },
  tips: [
   {kind: 'key', text: "Do not wait for a poor test score to justify a checklist or a timer. Support follows the difficulty, not the number."},
   {kind: 'warning', text: "Poor executive scores in depression or anxiety are common. A profile is not a diagnosis."},
   {kind: 'relevance', text: "This is why the scaffolding you build for yourself is legitimate treatment, not cheating."},
  ]
 },
 {
  id: "14",
  title: "Reward, delay and motivation",
  explanation: "Objective: by the end of this lesson you should be able to explain the delay aversion account of ADHD, compare it with the executive account, and describe what it implies for how tasks are arranged. One influential explanation is that the difficulty is not with attention itself but with waiting: when a reward is distant, or a task is boring, the value of continuing falls faster than it does for other people. That produces behaviour that looks like a failure of will and is better described as a difference in how delay is experienced. The executive account and the motivation account are not rivals; each explains different observations.",
  example: "Consider two versions of the same task. In the first, the person must work for forty minutes with no feedback. In the second, the same work is split into eight five minute blocks with visible progress. The second is completed and the first is not. Nothing changed in the person's capacity; the delay to reward changed. Now consider a person who can concentrate for hours on something they chose and cannot start something they were assigned. That is the same mechanism observed from the outside.",
  question: "What does the delay aversion account predict about task design?",
  answer: "That shortening the delay to feedback and making progress visible will improve performance more than instructions to try harder",
  distractor: "That people with ADHD cannot experience reward, so motivation based approaches are pointless",
  correction: "The account claims the opposite: reward matters, but its value decays steeply with delay. That is why immediate, frequent and visible consequences work. Saying a person cannot be motivated is both inaccurate and unhelpful, and it usually comes from trying to motivate with distant rewards.",
  depth: {
   definitions: "Delay aversion is the tendency to prefer a smaller immediate reward over a larger delayed one. Temporal discounting is the rate at which future value falls. Reinforcement is a consequence that increases a behaviour. Task decomposition breaks work into shorter units.",
   mechanism: "If the subjective value of a reward falls faster with delay, then a task with a distant payoff is experienced as less worth doing, which changes choice and persistence rather than ability. That is why deadlines, visible progress and immediate feedback are powerful, and why vague long term goals are not.",
   secondExample: "Consider a person who cleans the kitchen at midnight before guests arrive but cannot tidy for ten minutes on a Tuesday. The deadline creates a proximate reward and a salient consequence. The capacity was always there; the incentive structure was not.",
   mistake: "The usual errors are calling the pattern laziness, assuming only interesting work is possible, and building plans that depend on distant rewards. A fourth is treating a preference for immediate reward as a moral failing.",
   application: "This is the basis of most practical ADHD strategy: shorten feedback loops, make progress visible, pair tasks with something immediate, and use deadlines deliberately. It also explains why shame based motivation works briefly and then fails.",
   summary: "Delay aversion explains difficulty with distant rewards more than with attention itself. Subjective value falls faster with delay, which changes choice and persistence. Task design that shortens feedback improves performance. The executive and motivation accounts are complementary.",
  },
  tips: [
   {kind: 'key', text: "If a task keeps failing, shorten the loop before questioning your character. Eight short blocks beat one long intention."},
   {kind: 'warning', text: "Shame is a fast motivator and a poor one. It produces a burst and then avoidance."},
   {kind: 'relevance', text: "Every study plan you build should have visible progress, because your reward system responds to it."},
  ]
 },
 {
  id: "15",
  title: "Autism and prediction: a strong theory, carefully stated",
  explanation: "Objective: by the end of this lesson you should be able to describe the predictive processing account of autism, state what it explains well, and identify where it becomes speculation. One influential theory holds that autistic brains weight incoming sensory evidence more heavily and prior expectation less heavily than typical brains do. If the world is less predictable, then sameness and routine become reassuring rather than rigid, and unexpected change is genuinely disruptive rather than merely annoying. The account explains sensory sensitivity, preference for predictability and difficulty with rapid social inference in one framework.",
  example: "Consider a person who needs the same route to work. Under a deficit account, this is rigidity. Under a prediction account, the route is the only part of the day whose sequence is known, and it costs nothing to keep it. Now consider a small change, such as a meeting moved to a different room. For a typical colleague the cost is a minute of adjustment; for a person whose environment is already unpredictable, the cost can be the rest of the day. Same event, different prediction load.",
  question: "What does the predictive processing account explain about preference for sameness?",
  answer: "That routine reduces the prediction error a person has to absorb, so sameness is a way of managing an environment that feels less predictable",
  distractor: "That autistic people are incapable of change and require a fixed routine to function at all",
  correction: "The account explains a gradient, not an incapacity. Most autistic people can cope with change when it is signalled, explained and given time; the difficulty is with unannounced change and with the cumulative load of many small ones. Treating the preference as absolute leads to over-protection, which is its own harm.",
  depth: {
   definitions: "Predictive processing is a framework in which the brain continuously predicts input and updates on error. Prediction error is the mismatch between expectation and evidence. Sensory gating is the filtering of irrelevant input. A prior is an expectation carried into a situation.",
   mechanism: "If prior expectations are weighted less, each new input carries more weight, which makes the world noisier and more effortful to model. That would produce heightened sensitivity, a preference for controlled environments and difficulty with fast social inference, since social situations are prediction dense. The theory is powerful and incomplete, which is the honest state of the field.",
   secondExample: "Consider a person who is fine in a familiar supermarket and overwhelmed in a new one. The items are the same; the layout is not. Under the prediction account, the cost is rebuilding a model of the space while also managing noise and people. Under a rigidity account, the person simply dislikes novelty, which explains less.",
   mistake: "The usual errors are treating a theory as established fact, using it to justify refusing all change, and treating sensory differences as attention seeking. A fourth is assuming one account explains every autistic person.",
   application: "This changes how to prepare a person for change: preview it, describe the sequence, allow recovery time, and do not spring surprises. It also explains why an apparently small disruption can have a large effect.",
   summary: "Predictive processing suggests heavier weighting of sensory evidence and lighter weighting of prior expectation. That explains sensory sensitivity, preference for routine and difficulty with fast social inference. It is a strong theory, not a settled fact. Signalled change is manageable; unannounced change is expensive.",
  },
  tips: [
   {kind: 'key', text: "Prepare the sequence, not just the event. Knowing what will happen next is the accommodation."},
   {kind: 'warning', text: "Do not turn a theory into an absolute rule about what an autistic person can tolerate."},
   {kind: 'relevance', text: "This is why a five minute warning is not a courtesy but a functional support."},
  ]
 },
 {
  id: "16",
  title: "The double empathy problem",
  explanation: "Objective: by the end of this lesson you should be able to explain the double empathy problem, contrast it with the deficit account of social difficulty, and describe what the evidence shows about communication between autistic and non autistic people. The deficit account says social difficulty is a lack of empathy in the autistic person. The double empathy account says difficulty is mutual: two people with different communication styles misunderstand each other at both ends. The empirical prediction is testable, and the studies that test it find that autistic people understand other autistic people about as well as non autistic people understand each other, while mixed pairs do worse.",
  example: "Consider an autistic person who gives a long detailed answer to a question. A non autistic listener reads this as lecturing and loses interest. The speaker reads the listener's polite nodding as engagement. Both misread the other, and each concludes the other is the problem. Now put two autistic people in the same conversation and the exchange is rated as comfortable by both. Nothing about either person changed; the pairing did.",
  question: "What is the central claim of the double empathy problem?",
  answer: "That misunderstanding between autistic and non autistic people is mutual, arising from different communication styles rather than from a deficit in one party",
  distractor: "That autistic people have superior empathy and non autistic people are the ones who lack it",
  correction: "Reversing the deficit is not the claim, and it is not supported. The claim is symmetry: both parties have to work to bridge a gap, and both can fail. That matters practically because it moves the target from fixing the autistic person to improving the bridge.",
  depth: {
   definitions: "Cognitive empathy is inferring what another person thinks. Affective empathy is sharing their feeling. The double empathy problem describes mutual misunderstanding across different styles. A deficit model locates the problem in one person.",
   mechanism: "Communication depends on shared expectations about pace, detail, turn taking and what is left unsaid. Where those expectations differ, both parties experience the other as odd, and both apply a theory of the other's mind that is wrong. Because the majority style is treated as the standard, only one party gets labelled.",
   secondExample: "Consider a job interview. The interviewer values brevity and eye contact; the candidate values completeness and finds eye contact distracting. Both leave thinking the other was strange. The hiring decision then treats the mismatch as a property of the candidate, which is the practical cost of the model being wrong.",
   mistake: "The usual errors are assuming autistic people lack empathy, assuming non autistic people are the problem, and using the concept to avoid teaching social skills that are genuinely useful. A fourth is treating one study as the final word.",
   application: "This reframes social difficulty as a two way problem, which changes what support should aim at: understanding the mismatch, choosing environments, and learning to translate in both directions rather than only one.",
   summary: "The double empathy problem says misunderstanding is mutual between different communication styles. Evidence from mixed and matched pairs supports it. Neither side lacks empathy. The practical implication is to bridge rather than to fix one party.",
  },
  tips: [
   {kind: 'key', text: "When a conversation goes wrong with someone unlike you, assume two mismatched models rather than one broken person."},
   {kind: 'warning', text: "Do not use the concept to refuse all social learning. Translation skills help, and they are not the same as masking."},
   {kind: 'relevance', text: "This is the most useful idea for understanding years of social friction that were blamed on you."},
  ]
 },
 {
  id: "17",
  title: "Sensory processing and interoception",
  explanation: "Objective: by the end of this lesson you should be able to describe hyper and hypo responsiveness, explain interoception, and design an environment that accounts for both. Sensory processing is how the nervous system takes in and filters light, sound, touch, smell, taste, movement and internal signals. In autistic and ADHD profiles it is often atypical, and the direction of the difference varies by sense and by day. Hyper responsiveness means ordinary input is experienced as too much; hypo responsiveness means input is missed until it is intense. Interoception, the sense of internal state such as hunger, heartbeat or bladder, is also commonly atypical.",
  example: "Consider two people in the same supermarket. The first is overwhelmed by fluorescent hum, trolley noise and bright packaging, and cannot think. The second seeks the same environment and finds it alerting. One needs ear defenders and a shorter trip; the other needs music and movement. A single sensory policy for the store fails one of them. Now add a third dimension: neither notices hunger until they are shaky, because interoception is quiet.",
  question: "Why is a single sensory accommodation insufficient?",
  answer: "Because sensitivity can be heightened in one sense and reduced in another, so the direction and the sense both differ between people",
  distractor: "Because sensory differences are a matter of preference rather than neurology, so any accommodation is arbitrary",
  correction: "The differences are neurological and measurable, and they are not uniform. A quiet room helps one person and distresses another who needs sound to concentrate. That is why sensory support has to be individualised and revisable, and why a blanket policy can be actively harmful.",
  depth: {
   definitions: "Hyper responsiveness is heightened reaction to input. Hypo responsiveness is reduced reaction. Interoception is perception of internal bodily state. Sensory seeking is the pursuit of intense input. Sensory overload is the state in which processing capacity is exceeded.",
   mechanism: "Filtering determines how much of the incoming signal reaches awareness. When filtering is reduced, background noise competes with speech; when it is increased, important signals are missed. Interoceptive differences mean hunger, pain and fatigue may not register until they are severe, which is why a person can appear to ignore their body and then collapse.",
   secondExample: "Consider a child who chews clothing and runs rather than walks. Read as poor behaviour, it is sensory seeking that regulates arousal. Provide safe alternatives and the behaviour reduces without any discipline. Read as defiance, it escalates. The interpretation decides the intervention.",
   mistake: "The usual errors are assuming sensory differences are preferences, applying one accommodation to everyone, and missing interoceptive problems such as not noticing pain. A fourth is treating a meltdown as a tantrum.",
   application: "This is the most practical lesson in the course for daily life: identify the senses, note the direction, adjust the environment, and use aids without apology. It also matters in clinical settings, where waiting rooms are often the least tolerable environment available.",
   summary: "Sensory processing varies by sense and direction. Hyper and hypo responsiveness can coexist with atypical interoception. One accommodation does not fit all. Overload is a capacity problem, not a behaviour problem.",
  },
  tips: [
   {kind: 'key', text: "Map each sense separately and record the direction. The map is more useful than a diagnosis."},
   {kind: 'warning', text: "Do not read a sensory meltdown as defiance. The capacity is gone; consequences will not restore it."},
   {kind: 'relevance', text: "Ear defenders and sunglasses are medical equipment for some people, not a style choice."},
  ]
 },
 {
  id: "18",
  title: "Attention is regulation, not absence",
  explanation: "Objective: by the end of this lesson you should be able to explain why sustained focus on an engaging task is compatible with an ADHD diagnosis, and to describe the two patterns that surprise people most: hyperfocus and difficulty disengaging. Attention is not a quantity that a person has more or less of. It is a system that allocates resources, and in ADHD the allocation is less responsive to instruction and more responsive to interest, novelty and immediate consequence. That produces both the inability to start a dull task and the inability to stop an engaging one.",
  example: "Consider a person who misses a train while reading. The same person cannot read a two page form. The first is hyperfocus, in which attention is locked and time disappears; the second is the failure to initiate, in which the task offers nothing to lock onto. Both are regulation problems, and both are consistent with the same diagnosis. Calling the first evidence against ADHD mistakes abundance for control.",
  question: "Why is hyperfocus consistent with ADHD?",
  answer: "Because the difficulty is in regulating attention rather than in the amount available, so both inability to start and inability to stop are expected",
  distractor: "Because hyperfocus proves the person can concentrate, which means the diagnosis was wrong",
  correction: "Control is the issue, not capacity. Hyperfocus is often involuntary, poorly timed and hard to exit, and people describe it as being unable to stop rather than choosing to continue. That is a regulation failure in the opposite direction, and it produces its own costs: missed meals, lost hours, neglected obligations.",
  depth: {
   definitions: "Sustained attention is maintaining focus over time. Hyperfocus is intense, prolonged engagement with impaired awareness of time. Task initiation is beginning a task without external pressure. Set shifting is moving between tasks.",
   mechanism: "Attention allocation depends on salience, interest and consequences, which is why immediate feedback and novelty recruit it. When those are absent, the system does not respond to intention alone. When they are present, the system can lock in and resist interruption, because disengagement requires the same regulatory capacity that initiation does.",
   secondExample: "Consider two students revising. One cannot begin until the night before, then works through the night. The other begins early and cannot stop, neglecting food and sleep. Both are dysregulated, and both are graded by the same exam. The second is often praised, which hides the cost.",
   mistake: "The usual errors are treating focus as proof of ability, treating inability to start as laziness, and praising hyperfocus without noticing its costs. A fourth is designing support that assumes attention can be instructed.",
   application: "This reframes planning: build external triggers for starting, and external interruptions for stopping. A timer serves both directions, which is why it is the most useful single tool in the course.",
   summary: "Attention is allocated rather than possessed, and in ADHD the allocation responds to interest and consequence rather than instruction. Hyperfocus and failure to start are the same regulation problem. Both have costs. Timers work in both directions.",
  },
  tips: [
   {kind: 'key', text: "Use one timer to start and another to stop. The same tool fixes both failures."},
   {kind: 'warning', text: "Praise for hyperfocus can reinforce a pattern that costs sleep and health."},
   {kind: 'relevance', text: "If you can read for six hours and cannot fill a form, nothing is wrong with your diagnosis."},
  ]
 },
 {
  id: "19",
  title: "Coordination, movement and dyspraxia",
  explanation: "Objective: by the end of this lesson you should be able to describe developmental coordination disorder, explain its frequent co-occurrence with ADHD and autism, and identify when a movement difficulty deserves its own assessment. Developmental coordination disorder, often called dyspraxia, is a persistent difficulty with motor coordination that affects daily activities and is not explained by another condition. It commonly co-occurs with both ADHD and autism, and it is frequently missed because the focus falls on behaviour and attention.",
  example: "Consider a child who is clumsy, slow to dress, avoids ball games and has handwriting that is painful to produce. Read as attention, the child is told to try harder. Read as coordination, the child receives a keyboard, adapted scissors and occupational therapy. The second reading changes school life and self esteem. Now consider an adult who avoids driving and has never been able to tie a tie neatly, and who has been called careless for twenty years.",
  question: "What distinguishes developmental coordination disorder from ordinary clumsiness?",
  answer: "A persistent difficulty with motor coordination that interferes with daily activities and is not better explained by another condition",
  distractor: "Below average performance in sport, which is the defining feature of dyspraxia",
  correction: "Sport is one context among many, and many people with coordination difficulties avoid sport precisely because it is the most exposing setting. The criteria concern daily activities, persistence and interference, not athletic ranking. That is why handwriting, dressing, driving and using tools often reveal more than a games lesson.",
  depth: {
   definitions: "Developmental coordination disorder is a persistent motor coordination difficulty affecting daily life. Dyspraxia is a related term often used interchangeably. Motor planning is organising a sequence of movements. Fine motor control concerns small precise movements.",
   mechanism: "Coordination depends on integrating sensory feedback with a motor plan and adjusting in real time. Differences in that integration produce awkward or effortful movement, which becomes more visible under time pressure and in novel tasks. Effortful movement costs attention, so a coordination difficulty can look like inattention in a classroom.",
   secondExample: "Consider a student whose handwriting is slow and painful. They spend so much attention on forming letters that they cannot follow the lesson. The attention problem is a consequence of the motor demand. Providing a keyboard frees the attention, which is why assessing both is sometimes the whole intervention.",
   mistake: "The usual errors are dismissing coordination as clumsiness, attributing the resulting inattention to ADHD alone, and ignoring the effort cost. A fourth is assuming handwriting difficulty is a motivation problem.",
   application: "This matters for school accommodations, for driving assessment, and for understanding why some tasks exhaust you. Occupational therapy assessment is the usual route, and a keyboard is often the cheapest effective support.",
   summary: "Developmental coordination disorder is persistent motor difficulty affecting daily life and commonly co-occurs with ADHD and autism. It is often missed and often mistaken for inattention. Effortful movement consumes attention. Accommodation, not exhortation, is the response.",
  },
  tips: [
   {kind: 'key', text: "If handwriting or dressing is effortful, ask for a coordination assessment, not more practice."},
   {kind: 'warning', text: "Clumsiness that costs attention all day is not a minor issue. It is a functional impairment."},
   {kind: 'relevance', text: "A keyboard is a reasonable adjustment, not a concession to laziness."},
  ]
 },
 {
  id: "20",
  title: "Sleep: the problem that makes everything else worse",
  explanation: "Objective: by the end of this lesson you should be able to describe the sleep patterns common in ADHD and autism, explain why sleep loss mimics and worsens both conditions, and name the interventions with the best evidence. Sleep problems are extremely common in both conditions and are not merely a consequence of symptoms; they are a contributor. In ADHD, the circadian rhythm tends to run late, and sleep onset is delayed. In autism, insomnia is common and is often driven by difficulty winding down, sensory sensitivity or anxiety. Poor sleep then worsens attention, emotional regulation and sensory tolerance, producing a loop that looks like a worsening condition.",
  example: "Consider a child described as worse every term. The assessment finds no change in symptoms but a bedtime that drifted two hours later. Restoring a consistent wake time and dim light in the evening improves attention within two weeks, and the term is manageable. Now consider an adult who uses screens until two in the morning and reports that their medication stopped working. The medication did not change; the sleep did.",
  question: "Why should sleep be assessed before concluding that a condition has worsened?",
  answer: "Because sleep loss produces the same profile of inattention, irritability and sensory intolerance, and it is treatable",
  distractor: "Because sleep problems are a side effect of medication and resolve when the dose is reduced",
  correction: "Medication can affect sleep, but sleep problems occur in unmedicated people at high rates and are often primary. Assuming they are a side effect can lead to stopping an effective treatment instead of treating the sleep. Assessment before attribution is the rule.",
  depth: {
   definitions: "Circadian rhythm is the internal clock regulating sleep timing. Insomnia is difficulty initiating or maintaining sleep. Sleep hygiene is the set of behaviours that support sleep. Melatonin is a hormone that signals biological night.",
   mechanism: "Light exposure in the evening delays the clock, and a delayed clock makes an early school or work start a chronic sleep restriction. In autism, difficulty with transitions and sensory sensitivity can make the bedroom aversive. Both mechanisms respond to behavioural intervention before medication, which is why guidelines put behaviour first.",
   secondExample: "Consider a family who moved bedtime later to reduce conflict. Conflict fell and sleep debt rose, with school performance declining over a month. Moving the wake time earlier first, keeping it fixed at weekends, and dimming lights in the evening restored the rhythm, and bedtime compliance followed.",
   mistake: "The usual errors are treating sleep as a medication side effect by default, extending bedtime to reduce conflict, and using screens as the wind down. A fourth is ignoring sleep disordered breathing, which mimics ADHD and is treatable.",
   application: "This is the highest yield intervention in the course. Fix the wake time, control light, protect the wind down, and ask about snoring and breathing. Sleep is the foundation on which every other support rests.",
   summary: "Sleep problems are common and causal, not merely secondary. A delayed clock and sensory driven insomnia are the main patterns. Sleep loss mimics and worsens both conditions. Behavioural treatment comes before medication, and breathing must be checked.",
  },
  tips: [
   {kind: 'key', text: "Fix the wake time before the bedtime. The clock is set by the morning, not the evening."},
   {kind: 'warning', text: "Do not accept chronic sleep debt as part of the condition. It is a treatable contributor."},
   {kind: 'relevance', text: "If everything got worse this term, check the sleep before changing anything else."},
  ]
 },
];
