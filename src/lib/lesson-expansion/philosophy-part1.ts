import type {LessonExpansion} from '../lesson-expansion';

/**
 * Philosophy lessons 11 to 35, the first level of the subject. Each expansion keeps the
 * claim the short lesson already made and keeps its terminology, so the quiz stub gains
 * the teaching around it instead of becoming a different lesson. Contested questions are
 * left contested: where philosophers disagree, the reader is told what each side owes
 * rather than which side has won.
 */
export const subject = 'philosophy';

export const expansions: Record<string, LessonExpansion> = {
  '11': {
    explanation: "Consequentialism evaluates actions, rules and policies by their outcomes rather than by the intentions behind them or by the kind of act they are. That single sentence names a family of positions rather than one position, and it becomes usable only when three questions are answered. The first is whose welfare counts: the agent alone, some restricted group such as the citizens of one state, or every being capable of suffering and flourishing. The second is what counts as welfare: pleasure and pain, preference satisfaction, or a richer account of flourishing that includes knowledge, friendship and agency. The third is how uncertainty is handled, since consequences lie in the future and are known only as probabilities. A theory that ranks outcomes but says nothing about risk will license reckless action whenever the best case is attractive. The most common working form of the view is therefore expected-consequentialist: an option is assessed by the welfare it can be expected to produce, with each possible outcome weighted by its probability. Note what this framework does and does not do. It supplies a definite comparison between options, and it refuses to treat the identity of the affected person as morally decisive by itself. It does not yet say which measure of welfare is correct, and it does not say whether gains to many may be bought with losses to a few who receive nothing.",
    example: "A city considers a traffic policy that will shorten commuting for two hundred thousand drivers while raising accident risk sharply for residents of one street that becomes a through route. A bare beneficiary count reports two hundred thousand gains and no losses at all. Add magnitude: the drivers save perhaps four minutes each, while the residents face a small but real increase in the chance of injury. Add distribution: the four minutes are spread thinly over many people, and the injuries fall on a few who did not choose the risk. A consequentialist working with expected welfare now has a real comparison to make, and it can go either way depending on the numbers and on whether a risk of serious harm weighs more heavily than a short delay. Nothing in the framework has settled the answer yet. The number of people helped is information, not a verdict, and a policy is not justified merely by repeating that it benefits the majority. The remaining question is the one the stub pressed: what magnitude and what spread the bare count left out.",
    depth: {
      definitions: "Consequentialism is the family of views that rank actions, rules and policies by their outcomes. Welfare is whatever makes a life go better for the being who lives it. A beneficiary is anyone whose welfare improves under the option chosen. Expected welfare weights each possible outcome by its probability. Distribution concerns how benefits and harms are spread across persons, as distinct from how large their total is.",
      mechanism: "The framework runs in two stages. First, describe each available option by the outcomes it might produce and the probability of each. Second, score those outcomes by a welfare measure and aggregate the scores. Disagreement enters at both stages, because a hedonist and a preference theorist score the same outcome differently, and a totalist and a prioritarian aggregate identical scores differently. Because the stages are separate, an argument that moves straight from a total to a policy recommendation has usually skipped the specification that made the total meaningful.",
      secondExample: "Two clinics with the same budget treat the same number of patients. In the first, every patient gains a small improvement. In the second, a few patients are restored to full health and the rest receive nothing. A summing view may favour either one depending on how improvement is scaled, while a view that gives priority to the worst off will favour the second only if the untreated patients end up worse off than anyone in the first. Same count of beneficiaries, different verdict.",
      mistake: "The recurring error is to treat the phrase greatest good for the greatest number as a complete standard. It leaves open how good is measured, whether the number of people is a consideration separate from the sum, and what may be done to those who lose. A second error runs the other way: assuming that any appeal to rules or rights has abandoned consequentialism, when rule-consequentialist positions assess rules precisely by their outcomes.",
      application: "Take a decision you actually face with several options. Write the options across the top of a page and the affected groups down the side. In each cell put the sign, size and rough probability of the effect. Then write one sentence naming the welfare measure you are using and whether you are summing or prioritizing the worst off. If you cannot write that sentence, you have a preference rather than an assessment.",
      summary: "Consequentialism ranks options by their outcomes, but only after scope, welfare measure and uncertainty are specified. A beneficiary count is an input, never the verdict.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Consequentialism",
        url: "https://plato.stanford.edu/entries/consequentialism/",
        note: "Read the opening sections on what consequentialism is and on which theory of the good it needs, since the entry sets out exactly the three specifications this lesson asks you to make.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Rule Consequentialism",
        url: "https://plato.stanford.edu/entries/consequentialism-rule/",
        note: "Read the statement of the view and the objections for a worked case of a consequentialism that assesses rules rather than individual acts, which is the reply to the charge that consequences must be counted act by act.",
      },
    ],
    visual: {
      title: "Scoring a policy by expected welfare",
      description: "A four-step exercise that turns a bare beneficiary count into a specified consequentialist comparison.",
      steps: [
        "List the affected groups down one column and put a rough number of people against each.",
        "For each group write the sign and size of the change, then multiply by your estimate of the probability that it occurs.",
        "Write the welfare measure you are using in one sentence, and say whether the worst off get priority over a simple sum.",
        "Compare two options on the same page and record which assumptions would have to change for the ranking to reverse.",
      ],
    },
  },
  '12': {
    explanation: "Deontological approaches hold that some duties, rights and prohibitions constrain how outcomes may be pursued. On such a view an outcome that is good on balance does not by itself make every route to it permissible, because a promise, a confidence or a person's consent marks a boundary the agent may not cross merely because crossing it would produce more good overall. Two things follow at once. First, constraints are not absolute by definition, so a theory owes an account of their scope, of whether they admit exceptions, and of who is bound by them. Second, duties collide. Truthtelling, confidentiality and the prevention of harm can pull in different directions in the same situation, and a deontological theory must say how conflicts are resolved or ranked. A theory that answers by declaring its favourite duty always overriding has stopped arguing. The live disagreements are internal to the family: whether constraints are absolute or prima facie, whether they rest on respect for persons, on the structure of agency, or on practices of holding one another to account, and how far consequences may be considered within a constraint rather than instead of one.",
    example: "Consider a study that could yield a treatment for a serious disease, and a design that requires telling participants the trial tests a harmless vitamin when in fact it withholds a medicine they need. A count of outcomes alone might favour the deception, since many patients benefit later and few are harmed now. Respect for persons as a constraint changes the shape of the reasoning. It says that participation must be secured on an accurate account of what is being done, so the deception is not a cost to be weighed against benefits but a defect in the transaction itself. Notice what the constraint does not do. It does not forbid the research. It forbids one way of recruiting for it, and it pushes the designer toward disclosure, toward consent, or toward a design that does not need the misdirection. Someone who replies that the deception is small and the disease is large has not answered the constraint; they have restated the outcome they wish to weigh. Whether that restatement is decisive is precisely the question at issue between the two families.",
    depth: {
      definitions: "A duty is a requirement on action. A constraint restricts how an agent may pursue a goal, so that some means are excluded even when they would improve the outcome. A right is a claim that others must respect, held by a person or a group. Prima facie means binding unless overridden by a stronger duty in the case at hand, while absolute means admitting no exception. Respect for persons is the most commonly offered ground for constraints.",
      mechanism: "A constraint works as a filter rather than as a weight. An outcome-based calculus ranks options by their total result, whereas a constraint removes some options from consideration before any ranking begins. That is why the two families can agree about every fact in a case and still differ about the act, since no amount of benefit reaches the excluded option. The filter can be defeated by another filter, which is where conflicts of duty appear, or by a threshold of catastrophe that many versions allow. Both qualifications need argument, and the argument concerns scope and stringency.",
      secondExample: "A journalist knows a source's identity and also knows that revealing it would end the prosecution of an innocent person. A conflict-of-duties account asks which duty is stronger here and why, rather than counting readers gained by publication. A threshold account asks instead whether the harm reaches the level at which the constraint yields. Either way the reasoning proceeds by examining the duties themselves, not by converting them into units of welfare and adding them up.",
      mistake: "Do not treat deontology as the view that consequences do not matter, which almost no version holds, or as the view that rules exist without reasons behind them. The family is defined by the claim that some considerations constrain rather than enter the sum, not by indifference to harm. Equally, do not call a constraint absolute merely because someone states it firmly, nor deny that a constraint is real because someone else can imagine an emergency in which it yields.",
      application: "List the options available to you in a decision and mark each one that would break a promise, use a person without consent, or violate a confidence. Set those aside and write why they are excluded, as distinct from what they would cost. Then ask whether any remaining option crosses a boundary and what that boundary is. Naming the boundary in a sentence, and naming who is bound by it, is most of the work in applying the approach.",
      summary: "Constraints exclude some means regardless of how good the outcome looks. A deontologist owes an account of their scope, their stringency, and what happens when duties clash.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Deontological Ethics",
        url: "https://plato.stanford.edu/entries/ethics-deontological/",
        note: "Read the sections on constraints and on agent-relative permissions, which are the parts that answer the objection that the approach is merely a list of prohibitions without argument.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Kant's Moral Philosophy",
        url: "https://plato.stanford.edu/entries/kant-moral/",
        note: "Read the account of the formula of humanity for the classic argument that persons must be treated as ends, which is the ground many theories of constraint rely on when they forbid using people as means.",
      },
    ],
    visual: {
      title: "Filtering options through a constraint",
      description: "A four-step method for separating excluded means from options that may still be weighed.",
      steps: [
        "Write every option you can see, including the ones you would rather not consider.",
        "Against each, name any duty or right it would cross, and state the boundary in a single sentence.",
        "Remove the options that cross a boundary and record why, separately from what you would gain by choosing them.",
        "For the options that remain, ask whether you can say how a conflict between two duties would be resolved, and note the reason.",
      ],
    },
  },
  '13': {
    explanation: "Virtue ethics examines character and wise action in context rather than starting from acts or from outcomes. A virtue is not merely a habit. A habit is a regularity of behaviour, while a virtue is a settled disposition that involves perceiving which features of a situation matter and acting for appropriate reasons. This is why the same outward act can be an instance of one virtue or of a vice depending on the circumstances and the understanding behind it. Giving money generously and giving it ostentatiously may look identical from outside. The theory therefore needs an account of practical wisdom: the capacity to see what a situation calls for, to notice the relevant particulars that a general rule leaves out, and to hold competing considerations in proportion. Practical wisdom cannot be reduced to a checklist, because a checklist cannot tell you which of its own items applies here or how much weight each carries. The approach also needs habituation, since dispositions are formed by repeated action and by the company one keeps. That, in turn, raises questions the theory must answer rather than assume: whether the standard of the wise person is circular, and how a community's idea of a virtue can be criticized from within.",
    example: "Courage and recklessness are often confused because both involve facing danger. Take two swimmers who enter rough water to help someone caught by a current. The first has judged the current, entered upstream of the swimmer, and kept an exit in view; the second jumps from the highest point, arrives exhausted, and needed rescuing as well. Both acted against real personal risk, so an account that measured virtue by how much danger someone accepted would rank the second higher. The virtuous description depends on the ends and the judgment: the first chose a risk proportionate to a worthwhile end and had some grasp of how it bore on that end, while the second either wanted the rescue or wanted to be seen rescuing. Notice how much of the assessment turns on particulars that no rule states: the water, the distance, the ability of each swimmer, and why each entered. Courage is not the maximum of danger tolerated; it is danger met with judgment about what is worth it.",
    depth: {
      definitions: "A virtue is a settled and stable disposition to act, feel and perceive in a way that is characteristic of a good human life. Practical wisdom is the capacity to perceive what a situation calls for and to deliberate well about it. Recklessness is the pursuit of risk without adequate judgment about the end or the odds. A vice is a disposition that distorts perception, and a mean is the fitting response between excess and deficiency in a particular case.",
      mechanism: "Virtue is trained rather than acquired by instruction alone, because dispositions are formed by repetition and by imitation of people who act well. Repetition alone does not produce virtue, though, which is why the theory insists on reasons and perception. As the character is formed, what the agent notices changes: a person who has practised honesty notices the moments when silence would mislead, while someone without the disposition does not see them at all. This is why the account is particularist about application while making general claims about what a good life is.",
      secondExample: "Two colleagues both decline to sign a false report. The first refuses because exposure and dismissal are likely, the second because the report would misrepresent work a junior colleague did. Outwardly identical, the acts differ in the reason and in what was noticed: one weighed consequences to the self, the other attended to a wrong done to someone else. A virtue account distinguishes them without claiming that the first act was useless or that the second had no costs.",
      mistake: "The common error is to treat virtue as a personality trait one either has or lacks, so that the ethics becomes a matter of admiration rather than of judgment. Another is to read the doctrine of the mean as advice to be moderate in everything, which would make the theory indifferent between serious and trivial matters. A third is to suppose that because virtues are context sensitive, no general criticism of a character is possible; the theory keeps the general standard, the wise person, precisely so that criticism can be made against it.",
      application: "Take a recent choice and write down what you noticed first, what you considered, and what you actually wanted. Then ask which features of the situation a person with practical wisdom would have seen and whether you saw them at the time. Finally, ask whether the reason you acted on was the one you would give if asked. The gap between the three answers is where the work of character lies, and it is visible without any theory of the good life being settled.",
      summary: "Virtue is a disposition to perceive and to act for reasons, so courage differs from recklessness by judgment about ends and proportionate risk rather than by quantity of danger.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Virtue Ethics",
        url: "https://plato.stanford.edu/entries/ethics-virtue/",
        note: "Read the sections on the definition of virtue and on practical wisdom, then the objections section, which states the circularity charge clearly enough that you can judge how well the theory answers it.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Aristotle's Ethics",
        url: "https://plato.stanford.edu/entries/aristotle-ethics/",
        note: "Read the treatment of the mean and of habituation for the original account of how character is formed and why the virtuous person's perception, not a rule, settles what to do.",
      },
    ],
    visual: {
      title: "Analysing one action for judgment",
      description: "A four-step reading that separates the outward act from the perception and reason behind it.",
      steps: [
        "Describe the action without any evaluative words, so that only what an observer could see remains.",
        "Write what the agent noticed in the situation and what the agent did not appear to notice.",
        "State the reason the agent acted on, then the reason they would give if asked, and compare the two.",
        "Ask what a person with practical wisdom would have seen here, and record whether the risk was proportionate to the end.",
      ],
    },
  },
  '14': {
    explanation: "Determinism holds that prior conditions together with the laws of nature fix what happens later, including what people do. The thesis is about how events are produced, not about whether they are predictable in practice, and it says nothing by itself about coercion, manipulation or the feeling of deliberating. Compatibilists argue that some form of freedom worth wanting survives this picture. Their strategy is usually to identify the freedom that matters with something other than the absence of causes: acting from one's own considered reasons, being responsive to reasons and to correction, or having the action flow from a character one endorses. Incompatibilists reply that this redescribes the problem rather than solving it, since on their view no agent who could not have done otherwise has the kind of control that makes praise and blame apt. The incompatibilist family splits again: some accept the consequence and conclude that free will is an illusion, while others reject determinism in order to keep the freedom they take to be real. The plain lesson for a reader is to ask of any argument in this area which control condition it treats as necessary, and to notice that causation and coercion are different ideas.",
    example: "A compatibilist who distinguishes acting from one's considered reasons from acting under coercion is not denying that causes exist in either case. Take a person who hands over money because a colleague has reasoned with them at length about a debt, and a person who hands over money because someone is holding their arm. Both transfers were caused; the second is a case of coercion, the first of deliberation. The compatibilist points out that the difference we care about is not the presence or absence of causes but whether the action flowed through the agent's own assessment of reasons. The case is instructive because the distinction is one the incompatibilist can also accept. The real dispute is whether that flow of reasons is enough, or whether freedom also requires the ability to have done otherwise in exactly the same circumstances.",
    depth: {
      definitions: "Determinism is the thesis that prior states plus laws fix later events. Compatibilism holds that determinism and a substantial kind of free will are compatible. Incompatibilism denies this, dividing into views that free will exists and determinism is false and views that determinism holds and free will is not what we thought. Coercion is interference by another agent that removes effective control, as distinct from an event having a cause.",
      mechanism: "The argument turns on what a control condition must add. If freedom requires only that an action issue from the agent's own reasons and character without external interference, then determinism is irrelevant to it, because a caused action can still be one the agent authored in that sense. If freedom requires that the agent could have done otherwise under identical conditions, then determinism removes it, since identical prior conditions yield the same action. Much of the literature consists of trying to show that one condition is the one we actually value, or that the other is empty.",
      secondExample: "An experienced driver signals before a turn, checks the mirror and slows for a cyclist. A tired passenger, pushed into the wheel, causes the same turn. Nothing about the causal order of the universe distinguishes them, and both movements were determined if determinism is true. The driver acted from reasons and could be praised for care, the passenger did not act at all in the relevant sense. Compatibilists take such cases as the model of the freedom that matters.",
      mistake: "The most common error is the inference that because an action had a cause it was therefore not the agent's, which treats all causation as if it were coercion by another person. The opposite error is to think compatibilism has been refuted once someone names a cause, when the whole point of the position is that causes do not settle the matter. A third error is to assume that determinism is established by science, when it is a philosophical thesis about the completeness of causal explanation.",
      application: "Take an action you performed this week and write two columns: the causes that led to it, and the ways in which it was yours. Then ask which of those entries would disappear if the causes were fully known, and which would remain. Doing this on one action makes the compatibilist proposal concrete, and it also shows what an incompatibilist would have to deny in order to call the action unfree.",
      summary: "Determinism concerns causes, not coercion. Compatibilists locate freedom in acting from one's own reasons, while incompatibilists demand a stronger control condition and argue accordingly.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Free Will",
        url: "https://plato.stanford.edu/entries/freewill/",
        note: "Read the survey of the positions and the section on the consequence argument, since it states the incompatibilist case in the form most compatibilist replies are written against.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Compatibilism",
        url: "https://plato.stanford.edu/entries/compatibilism/",
        note: "Read the opening account of classical compatibilism and the reasons-responsiveness versions for the precise sense in which acting from reasons is offered as the freedom worth having.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Causal Determinism",
        url: "https://plato.stanford.edu/entries/determinism-causal/",
        note: "Read the definitional sections to see why determinism is a thesis about laws and prior states, not about predictability or compulsion, which is where most informal statements of it go wrong.",
      },
    ],
    visual: {
      title: "Two columns for one action",
      description: "A three-step exercise that separates the causal story of an action from the authorship of it.",
      steps: [
        "Choose one ordinary action you performed today and write it as a plain description with no evaluation.",
        "In the first column list the causes you can identify, including habits, reasons, circumstances and other people.",
        "In the second column list the respects in which the action was yours, such as the reasons you endorsed and the alternatives you considered.",
        "Ask which column a compatibilist and an incompatibilist would each treat as decisive, and write one sentence for each answer.",
      ],
    },
  },
  '15': {
    explanation: "Philosophy of mind keeps three questions apart that ordinary talk runs together. The first is mechanistic: which physical processes occur when someone sees, remembers or decides, and how do they produce the behaviour? The second is experiential: what is it like to be the one undergoing the process, and why does any physical process have a subjective character at all? The third is about identity and constitution: is the experience identical with the process, does it supervene on it, or is it something further? Finding a neural correlate answers a question of the first kind, and the answer can be excellent science while leaving the second and third open. Anyone who thinks a signal in the visual cortex settles the metaphysics of experience has confused a correlation with a constitution claim. Equally, anyone who thinks the metaphysical question shows the neuroscience to be beside the point has confused an open explanation with a refutation. The honest state of the discussion is that physicalist identity claims, dualist alternatives, functionalist reductions, panpsychist proposals and deflationary treatments are all defended, and the disagreement is partly about what would count as an explanation of experience.",
    example: "A neural signal accompanies seeing red. That association can guide a great deal of research: which pathways carry the signal, how it varies when the wavelength changes, what happens when the pathway is damaged, and how it differs from the response to green. Each of these is a mechanistic question with a checkable answer. Now ask whether the report that the signal occurs is the same claim as the claim that seeing red feels a certain way. The two sentences are supported by different evidence and can be doubted independently. A person could know the pathway in complete detail and still ask why activity in it is accompanied by any experience. Some philosophers reply that this question mistakes a demand for a further fact for a request to be told the mechanism twice. Whether that reply succeeds is exactly what is disputed.",
    depth: {
      definitions: "A neural correlate is a physical state whose occurrence reliably accompanies a mental state. Subjective character is what it is like to undergo an experience. Physicalism holds that mental states are physical states or are wholly constituted by them. Dualism holds that mental states are not physical. The explanatory gap names the difficulty of deriving facts about experience from physical facts, and functionalism identifies mental states by their causal roles.",
      mechanism: "The correlation constrains theory because it fixes what any account must accommodate: which states accompany which experiences, and which interventions change them. It does not select among the accounts, because several can accommodate the same pattern. Identity theory says the two descriptions pick out one state, dualism says two states travel together, and functionalism says the physical state realizes a role that could in principle be realized otherwise. Distinguishing these requires argument about meaning and modality, not more data of the same kind.",
      secondExample: "A thermometer's expansion and the temperature of the room are lawfully connected, and describing the mechanism of the expansion does not tell you whether the room is warm. Nobody concludes that warmth is a mysterious addition to mercury. Compare that with the case of pain: the discharge of certain fibres and the hurting are described in vocabularies that appear to have nothing in common, and the question is whether the comparison with heat is the right model or a misleading one.",
      mistake: "Two opposite errors recur. The first concludes that because a correlation has been found, the philosophical question is answered, which quietly upgrades an association into an identity claim. The second concludes that because the philosophical question is open, empirical work is irrelevant, which ignores how much any position must accommodate. A third error is to treat the words correlation and cause as interchangeable when describing what a study showed.",
      application: "Read the abstract of a study that reports a brain measure for some mental phenomenon. Write three sentences: what was measured, what the measure was correlated with, and what claim about the nature of the phenomenon the authors actually defend. If the third sentence is missing, note that the study did not make a metaphysical claim, and say what would be needed to make one.",
      summary: "Mechanism, experience and constitution are distinct questions. A neural correlate constrains every theory of mind without selecting one, so an association is not yet a metaphysics.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Consciousness",
        url: "https://plato.stanford.edu/entries/consciousness/",
        note: "Read the survey of the problem of consciousness and the section on neural correlates, which states plainly what such correlates do and do not establish about subjective experience.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Physicalism",
        url: "https://plato.stanford.edu/entries/physicalism/",
        note: "Read the formulations of physicalism and the knowledge and conceivability arguments against it, which are the arguments any claim that experience is fully physical must answer.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Qualia",
        url: "https://plato.stanford.edu/entries/qualia/",
        note: "Read the opening account of qualia and the arguments about inverted and absent experience for a compact map of why the experiential question resists absorption into the mechanistic one.",
      },
    ],
    visual: {
      title: "Three questions for one mental state",
      description: "A four-step table that sorts mechanistic, experiential and metaphysical claims about a single episode.",
      steps: [
        "Describe one experience in plain language, such as seeing a particular red or feeling a particular ache.",
        "In the first row write the mechanistic question and what measurement could answer it.",
        "In the second row write the experiential question and what kind of report would bear on it.",
        "In the third row write what each of identity theory, dualism and functionalism would say about the relation, and mark which of the three your evidence could support.",
      ],
    },
  },
  '16': {
    explanation: "Personal identity asks what makes someone the same person over time, and the answers on offer are criteria of persistence. A bodily criterion says identity follows the continued life of one organism, so the person an hour from now is the same person as you if that organism persists. A psychological criterion says identity follows connectedness of memory, intention, character and belief, so what matters is the overlap of mental life rather than the material. Both criteria answer a question about what makes the later person you, and both must handle cases where the criteria come apart. Fission cases test the psychological view, since a single mental life might branch into two. Bodies and brains swapped between skulls test the bodily view, since each candidate leaves one thing to follow. The disagreement in a transfer case is therefore not about whether memory exists but about whether memory, when moved, carries the person with it. Each view also owes an account of its own puzzles: the bodily view must say how much matter can be replaced, and the psychological view must say how much connectedness is enough.",
    example: "A thought experiment transfers memories to another body. On a psychological criterion the resulting person is you in the sense that matters, because the memories, intentions and dispositions continue, and the original body without them is a living organism that is no longer the one who made those plans. On a bodily criterion the result is a different person, since the organism that is you did not go anywhere, and the transferred memories are a remarkable copy. Notice that both answers use the same facts. The psychological theorist need not deny that the original organism persists, and the bodily theorist need not deny that the memories exist and are sincerely reported. They disagree about which continuity is the criterion of identity, and the case is a probe whose purpose is to expose that difference rather than to settle it. A third possibility, that identity is not what matters and continuity of mental life is, is also on the table.",
    depth: {
      definitions: "A criterion of persistence is a condition that must hold for a person at one time to be the same person at another. Psychological continuity is connectedness of memory, intention, character and belief across time. Bodily continuity is persistence of the same living organism. Numerical identity is being one and the same thing, as distinct from being exactly similar, which is qualitative identity.",
      mechanism: "Thought experiments function as consistency tests. A criterion plus a description of a case yields an implication, and the reader checks whether the implication is acceptable. If a psychological criterion implies that two simultaneous successors are both you, and only one thing can be numerically identical with you, then either the criterion needs restriction or identity is not what the case should be measuring. This is how the puzzles do their work, by locating the commitment that has to be revised.",
      secondExample: "Consider waking from sleep and from general anaesthesia. Ordinary life assumes continuity through intervals in which no memories are formed, which favours a criterion that does not require uninterrupted memory. Compare a gradual replacement of the material of a body over years with a single sudden swap. The gradual case poses no obvious problem for either view, while the sudden case divides them sharply, which shows that the criteria are not separated by ordinary survival but only by unusual cases.",
      mistake: "The recurring error is to think a thought experiment settles a criterion by intuition, when its real work is to display what a criterion commits you to. Another is to confuse qualitative similarity with numerical identity, so that a perfect copy is described as the same person because nothing about it differs. A third is to assume the dispute is merely verbal, though the two views have different consequences in medicine and in the assignment of responsibility.",
      application: "Write down what you would want preserved for the person tomorrow to be you: the same organism, the same memories, the same projects, or the same character. Then describe one case in which those requirements come apart and say which you would give up first. The answer states your working criterion, and the case shows what living with that criterion costs.",
      summary: "Personal identity is a claim about what persists, so bodily and psychological accounts can agree on every fact in a transfer case and still disagree about who survived.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Personal Identity",
        url: "https://plato.stanford.edu/entries/identity-personal/",
        note: "Read the sections on the psychological and bodily criteria and the discussion of what practical questions about prudence and responsibility turn on the answer to the metaphysical one.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Identity",
        url: "https://plato.stanford.edu/entries/identity/",
        note: "Read the opening discussion of numerical versus qualitative identity, which supplies the vocabulary needed to state precisely what a transfer case is supposed to have preserved.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Locke on Personal Identity",
        url: "https://plato.stanford.edu/entries/locke-personal-identity/",
        note: "Read the presentation of the memory criterion and the objections to it for the historical source of the psychological approach and for the circularity objection that memory presupposes identity.",
      },
    ],
    visual: {
      title: "Following a person through a transfer",
      description: "A four-step comparison of two criteria on one imagined case.",
      steps: [
        "Describe the case in neutral terms: an organism persists, and a connected set of memories and intentions begins elsewhere.",
        "Mark which facts each criterion treats as the bearer of identity, and state the verdict each gives.",
        "Ask whether either verdict requires denying any fact in your neutral description, and record the answer.",
        "List what would follow for responsibility and for care of the future self on each verdict, then note where the criteria would agree.",
      ],
    },
  },
  '17': {
    explanation: "Distributive justice concerns how benefits and burdens in a society should be allocated, and the arguments become clearer once the principle is named. An egalitarian principle holds that a distribution is just when people are equal in the relevant respect, and the respect matters, since equal resources, equal welfare and equal capability are different demands. A need-based principle holds that shares should track what people require in order to function, so someone who needs more to reach the same level receives more. A desert-based principle holds that shares should track contribution, effort or merit. A liberty-based principle holds that certain allocations must emerge from voluntary transactions and that forced redistribution violates rights, whatever pattern it produces. These are not merely rhetorical options, because each generates testable claims about what a policy would have to do. The most common mistake in applied discussion is to argue from one principle while invoking the language of another. Identical treatment can satisfy equality of a resource and still fail equality of effective access, and that distinction is no quibble, since the two standards recommend different allocations in the same case.",
    example: "Giving every student identical readings is an equal distribution of a resource: each receives the same pages. Suppose the pages are printed at a fixed size, and some students need a large-print or screen-reader format to read them at all. The distribution remains equal in pages and unequal in access, because the same material yields very different opportunities to learn. Providing accessible formats is not a departure from equality for its own sake; it is an attempt to equalize the thing the principle was always aiming at, namely a fair opportunity to learn from the material. Notice what the correction does not show. It does not show that identical materials are always unjust, and it does not settle whether equality of access, sufficiency for all, or priority to the worst off is the right standard, since all three would recommend the accessible format here while diverging sharply elsewhere. What the example does establish is that the metric of a distribution has to be chosen before the distribution can be evaluated.",
    depth: {
      definitions: "Distributive justice concerns the allocation of benefits and burdens across persons. A metric is the thing with respect to which people are compared, such as resources, welfare or capability. Equality of access is the availability of the same effective opportunity, as distinct from the provision of identical means. Desert is what a person is owed in virtue of contribution or effort. Sufficiency is the condition of having enough by some stated standard.",
      mechanism: "Every distributive principle combines a metric with a pattern. Naming the metric tells you what to measure, and naming the pattern tells you what the measurement should look like. Arguments go wrong when the metric is switched partway, as when a resource measured as identical is then defended as adequate, which is a sufficiency claim the resource measurement has not supported. Specifying both parts also makes disagreement tractable, because a dispute about which pattern is just can be separated from a dispute about what to count.",
      secondExample: "A rural clinic and an urban clinic receive the same budget. Measured in currency the allocation is equal. Measured in travel time to care, the rural patients are far worse off, so a resource metric and a capability metric give different verdicts about whether the allocation is fair. A need-based standard would direct more to the rural clinic, while a desert-based standard might look for a relevant difference in contribution, which most theories of health care would reject as beside the point.",
      mistake: "The common error is to treat equality as requiring identical treatment in every respect, which confuses one metric with the whole of equality. The opposite error treats any difference in treatment as a departure from fairness, so that accommodations are opposed as special pleading. A third error is to assert one of the principles as self-evident; each needs an argument, and each faces a serious objection that its supporters must answer.",
      application: "Take a distribution you consider unfair. Write the metric in one line, the pattern you think it should satisfy in another, and the specific fact that violates the pattern in a third. Then decide whether your objection would survive a change of metric, since many complaints dissolve once it is clear what is being measured and many sharpen considerably.",
      summary: "Distributive justice needs a named metric and a named principle. Equal resources can coexist with unequal access, so say which one equality is meant to track.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Distributive Justice",
        url: "https://plato.stanford.edu/entries/justice-distributive/",
        note: "Read the sections on equality, desert and need as rival principles, together with the discussion of the metric of justice, which is the distinction this lesson asks you to keep visible.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Egalitarianism",
        url: "https://plato.stanford.edu/entries/egalitarianism/",
        note: "Read the opening survey of what is to be equalized and the objections from responsibility and from leveling down for a clear picture of how many distinct positions sit under one word.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Desert",
        url: "https://plato.stanford.edu/entries/desert/",
        note: "Read the statement of the desert-based approach and its objections for the arguments a contribution standard must answer before it can be used to justify an allocation.",
      },
    ],
    visual: {
      title: "Naming the metric and the principle",
      description: "A four-step worksheet for turning a complaint about unfairness into a stated distributive claim.",
      steps: [
        "Write the allocation you object to, in numbers, without any evaluative terms.",
        "State the metric you are measuring with, whether resources, welfare, capability or access.",
        "Name the principle the distribution should satisfy, then the specific fact that it fails on that metric.",
        "Repeat the assessment with a second metric and record whether your verdict changes and why, so that the metric is a choice rather than an assumption.",
      ],
    },
  },
  '18': {
    explanation: "Evidence should alter confidence in proportion to how much more expected the evidence is under one explanation than under its rival. In plain words, the question to ask of any observation is whether you would have been likely to see it if this hypothesis were true and unlikely if it were false. Evidence that both explanations predict equally well tells you nothing about which to prefer, however striking it feels. This is why a shared prediction carries so little weight, and why the same fact can be strong evidence in one inquiry and worthless in another. Two consequences follow. First, the value of evidence is comparative, so information that raises confidence in a hypothesis may raise it only slightly when its rival predicts the same thing. Second, prior confidence still matters. An observation much more likely under one story can still leave that story improbable if it started out wildly unlikely, which is why a surprising result has to be understood against what was already known. The procedure is not a formula one must compute. It is a discipline of asking what each explanation expected before the result came in.",
    example: "Two suspects both had easy access to a room that was entered. Access alone does little to distinguish them, because it is about equally expected under the hypothesis that either one did it. Now add a reliable observation that only one of them was seen carrying the missing item, and the picture changes: that observation is far more likely if the carrier is the culprit than if the other person is. Notice how the reasoning runs. It does not consist in finding a suspicion and repeating it. It consists in comparing predictions. The same structure explains a mundane case: if a diagnostic test is positive, the result matters more when the test rarely gives false positives, because a positive is then much more expected under the presence of the condition than under its absence. In both cases the question is the same one, namely how much more likely the observation is under one account than under the other.",
    depth: {
      definitions: "A hypothesis is a candidate explanation whose probability is in question. A likelihood is the probability of the observed evidence given a hypothesis. The prior is confidence before the evidence is considered. Revision is the change in confidence after the evidence. Discrimination is the extent to which a piece of evidence favours one hypothesis over another.",
      mechanism: "Revision works by comparing likelihoods, not by weighing how vivid or memorable the evidence is. If two hypotheses assign the same likelihood to an observation, the comparison leaves the ratio between them unchanged, however improbable the observation was in absolute terms. That is why evidence common to both accounts cannot adjudicate between them, and why an investigation looks for facts on which the accounts disagree. When the likelihoods differ sharply, the ratio moves, and the size of the move depends on the size of the difference.",
      secondExample: "A manuscript has a disputed date. Both proposed decades predict the same parchment and the same script style, so neither fact helps. A watermark found only in paper mills operating during one of the two decades is far more likely under the later dating, and it discriminates. A further fact that both datings predict, such as the presence of a common binding, adds nothing to the comparison even though it is genuine evidence that the object exists.",
      mistake: "The usual error is to treat evidence that is merely consistent with a hypothesis as support for it, when a rival predicts the same thing. A second error is to assume that a strongly discriminating observation must settle the matter, when a very low prior can survive a moderate likelihood ratio. A third is to ignore the possibility that the evidence is more likely under an explanation nobody has yet proposed.",
      application: "Take a belief you hold for evidence. Write the belief, then the observation, then what you would have expected to observe if the belief were false. If the two expectations are the same, the observation is not evidence for the belief. If they differ, the belief is supported to the extent of the difference, and the next step is to ask what other explanations predict the same observation.",
      summary: "Evidence discriminates only when it is more expected under one explanation than another. Consistency is not support, and a shared prediction is worth little in a comparison.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Bayes Theorem",
        url: "https://plato.stanford.edu/entries/bayes-theorem/",
        note: "Read the statement of the theorem and the simple examples, which show in numbers why the same observation moves different starting confidences by different amounts.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Bayesian Epistemology",
        url: "https://plato.stanford.edu/entries/epistemology-bayesian/",
        note: "Read the sections on confirmation and on the problem of the priors for a careful account of what the comparative likelihood idea can and cannot deliver as a theory of justification.",
      },
    ],
    visual: {
      title: "Comparing what each story predicts",
      description: "A four-step contrast that shows why shared predictions cannot separate rival explanations.",
      steps: [
        "Write the observation you are relying on as a single sentence with no interpretation in it.",
        "Write two explanations, and for each say how likely that observation would be if the explanation were true.",
        "If the two answers are the same, set the observation aside and look for a fact the explanations treat differently.",
        "For the fact that does discriminate, write what you believed beforehand and state how much the two likelihoods differ, rather than only that they differ.",
      ],
    },
  },
  '19': {
    explanation: "A purely descriptive set of premises cannot normally yield a normative conclusion without a normative bridge. The descriptive premise reports what is the case: this policy reduces suffering, this practice is common, this arrangement produces more of something. The normative conclusion says what should be done or what is justified. Between them sits a value premise of the form that the fact described is a reason for the action proposed, and unless that premise is supplied, the conclusion does not follow. This is not a ban on reasoning from facts to values. Facts bear on what we should do constantly, and a recommendation that ignored them would be worthless. The point is that the bearing has to be stated, because the value premise is exactly the part of the argument most likely to be contested and most likely to be smuggled in unnoticed. When it is named, two things become possible. The opponent can deny the value premise directly instead of arguing about the facts, and the arguer can see whether the conclusion is as broad as the premise supports. A recommendation that reduces suffering, for instance, may still be defeated by a rights consideration or by a cost, and admitting those possibilities is what makes the argument honest.",
    example: "The sentence that this policy reduces suffering, so we should adopt it, relies on a value about suffering and often on further assumptions about cost, feasibility and rights. Unpacked, it runs: suffering is bad and its reduction is a reason for action; this policy reduces suffering; nothing else about the policy outweighs that reason; therefore the policy should be adopted. The first line is the bridge, the second is descriptive, the third is a further premise most people leave unstated, and the conclusion follows only from all three. Naming them clarifies the argument in a way that repeating it cannot. Someone who objects that the policy also breaks a commitment now has a place to put the objection, namely against the third premise, rather than having to deny that suffering is bad. The debate becomes about whether a reduction in suffering outweighs the commitment, which is a dispute that can actually be pursued.",
    depth: {
      definitions: "A descriptive claim states what is the case and is answerable to evidence. A normative claim states what ought to be done or what is justified and is answerable to reasons. A bridge premise is a normative claim connecting a described fact to a recommended action. An is-ought gap is the observation that no set of purely descriptive premises entails a normative conclusion without such a premise.",
      mechanism: "The gap arises because descriptive words describe and normative words prescribe, and no rearrangement of descriptions produces a prescription by itself. In practice the bridge is usually carried by an evaluative term embedded in a descriptive-looking sentence, such as harmful, fair, excessive or natural, each of which imports a standard. Finding the bridge therefore often means noticing an adjective that has been doing moral work while appearing to report a fact. Once located, it can be stated as a premise and defended or rejected.",
      secondExample: "The claim that most people in a region support a measure is descriptive. The conclusion that the measure should be adopted requires a principle about majority preference and about what majorities may decide, together with attention to who is affected and how. A different case makes the same point: a report that a drug shortens recovery time supports using it only given a value about health and an assessment of side effects and cost.",
      mistake: "Two errors mirror each other. One treats a descriptive observation as though it settled a moral question, so that what is usual or natural is taken to be permitted. The other refuses to let facts bear on morality at all, insisting that no empirical discovery could change a normative conclusion, which makes moral reasoning indifferent to the world it is meant to guide.",
      application: "Take a recommendation from a news article and underline its factual claim. Then write the value premise that connects the fact to the recommendation, whether or not the author stated it. Finally, write one competing value that could change the recommendation without denying the fact, and say what evidence would help decide between them.",
      summary: "A recommendation needs a stated value bridge, not only a fact. Make the bridge visible so that it can be defended, denied, or outweighed openly.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Hume's Moral Philosophy",
        url: "https://plato.stanford.edu/entries/hume-moral/",
        note: "Read the sections on reason and the passions and on the is-ought passage, which is the classic source for the claim that description alone does not produce prescription.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Moral Naturalism",
        url: "https://plato.stanford.edu/entries/naturalism-moral/",
        note: "Read the opening statement of the position and the open question objection, for the strongest contemporary attempt to connect moral claims to natural facts and the standard reply to it.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Practical Reason",
        url: "https://plato.stanford.edu/entries/practical-reason/",
        note: "Read the survey of how beliefs and desires combine in reasoning about action, which is where the question of what a fact can contribute to a conclusion about what to do is treated in detail.",
      },
    ],
    visual: {
      title: "Unpacking a recommendation",
      description: "A four-step reconstruction that separates fact, bridge and conclusion.",
      steps: [
        "Write the recommendation in one sentence and the fact offered in support in another.",
        "Write the value premise that connects them, phrased as a general principle rather than as a restatement of the conclusion.",
        "Write one premise the author left unstated about costs, rights or competing obligations.",
        "Mark which of the three lines a critic could deny, and what evidence or argument each denial would need.",
      ],
    },
  },
  '20': {
    explanation: "A mature argument states a limited thesis, sets out explicit premises, raises a serious objection and offers a reasoned reply. Each part has a job. The limited thesis says exactly what is being claimed and, by implication, what is not; a thesis that no one could deny is comfortable and useless, while a thesis that settles everything cannot be supported by one paper. The explicit premises expose the steps so that a reader can attack a specific one instead of the whole. The objection should be the strongest available, not a version easy to knock down, since an argument that survives only weak objections has been tested only against itself. The reply must engage the constraint the objection actually names: if the objection is about cost, the reply has to say something about cost, and if it is about competing duties, the reply has to weigh them. Revision is a change in justification, not an admission of intellectual failure. When an objection forces you to narrow a thesis or add a premise, the argument has become more defensible, and the record of the change is part of the reasoning rather than a confession.",
    example: "Take the thesis that accessible formats are required for fair opportunity. The objection is that resources are limited, and the reply compares feasible accommodations by the access they gain, their cost and the competing duties they affect. Notice why that reply is stronger than repeating the thesis in firmer words. The objection is not a denial that access matters; it is a claim about scarcity and trade-offs. Repeating the thesis leaves that claim untouched, while the reply accepts the constraint and then argues that within it some accommodations are clearly worth their cost and others are not. The reply may also force a revision: the original thesis said that accessible formats are required, and the considered version says that they are required where the cost is not disproportionate and no competing duty is more pressing. That narrowing is not a retreat from the position. It is the position becoming precise enough to be defended and to guide an actual decision.",
    depth: {
      definitions: "A thesis is the claim an argument is meant to establish. A premise is a stated reason offered in support. An objection is a reason to think the argument or the thesis fails. A reply is a response that engages the objection rather than restating the conclusion. Revision is a change in the thesis or premises made in order to meet an objection.",
      mechanism: "Arguments improve through a cycle of statement, attack and repair. Stating the thesis precisely makes an objection possible, since a vague claim cannot be refuted. The objection then identifies which premise bears the weight, and the reply either defends that premise, replaces it, or narrows the thesis so that the premise is no longer needed in the contested case. Each cycle leaves a written record, which is why a revised draft that shows the change is more useful than a smooth final version that hides it.",
      secondExample: "A student argues that a reading list should include more recent work. The objection is that recent work is often less settled. A weak reply insists that recent work is better. A stronger reply grants the point and argues that the list is for a course on current methods, so a smaller number of well-chosen recent items belongs alongside the established texts. The thesis narrows from more recent work to more recent work of one kind for one purpose.",
      mistake: "The common error is to answer an objection with emphasis, repeating the conclusion in stronger language and treating the repetition as a reply. Another is to choose a weak version of the opposing view so that the objection is easy to dismiss, which leaves the strongest objection unaddressed. A third is to treat any concession as defeat, which discourages the revision that would make the argument defensible.",
      application: "Write your thesis in one sentence and add a second sentence stating what you are not claiming. List the premises that carry the argument and mark the one you would find hardest to defend. Then write the strongest objection you can find to that premise and draft a reply that names the constraint it raises. If the reply requires narrowing the thesis, write the narrowed version and keep both.",
      summary: "An argument earns its strength by limiting its thesis, exposing its premises, meeting the strongest objection on its own terms, and revising the justification openly.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Argument and Argumentation",
        url: "https://plato.stanford.edu/entries/argument/",
        note: "Read the sections on argument structure and on evaluation for a compact account of premises, inference and the standards a good argument is held to.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Informal Logic",
        url: "https://plato.stanford.edu/entries/logic-informal/",
        note: "Read the discussion of argument reconstruction and of fallacy theory, which explains why identifying the strongest version of an objection is part of sound evaluation rather than a courtesy.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Practical Reason",
        url: "https://plato.stanford.edu/entries/practical-reason/",
        note: "Read the sections on weighing reasons for an account of what it takes to reply to an objection that names a competing consideration rather than a factual error.",
      },
    ],
    visual: {
      title: "One page for one argument",
      description: "A five-step sheet that keeps thesis, premises, objection and revision visible together.",
      steps: [
        "Write the thesis in one sentence and add a sentence beginning with the words I am not claiming.",
        "List each premise on its own line and mark the one carrying the most weight.",
        "Write the strongest objection you can to that premise, in the objector's own terms.",
        "Draft a reply that names the constraint the objection raises and says what follows for the thesis.",
        "Write the revised thesis, and keep the original beside it so that the change in justification is on the record.",
      ],
    },
  },
  '21': {
    explanation: "A proposition is what a declarative sentence asserts, and it is the thing that can be true or false. A sentence is its linguistic vehicle. Two sentences in different languages, or two differently worded sentences in one language, can express the same proposition, and a question or a command expresses no proposition of the assertoric kind at all. Propositional logic temporarily replaces whole propositions with letters so that the connections between them become visible. The letters stand for complete claims, not for persons, objects or single nouns, because only a complete claim can be true or false and only such a claim can be a premise or a conclusion. Writing the key is therefore not bookkeeping. If the letter P is set to mean the archive is open, the argument form if P then Q, P, therefore Q relates two assertions and carries the reader from one to the other. If P is set to mean archive, the form has lost the assertion and there is nothing left to be true. Translation is a model of the reasoning, not a replacement for interpreting what a speaker meant, so the key has to be written before the argument is evaluated.",
    example: "Let P mean the archive is open and Q mean the manuscript is accessible. The argument if P then Q, P, therefore Q then relates two complete claims, and its validity is a fact about the pattern rather than about archives. Replacing P with the single word archive would lose the assertion that can be true or false, and the resulting symbol string would not be an argument at all. Before evaluating the pattern, write the key for both letters in full sentences, so that anyone reading your reconstruction can check whether you have captured what the speaker claimed. The same discipline catches a common error: a speaker may use one sentence for two different claims in the course of a paragraph, and the notation will not reveal the slide unless the key distinguishes them.",
    depth: {
      definitions: "A proposition is the content asserted by a declarative sentence, capable of being true or false. A sentence is a linguistic expression that can be used to assert such content. A well-formed formula is a string built according to the grammar of the formal language. A key assigns a proposition to each letter. Logical form is the pattern of connections that remains after content is replaced by letters.",
      mechanism: "Substitution works because validity depends on the pattern rather than the subject matter. If every argument of a given form preserves truth, then any propositions placed in the slots will preserve it. This is why the same form can be instantiated by arguments about archives and by arguments about weather. The cost of the abstraction is that content is lost, so the notation cannot tell you whether your transcription was faithful; that work remains interpretive and belongs to the key.",
      secondExample: "The sentences the archive is open today and the reading room is admitting visitors this afternoon may express different propositions even if they are true together, because they could come apart. A translation that gave both the same letter would make the argument look stronger than it is by hiding a premise. Writing the key forces the question of which propositions are distinct.",
      mistake: "The frequent error is to assign a letter to a noun. Another is to translate a conditional using two letters when the antecedent and consequent share content in a way the notation cannot show, so that the reconstruction makes an argument appear more general than the speaker intended. A third is to treat the formalization as an interpretation of the speaker's meaning rather than as one model of their reasoning.",
      application: "Take a short argument from an article and write each premise as a complete declarative sentence. Assign a letter to each distinct sentence and write the key in full. Then rewrite the argument using only the letters, and check whether anything in the original has been lost. If two sentences needed the same letter, note why.",
      summary: "Letters in propositional logic stand for complete claims that can be true or false. Write the key first, because a noun cannot function as a premise.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Propositions",
        url: "https://plato.stanford.edu/entries/propositions/",
        note: "Read the opening sections on what propositions are taken to be and on their role as the bearers of truth, which is the background for treating a letter as standing for a claim.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Propositional Logic",
        url: "https://plato.stanford.edu/entries/logic-propositional/",
        note: "Read the sections on the language and on translation for the formal conventions of the notation, including the practice of giving a key before evaluating a form.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Classical Logic",
        url: "https://plato.stanford.edu/entries/logic-classical/",
        note: "Read the introductory account of formal languages and interpretations to see how symbols acquire meaning only through a specified assignment, which is what the key provides.",
      },
    ],
    visual: {
      title: "From paragraph to key to form",
      description: "A four-step transcription that keeps the interpretation visible while the notation abstracts away.",
      steps: [
        "Copy the argument and put a full stop after each complete claim, so that the claims are separate sentences.",
        "Assign one letter to each distinct claim and write the key in full declarative sentences.",
        "Rewrite the argument using only letters, and mark any sentence that had to share a letter with another.",
        "Check whether each letter stands for something that could be true or false, and rewrite any letter that stands for a noun.",
      ],
    },
  },
  '22': {
    explanation: "In classical propositional logic, the connective written P or Q is inclusive: the compound claim is true when either part is true and also when both are true. It is false only when neither part is true. Everyday English uses the same word for a stronger relation. When a restaurant offers a meal with soup or salad, most speakers hear a choice of exactly one, and a diner who takes both is usually thought to have misunderstood. That everyday reading is exclusive disjunction, and the difference matters because a valid argument under one reading can be invalid under the other. The rule for careful work is not to ban the everyday reading but to say which one you are using. If exactly one is meant, the inclusive form can still express it by adding that the two parts are not both true. A truth table records each combination of truth values in a column of its own, and it tests the formal connective rather than the world, so it can tell you which cases separate two readings even when you do not know which reading a speaker intended.",
    example: "A reading requirement says submit a commentary or a translation. Under the inclusive reading, a student who submits both has satisfied the requirement, because at least one of the two is true. Under an exactly-one instruction, submitting both violates it, and the student has done something the rule forbids rather than something it merely permits. The cases in which only one is submitted satisfy either rule, so they cannot distinguish the readings. The case that distinguishes them is the one in which both propositions are true. That is why a truth table is useful here: the row where both are true is the only row that differs between inclusive and exclusive treatment, and it is the row an argument has to address. Notice also what the formal point does not tell you. It does not tell you which reading a particular department intended, and it does not decide whether submitting both is generous or disobedient. Those are questions about the instruction, not about the connective.",
    depth: {
      definitions: "A disjunction is a compound claim formed from two claims joined by or. Inclusive disjunction is true when at least one disjunct is true. Exclusive disjunction is true when exactly one disjunct is true. A truth table is a tabular display of the truth value of a compound for every combination of truth values of its parts. A disjunct is one of the claims joined.",
      mechanism: "The truth table works by enumerating cases. Two claims generate four combinations: both true, first true and second false, first false and second true, both false. Inclusive or accepts three of the four and rejects only the last; exclusive or accepts two and rejects the two extremes. Because the tables differ on exactly one row, any argument whose validity depends on that row will be valid under one reading and invalid under the other. Writing the table is therefore a way of locating where a verbal dispute is doing logical work.",
      secondExample: "A hiring notice says candidates must have a licence or relevant experience. Someone with both satisfies an inclusive reading and fails an exactly-one reading, which is absurd in context, so the inclusive reading is plainly intended. A notice that says the role is offered in the morning or the afternoon, with no possibility of splitting the day, is plainly exclusive. The same word appears in both, and only context and consequence distinguish them.",
      mistake: "The usual error is to import the exclusive reading silently into a formal argument, which can turn a valid form into an apparent counterexample. The opposite error is to insist that the logical reading is the only correct one, when formalizing an everyday instruction requires capturing what it was meant to do. A third error is to think a truth table can tell you which reading a speaker intended, since the table only displays the difference.",
      application: "Find a sentence in a rulebook, a contract or a course outline that uses or. Write the four rows of the truth table for its two parts and mark which rows the instruction allows. If the answer differs under the inclusive and exclusive readings, write the sentence again with and not both added, and check whether the rewrite matches what you take the author to have meant.",
      summary: "Classical or is inclusive, so both disjuncts may be true together. Say which reading you intend, and use the row where both are true to tell the readings apart.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Disjunction",
        url: "https://plato.stanford.edu/entries/disjunction/",
        note: "Read the opening sections on inclusive and exclusive disjunction and on the truth conditions, which set out exactly which row separates the two readings of the word or.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Propositional Logic",
        url: "https://plato.stanford.edu/entries/logic-propositional/",
        note: "Read the truth tables for the connectives and the section on translation, then notice that the table for disjunction has only one false row, which is why both parts may be true.",
      },
    ],
    visual: {
      title: "Four rows for one disjunction",
      description: "A three-step table that locates the single row where two readings of or disagree.",
      steps: [
        "Write a rule from ordinary life that uses the word or, and split it into its two parts.",
        "Fill in the four rows of the truth table, marking true or false for the compound under an inclusive reading.",
        "Repeat the marking for an exclusive reading and circle the row where the two answers differ.",
        "Decide from context which reading the rule intended, and write the sentence again with not both added if exactly one was meant.",
      ],
    },
  },
  '23': {
    explanation: "The material conditional written if P then Q has a deliberately narrow truth condition: it is false only when P is true and Q is false, and true in every other combination. Two consequences follow that sound unlike ordinary speech. The conditional does not assert that P causes Q, and it does not assert that P occurs at all. A conditional whose antecedent is false comes out true, which is called a vacuous truth, and a conditional with a true consequent comes out true whatever the antecedent. Everyday promises, threats, causal claims and counterfactual claims carry more than this: they carry relevance between the parts, a commitment about timing, or a claim about what would have happened otherwise. Formalizing an everyday if as the material conditional is therefore a decision that discards information, and the decision needs defending. The material conditional remains the standard connective because its truth table is simple, it is definable from negation and disjunction, and it makes the classical inference patterns work cleanly. What must not happen is the silent assumption that every English if carries exactly that content.",
    example: "Formalize the sentence if the seal is broken, the indicator is red. A broken seal with a non-red indicator refutes that conditional, and it is the only combination that does so. An intact seal with a red indicator does not refute it, because the formula says nothing about what makes the indicator red, and another mechanism could do so. An intact seal with a grey indicator also fails to refute it, since the antecedent is false and the conditional is true on the material reading. That last verdict is the one that surprises people. It sounds wrong to call the conditional true when nothing is broken, and the discomfort is worth diagnosing: the speaker perhaps meant to say something about what happens when the seal is broken, and perhaps also something about what happens when it is not. The formula records the first part and leaves the second out, which is a fact about the formula and not a fault in the seal.",
    depth: {
      definitions: "The material conditional is a connective false only when antecedent is true and consequent false. The antecedent is the if clause; the consequent is the then clause. Vacuous truth is the truth of a conditional because its antecedent is false. A biconditional requires both directions. A counterfactual conditional concerns what would have been the case had things been otherwise.",
      mechanism: "The table follows from the idea that a conditional is a promise about a specific combination: if the antecedent holds, the consequent must hold too. Since a promise is broken only when the condition is met and the result is absent, all other combinations leave it intact. This is why vacuous cases count as true rather than as unknown. Relevance and causal connection are separate matters that the table does not mention, which is why the material conditional can be true while a causal claim about the same words is false.",
      secondExample: "Consider if there is oxygen in the room, the match lights. Under the material reading this is true when there is no oxygen, which contradicts the causal reading in which the absence of oxygen prevents the lighting. Meanwhile if there is oxygen in the room, the match is damp comes out true whenever oxygen is present and the match is damp, whatever the first part contributed. The second case shows how a true consequent makes a conditional true without adding support to any connection.",
      mistake: "The common error is to read a material conditional as a claim about causes, so that a true conditional is taken to establish that the antecedent produces the consequent. Another is to treat a true conditional with a false antecedent as informative. A third is to reject the formal account entirely because of these odd cases, when the useful response is to note what a particular argument needs and to say which connective it is using.",
      application: "Take a rule that matters to you, such as if the form is submitted late, the application is not considered. Write out the four combinations and mark which falsifies it. Then ask what the rule leaves open in the other three rows, and whether the person who wrote it would accept those verdicts if pressed.",
      summary: "The material conditional is false only when a true antecedent meets a false consequent. It carries no causation and no guarantee that the antecedent occurs, so say when a stronger reading is meant.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Indicative Conditionals",
        url: "https://plato.stanford.edu/entries/conditionals/",
        note: "Read the opening sections on the material conditional and the objections from everyday usage for a survey of what is lost when English conditionals are formalized this way.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, The Logic of Conditionals",
        url: "https://plato.stanford.edu/entries/logic-conditionals/",
        note: "Read the truth conditions and the discussion of the paradoxes of material implication, which explain why false antecedents make conditionals true and why that result is defended.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Classical Logic",
        url: "https://plato.stanford.edu/entries/logic-classical/",
        note: "Read the section on the semantics of the connectives for the standard presentation of the conditional truth table inside a full classical system.",
      },
    ],
    visual: {
      title: "Testing a conditional against four cases",
      description: "A three-step exercise that identifies the one combination which falsifies a conditional.",
      steps: [
        "Write a conditional sentence as antecedent and consequent on separate lines.",
        "List the four combinations of true and false for the two parts.",
        "Mark which single row makes the sentence false, and write beside the others what the sentence does not claim about them.",
        "Ask whether a stronger causal or counterfactual claim was also intended, and write it separately if so.",
      ],
    },
  },
  '24': {
    explanation: "Modus ponens is the valid pattern: if P then Q; P; therefore Q. Affirming the consequent runs if P then Q; Q; therefore P, and it is invalid, because Q may have other sufficient conditions. The invalidity is not a matter of the conclusion seeming unlikely or being false. It is a matter of the premises failing to guarantee the conclusion, and the way to demonstrate it is to construct a situation in which every premise is true while the conclusion is false. That construction is a countermodel, and it is a stronger reply than any amount of complaining about the conclusion. Notice what a countermodel does and does not accomplish. It shows that the inference does not establish its conclusion from those premises. It does not show that the conclusion is false, and it does not show that the premises are false either. Other evidence, including evidence you already have, could still establish the conclusion. The pattern is invalid because there is at least one route to the second premise that bypasses the first, and a good reconstruction describes that route rather than merely asserting that alternatives exist.",
    example: "Suppose that if a file is encrypted, it is unreadable without the key. You observe that this file is unreadable, and you conclude that it is encrypted. The inference affirms the consequent. To refute it, describe a corrupted but unencrypted file: it is unreadable without the key, so the second premise holds, and it was never encrypted, so the conclusion fails. Both premises remain true in that description and the conclusion is false, which is exactly what invalidity requires. The corrupted file is not a claim about your particular file. Even if your file turns out to be encrypted, and even if a technician later confirms it, the inference you made was still not the thing that established it. Keeping that distinction is what allows you to criticize a pattern of reasoning without pretending to know more about the individual case than you do.",
    depth: {
      definitions: "Modus ponens is the inference from a conditional and its antecedent to its consequent. Affirming the consequent is the inference from a conditional and its consequent to its antecedent. A countermodel is a possible situation in which the premises are true and the conclusion false. An invalid form is one that admits at least one such situation. A sufficient condition is a condition that guarantees a result.",
      mechanism: "The conditional says that P is sufficient for Q, which is not the same as saying that P is necessary for Q. Affirming the consequent treats sufficient as necessary. Because several conditions may each be enough for the same result, the presence of the result does not single out the one named in the conditional. The countermodel makes this concrete by naming one of the other routes, and a single route is enough to break the guarantee.",
      secondExample: "If a plant is a fern, it reproduces by spores. This plant reproduces by spores, so it is a fern: the inference affirms the consequent, and mosses are a countermodel, since they also reproduce by spores without being ferns. Compare a valid inference of the same conditional: if a plant is a fern it reproduces by spores, this plant is not reproducing by spores, so it is not a fern, which runs by denying the consequent rather than affirming it.",
      mistake: "The recurring error is to answer an accusation of affirming the consequent with evidence that the conclusion is true, which does not address the inference. The mirror error is to conclude from the countermodel that the conclusion is false, when the countermodel only shows the premises did not establish it. A third error is to confuse a failure of necessity with a denial of the conditional.",
      application: "Take an inference you have made or heard recently that runs from a result back to a cause. Write the conditional, then list two other conditions that would produce the same result. For each, check whether the premises would still be true while the conclusion fails. If either does, the reasoning has the affirming pattern, and the next step is to say what evidence would rule the alternatives out.",
      summary: "Affirming the consequent is invalid because a sufficient condition need not be necessary. A countermodel shows the conclusion is not guaranteed, not that it is false.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Classical Logic",
        url: "https://plato.stanford.edu/entries/logic-classical/",
        note: "Read the sections on validity and on the conditional to see the formal definition of validity as the absence of any interpretation making the premises true and the conclusion false.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Indicative Conditionals",
        url: "https://plato.stanford.edu/entries/conditionals/",
        note: "Read the discussion of the indicative conditional and its truth conditions for the background to why sufficiency does not imply necessity in these inferences.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Informal Logic",
        url: "https://plato.stanford.edu/entries/logic-informal/",
        note: "Read the treatment of fallacy theory and its criticisms for the reasons informal logicians give for describing patterns like this one as failed justifications rather than as simple mistakes.",
      },
    ],
    visual: {
      title: "Building a countermodel",
      description: "A three-step method for showing an inference is invalid rather than merely doubtful.",
      steps: [
        "Write the conditional premise, then the second premise, then the conclusion on three separate lines.",
        "Describe one situation in which both premises are true and the conclusion is false, naming the alternative route explicitly.",
        "Check that no premise has quietly changed meaning in your description, then state what the countermodel proves and what it leaves open.",
        "Write the valid variant of the argument, which uses the antecedent rather than the consequent, and compare the two forms.",
      ],
    },
  },
  '25': {
    explanation: "Modus tollens runs: if P then Q; not Q; therefore not P. The reasoning is sound because if P had held, Q would have followed, so the failure of Q excludes P. Denying the antecedent runs: if P then Q; not P; therefore not Q, and it fails because Q may have another sufficient condition. The two patterns look symmetrical on the page, and that symmetry is the trap: the conditional licenses information to flow from antecedent to consequent and from the absence of the consequent to the absence of the antecedent, but it does not license a flow from the absence of the antecedent to the absence of the consequent. The third direction is missing because the conditional is a claim about one way of producing the consequent, not about the only way. A further point belongs with the inference rather than after it. Validity in the pattern does not certify the conditional premise. A modus tollens inference from a false conditional will be valid and lead somewhere false, so the conditional is always open to criticism, and the place to attack a modus tollens argument is usually the conditional rather than the step.",
    example: "Take the conditional that if a shape is a square, it has four sides. A triangle does not have four sides, so it is not a square: this is modus tollens, and the conclusion follows no matter what the shape is. Now take a non-square rectangle. It lacks squareness, and it still has four sides, which is why the inference from not square to not four-sided fails. That rectangular case is a countermodel to denying the antecedent, since it makes the conditional and the second premise true while the conclusion fails. The pair of examples also shows why the negation has to be placed carefully. The valid form needs the negation of the consequent, which is the claim that the shape does not have four sides. The invalid form uses the negation of the antecedent, which is the claim that the shape is not a square. The words differ by one position and the logic differs entirely.",
    depth: {
      definitions: "Modus tollens is the inference from a conditional and the denial of its consequent to the denial of its antecedent. Denying the antecedent is the inference from a conditional and the denial of its antecedent to the denial of its consequent. A necessary condition is one whose absence excludes the result. A sufficient condition is one whose presence guarantees the result. A biconditional states that each condition is both necessary and sufficient.",
      mechanism: "The conditional states that P is sufficient for Q. Contraposition converts that into the claim that the absence of Q is sufficient for the absence of P, which is valid in classical logic. No valid conversion produces the claim that the absence of P is sufficient for the absence of Q, because sufficiency does not run backwards. Denying the antecedent fails for the same reason that affirming the consequent fails: it treats a one-way guarantee as if it were two-way, and the missing direction is exactly what the second premise would need.",
      secondExample: "If a document is a deed, it is signed. This document is not a deed, so it is not signed: the inference fails, because a signed letter is neither a deed nor unsigned. Compare the same conditional with a second premise that the document is unsigned, which yields the conclusion that it is not a deed, and that inference is valid. Two documents, the letter and the unsigned contract, separate the patterns without any change to the conditional.",
      mistake: "The common error is to read the conditional as a biconditional, so that both directions are assumed without argument. The second error, less often noticed, is to accept a modus tollens conclusion as established while ignoring the possibility that the conditional itself is false, since the validity of the step carries no information about the truth of the premise.",
      application: "Write a conditional you rely on in ordinary work, such as if the backup ran, the log shows an entry. Then write both the modus tollens version and the denying-the-antecedent version and check each against a case you can imagine. Note which version you would actually be willing to use in an argument, and what that says about whether you are treating the conditional as one-way or two-way.",
      summary: "Modus tollens excludes the antecedent when the consequent fails. Denying the antecedent does not, because the consequent may have other sufficient conditions.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Indicative Conditionals",
        url: "https://plato.stanford.edu/entries/conditionals/",
        note: "Read the sections on the truth conditions of indicative conditionals and on the fallacies associated with them for a survey of which inferences the conditional licenses in each direction.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Classical Logic",
        url: "https://plato.stanford.edu/entries/logic-classical/",
        note: "Read the treatment of validity and of the conditional to see contraposition derived from the truth table, which is the formal reason modus tollens is valid and denying the antecedent is not.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Informal Logic",
        url: "https://plato.stanford.edu/entries/logic-informal/",
        note: "Read the discussion of how fallacies are identified and named for the argument that a pattern is a failed justification rather than a mere mistake in wording.",
      },
    ],
    visual: {
      title: "Three directions through one conditional",
      description: "A four-step comparison that shows which direction of inference the conditional supports.",
      steps: [
        "Write the conditional as P implying Q and label the antecedent and the consequent.",
        "Write the inference that moves from P to Q, and note that it is the forward direction the conditional licenses.",
        "Write the inference that moves from not Q to not P and check it against an example that lacks the consequent.",
        "Write the inference that moves from not P to not Q, and produce a case in which the consequent holds without the antecedent.",
      ],
    },
  },
  '26': {
    explanation: "De Morgan's laws describe what it takes for a combined claim to fail. The negation of both P and Q is the claim that at least one of them is false, which is written not P or not Q. The negation of both P or Q is the claim that both are false, written not P and not Q. The laws matter because the two readings of a negated conjunction have very different strength, and ordinary speech slides between them. Saying it is not the case that both witnesses signed leaves open that one signed, while saying neither witness signed excludes even one. Confusing the two turns a modest denial into a sweeping one. Scope is the operative idea. A negation covers exactly what follows it, so the words that follow must be grouped before the sentence is translated, and parentheses record the grouping. Practical rules often have this shape, since a statement of what is not required, or not permitted, may be read either as a narrow exception or as a general prohibition, and writing the grouped form is the fastest way to see which was meant.",
    example: "It is not the case that both witnesses signed is compatible with one signature, so it is true when Ada signed and Ben did not. Neither witness signed is false in that same situation, since Ada signed. One situation therefore separates the two claims, which is enough to show they are not equivalent. The grouping explains the difference. In the first sentence the negation sits outside a conjunction, so it denies the joint claim and nothing more. In the second the negation is inside, applied to each part, and each denial is asserted. A single case in which the two sentences disagree is a decisive reason not to treat them as paraphrases, and such a case is easy to construct, which is why the error is so easy to make and so easy to correct.",
    depth: {
      definitions: "A conjunction is a claim of the form both P and Q. A disjunction is a claim of the form P or Q. A negation asserts that a claim fails. Scope is the part of a sentence that a negation or other operator governs. De Morgan's laws are the equivalences between the negation of a conjunction and a disjunction of negations, and between the negation of a disjunction and a conjunction of negations.",
      mechanism: "The laws follow from the truth conditions of the connectives. A conjunction fails if any part fails, so denying it asserts a failure somewhere, which a disjunction of negations captures. A disjunction fails only when both parts fail, so denying it asserts both failures, which a conjunction of negations captures. Reading a sentence aloud with parentheses around different portions makes the difference audible, and writing the grouped form prevents the common slip of negating only the first conjunct.",
      secondExample: "A rule says members are not permitted to borrow both a laptop and a projector at once. The grouped reading denies the joint use, so borrowing the projector alone is permitted. A reader who moves the negation inward concludes that members may borrow neither, which is a much broader restriction and one the rule does not state. The same structure appears in instructions that say no one may enter without a pass and a booking, where the scope of the negation decides whether both are required.",
      mistake: "The most frequent error is the misplaced negation, in which not both is read as both not. A second is to assume that because the two claims are often used interchangeably in conversation, they are equivalent, when a single separating case refutes that. A third is to write a formal translation without parentheses, which leaves the scope undetermined and makes the translation unfalsifiable.",
      application: "Take a policy sentence containing not both, neither or no one who. Write the grouped formal version with parentheses, then write it again in words as a claim about each part. Compare the two, and if they differ, note which one the document elsewhere supports. This check takes a minute and settles arguments that otherwise go on for a meeting.",
      summary: "Not both P and Q means at least one fails; neither P nor Q means both fail. Parenthesize the scope before translating, because one case separates them.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Propositional Logic",
        url: "https://plato.stanford.edu/entries/logic-propositional/",
        note: "Read the truth tables for conjunction and disjunction and the equivalences section, where the two De Morgan forms are displayed with the truth tables that justify them.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Classical Logic",
        url: "https://plato.stanford.edu/entries/logic-classical/",
        note: "Read the treatment of well-formed formulas and scope, which explains why parentheses determine the meaning of a negated compound and why an ungrouped formula is ambiguous.",
      },
    ],
    visual: {
      title: "Moving a negation through a compound",
      description: "A three-step check for the scope of a negative rule.",
      steps: [
        "Copy a rule that contains not both, neither or no one who, and mark the negation.",
        "Draw parentheses around the portion the negation governs, then write the compound claim inside them.",
        "Apply the relevant law to get the equivalent form, and compare it with the sentence as written.",
        "Construct one situation in which the two readings disagree, and note which reading the surrounding text supports.",
      ],
    },
  },
  '27': {
    explanation: "A truth table tests validity by asking whether any assignment of truth values makes every premise true and the conclusion false. If one such row exists, the form is invalid, and one row is enough. If no such row exists, the form is valid in classical propositional logic. The procedure is narrow in a way that is easy to forget. Rows in which a premise is false do not bear on validity at all, because validity promises only that true premises never lead to a false conclusion; a case outside that condition cannot violate the promise. The test also says nothing about whether the premises are true in the world. A valid form with false premises establishes nothing about the subject matter, and an invalid form can still have a true conclusion. What the test delivers is a verdict about the pattern, and the pattern is the part that can be transferred from one subject matter to another. Working by trying to falsify the conclusion rather than by filling in every cell is usually faster, since you need only one successful attempt to refute a form and a failed search offers only provisional confidence.",
    example: "Consider the form P or Q, not P, therefore Q. To make the conclusion false, set Q false. The first premise then requires P to be true, since a disjunction with a false second part needs a true first part. But the second premise requires P to be false. No assignment satisfies both requirements at once, so there is no countermodel and the form is valid. Now contrast the form P or Q, P, therefore not Q. Setting the conclusion false means setting Q true, and the premises are then satisfied by setting P true as well, so that row is a countermodel and the form is invalid. The two forms share a first premise and differ only in the second, which shows how local the difference between validity and invalidity can be.",
    depth: {
      definitions: "A truth table is a display of the truth value of a formula for every assignment of values to its letters. A row is one such assignment. A countermodel is a row with all premises true and the conclusion false. A valid form is one with no countermodel. A sound argument is a valid form with true premises, which is a separate matter.",
      mechanism: "The method is exhaustive because the number of rows is fixed by the number of distinct letters. With n letters there are two to the n rows, so the search is finite and mechanical. To test validity, look for a row meeting the falsifying description; to test invalidity, exhibit the row you found. Because the search is complete, failing to find a countermodel within the table is a proof for the propositional fragment, which is what distinguishes this procedure from the search for a counterexample in an informal argument.",
      secondExample: "Test the form if P then Q, not P, therefore not Q. Setting the conclusion false means setting Q true. With Q true the conditional is true whether P is true or false, so choose P false, which also satisfies the second premise. That assignment is a countermodel, and it corresponds to the everyday reasoning that denies the antecedent. The table locates the failure precisely instead of leaving it at the level of a suspicion.",
      mistake: "The frequent error is to refute an argument by pointing to a row with a false premise and a false conclusion, which shows nothing about the form. The converse error is to accept a form as valid because the conclusion happens to be true in the actual case. A third error is to treat the table as a test of the premises, when it tests only the inference, and the truth of premises has to be established by other means.",
      application: "Take an argument you find persuasive and write it in letters. Set the conclusion false and work backwards to see what the premises would have to be. If a consistent assignment appears, you have found the pattern that would defeat it, and you can then ask whether that pattern is the actual situation. If not, record the argument as valid and turn your attention to the premises.",
      summary: "Validity fails at exactly one kind of row, the one where every premise is true and the conclusion false. Rows with false premises are irrelevant to the test.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Propositional Logic",
        url: "https://plato.stanford.edu/entries/logic-propositional/",
        note: "Read the sections on truth tables, tautology and validity, which set out the mechanical procedure and the definition of validity that the table is designed to test.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Classical Logic",
        url: "https://plato.stanford.edu/entries/logic-classical/",
        note: "Read the definitions of interpretation, validity and logical consequence for the precise statement that a form is valid when no interpretation makes the premises true and the conclusion false.",
      },
    ],
    visual: {
      title: "Falsifying the conclusion first",
      description: "A four-step method that finds a countermodel without filling an entire table.",
      steps: [
        "Translate the argument into letters and write the premises above a line with the conclusion below.",
        "Assume the conclusion is false and write the value that assumption forces on each of its letters.",
        "Propagate those values through the premises and note whether any premise is forced to be false.",
        "If a consistent assignment remains, write it out as a countermodel; if a premise is forced false, record the form as valid and test the premises separately.",
      ],
    },
  },
  '28': {
    explanation: "Predicate logic looks inside propositions. Where propositional logic replaces a whole claim with a letter, predicate logic separates the things a claim is about from what is said of them. A universal assertion says that every member of a specified domain meets a condition, and an existential assertion says that at least one member does. Three consequences follow, each of which repairs a common confusion. First, an assertion is always relative to a domain, so a claim about every manuscript means every manuscript among the items under discussion and nothing more. Second, in standard first-order logic the universal does not itself assert that anything exists. The statement that all dragons fly is a conditional claim about a class: anything, if it is a dragon, flies. If there are no dragons the claim is true on the standard reading, which is why a universal can survive a depleted domain. Third, a property and a relationship are different, since one person trusting another is a claim about a pair while being trustworthy is a claim about one person, and confusing them produces arguments that quietly change their subject.",
    example: "Take a domain of the items held in a library. All manuscripts are catalogued means that any item which is a manuscript is catalogued, and it says nothing about whether there are any manuscripts. Some manuscript is catalogued adds the further claim that at least one manuscript exists in the domain. A library that holds no manuscripts at all satisfies the universal claim, because nothing in the domain is a manuscript that fails to be catalogued, and it fails the existential claim, because no witness exists. That pair of verdicts is the practical content of the distinction. It also explains why a universal statement can be true and uninformative: it constrains a class and says nothing about whether the class has members. Anyone who uses such a statement as evidence that manuscripts exist has read an existence claim into a conditional.",
    depth: {
      definitions: "A domain is the set of things a quantified claim ranges over. A universal quantifier says that everything in the domain satisfies a condition. An existential quantifier says that at least one thing in the domain does. A property applies to a single thing, while a relation holds between two or more. A witness is an object that satisfies an existential claim.",
      mechanism: "The universal is standardly rendered as a conditional and the existential as a conjunction of existence and condition. That asymmetry explains why empty domains behave differently for the two. A conditional is true when nothing satisfies its antecedent, so a universal over an empty class is true, while a conjunction that includes an existence claim is false when no object satisfies it. Formalizing is therefore a way of noticing which of two things a sentence was doing: describing a class, or reporting that the class has members.",
      secondExample: "In a domain of job applicants, every applicant submitted a form is a universal and is satisfied if the applicant pool is empty. Some applicant submitted a form requires an applicant. Now consider a sentence such as every applicant knows a referee, which contains a relation rather than a property, and whose second part needs its own quantifier. Treating that sentence as though it said something about one thing rather than about a pair is the source of many errors in reading requirements.",
      mistake: "The common error is to read all statements as carrying an existence claim, so that a universal conditional is treated as reporting the existence of its subject. The opposite error is to assume that a universal claim is uninformative because it permits an empty domain, when the claim can still guide inference under assumptions about the domain. A third is to translate a relational claim into a one-place predicate and lose the dependence between the two people.",
      application: "Take a universal claim from a policy or a textbook and write the domain explicitly beside it. Then write the existential claim that would correspond to it, and ask whether the text entitles you to the second. If it does not, note that the universal is a conditional statement about a class and that a member of the class has not yet been produced.",
      summary: "A universal constrains a class and does not assert that the class has members. Name the domain first, and note whether the claim is about a property or a relation.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Quantifiers and Quantification",
        url: "https://plato.stanford.edu/entries/quantification/",
        note: "Read the opening sections on the universal and existential quantifiers and on domains, which set out why the two quantifiers carry different existence commitments.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Classical Logic",
        url: "https://plato.stanford.edu/entries/logic-classical/",
        note: "Read the semantics for the quantifiers, including the treatment of empty domains, to see exactly how a universal conditional comes out true when nothing satisfies its antecedent.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Generalized Quantifiers",
        url: "https://plato.stanford.edu/entries/generalized-quantifiers/",
        note: "Read the introduction for the broader picture in which quantifier expressions are treated as relations between sets, which clarifies why all and some behave so differently.",
      },
    ],
    visual: {
      title: "Domain, quantifier, witness",
      description: "A four-step translation exercise that separates a class description from an existence claim.",
      steps: [
        "Write a quantified sentence and name the domain it ranges over in parentheses beside it.",
        "Rewrite it as a conditional for the universal case, or as an existence claim for the existential case.",
        "Test it on an empty domain and record which of the two comes out true and which false.",
        "Circle any relational term and write out how many objects it needs, to check whether a second quantifier is missing.",
      ],
    },
  },
  '29': {
    explanation: "Everyone trusts someone permits a different trusted person for each individual. Someone is trusted by everyone requires a single witness who works for all. The two sentences use the same words in a different order, and exchanging the quantifiers therefore changes the claim. The clearest way to hold the difference in mind is dependency. In the first statement the choice of witness is allowed to depend on which individual you started with, so the order of selection is person first, trusted party second. In the second statement the witness has to be chosen first and must then serve every individual, so the order is reversed. Formal logic records this with the order of the quantifiers, and the practical rule is that a claim with a for-all before a there-exists is weaker than the same claim with the two swapped. This is not a technicality of artificial languages. The distinction appears whenever a promise is made on behalf of everyone, whenever a service is said to suit all users, and whenever a policy is described as working for every group.",
    example: "In a two-person domain, Ada trusts only Ben, and Ben trusts only Ada. Everyone trusts someone is satisfied, because there is a person Ada trusts and a person Ben trusts, and the choices differ between them. Nobody is trusted by everyone fails only because of the requirement of a single witness: Ada trusts Ben but not herself, and Ben trusts Ada but not himself, so there is no one whom both trust. The case involves two people and one relation, and it needs no claim about actual human psychology to do its work. It also shows why the reversed inference fails even when every individual fact in it is true: the individual facts supply separate witnesses, and the stronger claim needs one shared witness. Note as well that the refutation does not say that nobody trusts anybody.",
    depth: {
      definitions: "Quantifier order is the sequence in which universal and existential quantifiers appear in a formula. A witness is an object that satisfies an existential claim. Dependency means that the choice of witness may vary with the value of an earlier quantifier. A relation is a predicate that takes two or more objects. A scope is the part of a formula governed by a quantifier.",
      mechanism: "The order of quantifiers fixes which choices are allowed to depend on which. A universal followed by an existential lets the existential witness be a function of the individual chosen earlier, so one formal statement covers a family of witnesses. An existential followed by a universal fixes the witness before any individual is considered, so one object must serve all. Since the second is a strictly stronger requirement, it entails the first and is not entailed by it, which is why an argument that moves from the weaker to the stronger is invalid.",
      secondExample: "In a company, every employee reports to some manager, which may be a different manager for each employee. Some manager is reported to by every employee requires one manager who receives every report, and a company with five departments and five managers satisfies the first while failing the second. A merger that assigns everyone to a single manager then makes the stronger claim true, which is how the two can come apart and rejoin.",
      mistake: "The usual error is to treat the two orders as stylistic variants of one claim, which licenses an inference from the weaker to the stronger. The mirror error is to read the weaker claim as though it guaranteed a shared witness and then to criticize a document for failing a standard it never set. A third is to refute the stronger claim by producing an example in which a few people have no one, which is a different failure.",
      application: "Take a sentence in a policy that says everyone together with someone, or each with any. Write it with the quantifiers in order and mark which witness the sentence lets vary and which it fixes. Then write the reversed version and check whether the reversed version is what the document promises. If the document only supports the weaker claim, say so, because the difference decides what counts as compliance.",
      summary: "Everyone trusts someone allows a witness to depend on the individual. Someone is trusted by everyone fixes one witness for all, and only the second is the stronger claim.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Quantifiers and Quantification",
        url: "https://plato.stanford.edu/entries/quantification/",
        note: "Read the discussion of quantifier order and scope and the examples of mixed quantifier prefixes, which set out the dependency structure this lesson draws on.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Generalized Quantifiers",
        url: "https://plato.stanford.edu/entries/generalized-quantifiers/",
        note: "Read the sections on scope and on quantifier relations between sets for a fuller account of why swapping two quantifiers can change a sentence from true to false.",
      },
    ],
    visual: {
      title: "Whose choice depends on what",
      description: "A three-step reading of a two-quantifier sentence.",
      steps: [
        "Write the sentence and put brackets around each quantifier phrase, noting which comes first.",
        "Say what the first quantifier lets you choose and whether the second choice may depend on it.",
        "Describe a small case with two or three individuals that satisfies the sentence as written, then test whether it satisfies the reversed sentence.",
        "Write the weaker and stronger versions side by side and mark which one an argument you are reading has actually used.",
      ],
    },
  },
  '30': {
    explanation: "The negation of every F is G is some F is not G, and not every F is not G. The negation of some F is G is no F is G. The rule follows from what the quantifiers claim. A universal claim fails at a single exception, so denying it asserts the existence of one, which is an existential claim of the opposite predicate. An existential claim fails when every candidate is excluded, so denying it asserts the universal claim of the opposite predicate. Getting this right matters because a denial that is too strong is easier to refute than the claim it was meant to attack, and an argument that overshoots loses the criticism it could have made. Disputes about policy statements are especially prone to the error, since a universal claim about what is permitted or popular can be denied by one case, whereas the sweeping opposite claim about all such cases demands far more evidence than the objector usually has.",
    example: "Take the thesis that every permissible policy is popular. One permissible but unpopular policy would refute it, and that single witness is all the negation requires. The refutation would not show that all permissible policies are unpopular, and if that is what someone concludes from one case they have moved to a much stronger claim than the evidence supports. The reverse direction has a different shape. To refute the claim that a permissible policy is popular, you have to show that there is no such case in the specified domain, which is a claim about every candidate rather than about one. When the domain is left vague the existential claim cannot be refuted at all, which is why the first step in criticizing it is to say what the domain is.",
    depth: {
      definitions: "A universal claim asserts that every member of a domain satisfies a predicate. An existential claim asserts that at least one does. A counterexample is a member of the domain that fails the predicate. A witness is an object satisfying an existential claim. The square of opposition is the traditional diagram relating universal and existential claims and their negations.",
      mechanism: "Negation swaps the quantifier and moves the negation inside, changing the predicate as it goes. This is not an arbitrary convention: it follows from the truth conditions. A universal is a conjunction over the domain, and denying a conjunction leaves at least one failed conjunct, which is an existential. An existential is a disjunction over the domain, and denying a disjunction leaves every part failed, which is a universal. Working the derivation once from the truth conditions is more reliable than memorizing the rule, because the rule is easy to misapply when the predicate itself contains a negation.",
      secondExample: "Consider the claim that some student has read every chapter. Its negation is that no student has read every chapter, which is a universal about students. A careless objector may instead say that every student has read no chapter, which is much stronger and may be false even when the original claim is false. One student who has read nine of ten chapters refutes the original while making the careless objector's claim false, which shows how great the difference is.",
      mistake: "The common error is negating a universal into the opposite universal, so that one exception is reported as a universal failure. A second is failing to make the negation wide enough when the predicate contains its own quantifier, such as every student read some chapter. A third is to leave the domain unstated, which makes the denial impossible to test against evidence.",
      application: "Take a general claim someone has made in an argument you disagree with. Write its negation in the precise form, first the quantifier and then the predicate, and underline the witness the negation needs. Then ask what would count as evidence for that witness. If you cannot say what the witness would look like, you have not yet stated the objection.",
      summary: "Negating every F is G yields some F that is not G. Negating some F is G yields no F is G, so scope decides whether a denial is a counterexample or a sweeping opposite.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Quantifiers and Quantification",
        url: "https://plato.stanford.edu/entries/quantification/",
        note: "Read the sections on negation and on the relations among quantified formulas, which explain how negating a quantifier swaps it and changes the predicate.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Classical Logic",
        url: "https://plato.stanford.edu/entries/logic-classical/",
        note: "Read the semantics for quantified formulas and the standard equivalences, and note that each negation equivalence follows from the truth conditions rather than from a separate rule.",
      },
    ],
    visual: {
      title: "Writing the negation before objecting",
      description: "A three-step discipline for turning disagreement into a testable counterclaim.",
      steps: [
        "Copy the general claim being disputed and underline its quantifier.",
        "Write the precise negation, marking the witness or the universal it requires, and state the domain.",
        "Say what evidence would establish that witness, or what would show that no witness exists.",
        "Check the strong opposite claim against the same evidence, and set it aside if it needs more than you have.",
      ],
    },
  },
  '31': {
    explanation: "The traditional analysis treats knowledge as justified true belief: the belief must be true, the believer must have justification for it, and the belief must be held on that basis. Gettier-style cases are offered as counterexamples, since justification and truth can coincide through an accident. The shape of such a case is always the same. The believer has reasons that make the belief reasonable, the belief is true, and the route connecting the reasons to the truth is defective in a way the believer cannot see from the inside. The challenge is therefore not that the believer lacks all reasons, which would make the case uninteresting, but that the reasons do not stand in the right relation to the fact believed. Proposed repairs take several forms. Reliability accounts require that the belief be produced by a process that generally yields truth. Safety accounts require that the belief could not easily have been false. Defeasibility accounts require that there be no true proposition which, if added to the evidence, would undermine the justification. Each repair faces objections of its own, and none should be presented as an uncontested final definition of knowledge, since the debate remains open.",
    example: "A reliable-looking clock stopped earlier, and you consult it at the moment its hands happen to show the correct time. Your belief is true, and it is ordinarily supported, since looking at a clock is the normal way to find out the time and nothing visible marks this clock as broken. Yet the truth of the belief is accidental relative to the method you used: had you looked a minute earlier you would have been wrong, and the same reading would have been mistaken. A functioning clock would connect your reading to the changing time itself, so that the belief tracks the fact rather than coinciding with it. Notice what the case does not say. It does not say the clock reader was unreasonable, and it does not say the belief was false. The defect lies in the connection between evidence and truth, which is exactly what the classic analysis leaves out.",
    depth: {
      definitions: "Justified true belief is the traditional three-part analysis of knowledge. A Gettier case is a situation in which all three conditions hold and the belief still seems not to be knowledge. Epistemic luck is the dependence of a belief's truth on factors outside the believer's control or awareness. Reliability is the tendency of a belief-forming process to produce true beliefs. Safety is the condition that a belief could not easily have been false.",
      mechanism: "The cases work by separating the justification from the truth. The evidence supports a proposition that is in fact false, and the belief is true for an unrelated reason, so the two conditions are satisfied independently. Any repair therefore has to add a condition linking the two, which is why reliability and safety are formulated as claims about how the belief would have fared across nearby cases rather than about how things actually happened. Judging whether such a condition is too strong or too weak is the substance of the dispute.",
      secondExample: "A visitor asks which building contains the archive and is told the second building on the left. Unknown to the informant, the archive has moved, and the second building now holds a different office. Unknown to everyone, the archive is due to move back the following week, so the answer describes where it will be. The visitor's belief is true in a sense, based on a reasonable consultation, and connected to the fact only by a coincidence that nobody knew about.",
      mistake: "The common error is to dismiss the cases by pointing out that the belief is true, which is stipulated rather than disputed. Another is to treat the cases as showing that justification is irrelevant, when they show only that justification plus truth is not sufficient. A third is to adopt one repair as settled, since reliability, safety and defeasibility versions all face live objections.",
      application: "Take a belief you formed recently on good evidence and ask how it would have fared if the world had been slightly different. Would the same method have led you to a different belief just as confidently? If so, note the respect in which your confidence rests on the world cooperating, and say what check would reduce that dependence rather than merely increasing your confidence.",
      summary: "Gettier cases show justified true belief can be held while the route to truth is accidental. Reliability, safety and defeasibility are repairs under dispute, not settled answers.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, The Analysis of Knowledge",
        url: "https://plato.stanford.edu/entries/knowledge-analysis/",
        note: "Read the sections on the justified true belief analysis and on Gettier cases, then the survey of responses, which presents the repairs as competing proposals rather than as a solution.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, The Value of Knowledge",
        url: "https://plato.stanford.edu/entries/knowledge-value/",
        note: "Read the discussion of why knowledge is worth more than lucky true belief, which is a second route into the same problem and a useful test of any proposed repair.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Virtue Epistemology",
        url: "https://plato.stanford.edu/entries/epistemology-virtue/",
        note: "Read the introduction and the account of knowledge as true belief arising from intellectual virtue for the main alternative strategy of locating the defect in the agent rather than in the relation.",
      },
    ],
    visual: {
      title: "Diagnosing the defective connection",
      description: "A four-step reading of a Gettier-style case that keeps justification and truth separate.",
      steps: [
        "Write the belief, the evidence supporting it and the fact that makes it true on three separate lines.",
        "Ask whether the evidence would still have supported the belief if the fact had been otherwise.",
        "Identify the accidental step, meaning the part of the route the believer could not have detected.",
        "Check each proposed repair against the case, and record which one it excludes and whether it also excludes beliefs you want to count as knowledge.",
      ],
    },
  },
  '32': {
    explanation: "A defeater is information that weakens a justification, and the two main kinds work in opposite directions. A rebutting defeater supports the opposite conclusion, so it gives you a reason to believe the negation of what you believed. An undercutting defeater attacks the evidential connection, giving you a reason to think the source could not support the claim in question, without necessarily supporting any alternative. The distinction changes what rationality requires. If your reason to believe P is rebutted, the rational response may be to believe not P. If your reason is undercut, the rational response is usually to suspend judgment, because the information removes support without supplying a replacement. A good test is to ask whether the new information concerns the claim itself or the source's ability to bear on it. A second test is what the new information would let you conclude on its own, since undercutting evidence often licenses nothing more than a reduction of confidence.",
    example: "A photograph seems to show a blue fabric. A trustworthy physical inspection reporting that the fabric is red is rebutting evidence, since it supports the opposite claim. Learning instead that the camera applied an unknown color filter undercuts the photograph as evidence of color, and it does not by itself establish red, green or any other colour. The difference in rational response is easy to see once the two are placed side by side. After the inspection, believing red is warranted. After the discovery of the filter, the photograph has lost its force, and the colour is unknown until independent evidence arrives. Someone who concludes from the filter that the fabric is red has taken undercutting evidence and treated it as though it supported a specific alternative. That is the characteristic error this distinction exists to prevent.",
    depth: {
      definitions: "A defeater is information that reduces the support a body of evidence gives a belief. A rebutting defeater supports the negation of the belief. An undercutting defeater challenges the connection between the evidence and the belief. Suspension of judgment is the state of neither believing nor disbelieving. Higher-order evidence concerns the reliability of the process that produced the first-order belief.",
      mechanism: "The two defeaters act on different parts of an inference. An inference has premises and a link from those premises to a conclusion; a rebutting defeater attacks the conclusion, while an undercutting defeater attacks the link. Because the link is what carries the justification, removing it leaves the believer without a basis, but it does not install a different basis. This is why the undercut case typically ends in suspension rather than in a new belief, and why the search for new evidence is the natural next step.",
      secondExample: "A witness reports that a door was locked. Evidence that the witness was elsewhere at the time undercuts the testimony. Evidence that the door was found open rebuts the claim. If both arrive together, the undercutting information removes the support of the testimony while the rebutting information supports the opposite, and the combined state calls for a careful statement about what is now supported by what.",
      mistake: "The frequent error is to treat every defeater as rebutting, so that any loss of support is converted into support for the opposite conclusion. The mirror error is to accept a rebutting defeater as sufficient when it comes from a source with its own reliability problems. A third is to think that a defeated justification leaves no belief at all, when what it leaves is a belief held without adequate support.",
      application: "Take a belief you hold on someone's word. Ask what information would show the claim false, and what information would show the person could not have known. Write one of each. Notice that the two lists are different, and that the second usually calls for holding the question open rather than for asserting the opposite.",
      summary: "Rebutting evidence supports the opposite claim; undercutting evidence removes the support without replacing it. Ask which part of the inference the new information attacks.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Disagreement",
        url: "https://plato.stanford.edu/entries/disagreement/",
        note: "Read the sections that use undercutting and rebutting defeat in the epistemology of disagreement for worked cases where the distinction decides what a rational response looks like.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Evidence",
        url: "https://plato.stanford.edu/entries/evidence/",
        note: "Read the survey of evidential support and the discussion of defeat for a systematic account of how evidence can bear on a claim indirectly by bearing on the support relation itself.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Epistemological Problems of Testimony",
        url: "https://plato.stanford.edu/entries/testimony-episprob/",
        note: "Read the sections on the conditions under which testimony provides justification for a clear account of what counts as evidence against a source rather than against its claim.",
      },
    ],
    visual: {
      title: "Sorting a defeater",
      description: "A three-step classification that tells you whether to change the belief or to suspend it.",
      steps: [
        "Write the belief and the evidence currently supporting it on two lines.",
        "Write the new information, then ask whether it bears on the claim itself or on the source's ability to support the claim.",
        "If it bears on the claim, state what opposite conclusion it supports; if it bears on the source, state what the belief now rests on.",
        "Decide whether the warranted response is a new belief or a suspension, and note what independent evidence would resolve the question.",
      ],
    },
  },
  '33': {
    explanation: "Epistemic internalism emphasizes factors accessible from the believer's own perspective. On such views what justifies a belief is something the believer can in principle become aware of, such as the evidence they possess or the reasons they could cite. Epistemic externalism allows justification or warrant to depend on factors the believer need not identify at all, such as whether the process producing the belief actually tends to yield truth, or whether the belief is appropriately connected to the fact. There are multiple versions of each position, and the labels cover disagreements about which factors matter as well as about whether they must be accessible. The dispute is not whether reasons ever matter. It is whether accessible reasons exhaust what makes a belief epistemically good, and each side has costs to explain. The internalist must explain how a believer with the same experience as a deceived one is epistemically better off simply because the world cooperates. The externalist must explain how a belief can be epistemically good while the believer cannot tell that it is.",
    example: "Two people have indistinguishable visual experiences: one sees normally, the other is systematically deceived by an elaborate arrangement of mirrors. From the inside the cases are identical, since the experiences, inferences and capacities are the same. An access-focused view can assign similar internal justification to both, because the same reasons are available to each, and it then adds that only one of their beliefs is true. A reliability-focused view can distinguish them, because the process in the first case is connected to the truth and the process in the second is not. Their disagreement concerns the standard rather than the stipulated experiences. Neither side denies the phenomenology, and neither side denies that one person's belief is true. They differ about what the epistemic evaluation is evaluating, and about whether a fact the person cannot see can make the difference.",
    depth: {
      definitions: "Internalism about justification holds that justifying factors must be accessible to the believer in reflection. Externalism holds that at least some justifying factors need not be. Access is the availability of a reason to reflection. Warrant is whatever turns true belief into knowledge on externalist accounts. Reliability is a process's tendency to produce true beliefs.",
      mechanism: "The dispute is generated by the gap between what a person can check and what makes their belief likely true. Any theory that ties justification to accessibility gains a practical virtue, since justification can be assessed from the first-person point of view. Any theory that ties justification to reliability gains a connection to truth, since a belief supported entirely by reasons that do not track the world would be internally tidy and epistemically worthless. Most positions try to keep both virtues by distinguishing justification from warrant, and the argument then concerns how the two relate.",
      secondExample: "A student solves a puzzle by a method that works only for the case at hand and would fail on a slightly different case, while another uses a general method. Both can cite the same reasoning steps. An access view finds the same justification in each, while a reliability view rates the general method higher, because it would have produced a correct answer across a wider range.",
      mistake: "The common error is to suppose that externalism makes reasons irrelevant, when most externalist views are accounts of what makes a reliable process reliable and are full of reasons. The mirror error is to suppose internalism is exempt from the truth connection, since an internalist who claims that justified belief tends to be true owes an argument for that connection. A third error is treating the labels as two positions when each covers a family.",
      application: "For a belief you hold, separate what you could cite in its favour from the facts about how you came by it that you cannot check directly. Then ask which of the two lists a colleague would need in order to judge whether you are justified. Your answer will usually include both, which is a reason to be suspicious of any argument that claims only one of them matters.",
      summary: "Internalists require justifying factors to be accessible; externalists allow actual reliability or connection to truth to do the work without the believer being able to verify it.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Internalist versus Externalist Conceptions of Epistemic Justification",
        url: "https://plato.stanford.edu/entries/justep-intext/",
        note: "Read the opening formulations of both positions and the survey of hybrid views, which is the clearest short treatment of what actually divides the two families.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Reliabilist Epistemology",
        url: "https://plato.stanford.edu/entries/reliabilism/",
        note: "Read the statement of the view and its motivations for a worked example of a specifically externalist standard, including the arguments offered for allowing inaccessible facts to matter.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Skepticism and Content Externalism",
        url: "https://plato.stanford.edu/entries/skepticism-content-externalism/",
        note: "Read the introduction for a case in which external facts about a believer's environment bear on epistemic evaluation, which shows how far the externalist strategy can be pushed.",
      },
    ],
    visual: {
      title: "Two standards, one case",
      description: "A three-step comparison of what each standard says about the deceived and the accurate perceiver.",
      steps: [
        "Describe a case in which two believers have identical experiences but differ in whether their beliefs are true.",
        "List the reasons each believer could cite, and mark the list as identical or different.",
        "List the facts about each belief's connection to the world, and mark which of those the believer could check.",
        "Say what an internalist and an externalist each conclude, then write what each position owes in explanation.",
      ],
    },
  },
  '34': {
    explanation: "Reliabilism connects justified belief with truth-conducive belief-forming processes: a belief is justified when it results from a process that generally produces true beliefs. The theory is attractive because it explains why perception, memory and inference count as sources while wishful thinking does not, and because it does so without requiring the believer to have checked the reliability. It then faces a specification problem. A process can be described at many levels of generality, and the descriptions have different reliability profiles. Vision, vision in dim light and this single observation are three descriptions of one event, and the first may be highly reliable, the second marginal and the third reliable by stipulation. The generality problem asks which description is epistemically relevant, and it is a real problem because the answer must be principled rather than chosen after the reliability verdict is known. A description that guarantees success, such as the process that produced this correct answer, tells us nothing. A description so specific that no process could recur makes reliability undefined.",
    example: "A reader identifies a label in fog. Classified as ordinary reading, the event belongs to a highly reliable process. Classified as reading faint labels in fog, it belongs to a process with a much weaker record. The description chosen therefore decides the verdict, and the choice cannot be made by looking at how the event turned out, since that is what the verdict is supposed to explain. Describing the event as the process that produced this correct answer makes the classification circular, because the description has already assumed the outcome. The example makes the problem concrete: without a rule for choosing among descriptions, the theory can be applied in different ways to the same case. The point is not that reliabilism is refuted, since several proposals for ranking descriptions are on offer, but that the theory is incomplete without one.",
    depth: {
      definitions: "Reliabilism is the view that a belief is justified when produced by a reliable process. A process type is a kind under which a particular belief-forming event is classified. Reliability is a tendency to produce true beliefs over a range of cases. An accidental success is a correct outcome that does not reflect the general tendency of the process.",
      mechanism: "The theory evaluates events by placing them under kinds, and every event falls under several kinds at once. A kind must be broad enough for its reliability to be estimable from a record and narrow enough to be relevant to the case at hand. The tension between those requirements is the source of the problem. Selection principles usually appeal to the kind the agent could have been expected to employ, or to the kind that explains the outcome, but each principle faces counterexamples that the others handle.",
      secondExample: "A student guesses a multiple-choice answer correctly. Described as guessing, the process is unreliable and the belief is unjustified. Described as a process that happens to have produced a correct guess, the process is reliable by stipulation. Described as elimination of some options on grounds, only part of the episode is a process at all. Each classification changes both the verdict and whether the case is even evidence about the process.",
      mistake: "The common error is to choose the description after seeing the outcome, which makes the account unfalsifiable. A second is to conclude from the problem that any belief formed by an unreliable-seeming process in one instance is unjustified, when one instance is sparse evidence about a process type. A third is to treat reliability as infallibility, which no version of the view requires.",
      application: "Take a belief you formed by a method you trust, and describe the method three times at increasing levels of specificity. Then ask which description you would have given before you knew the outcome. The description you would have given in advance is the one your claim to justification actually rests on, and the exercise shows how much the trust depends on that level being the right one.",
      summary: "Reliabilism needs a principled process type. Describe the process in advance, because a description chosen after the verdict guarantees the answer and explains nothing.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Reliabilist Epistemology",
        url: "https://plato.stanford.edu/entries/reliabilism/",
        note: "Read the statement of the view and the objections section, where the generality problem is stated and several proposed solutions are weighed against each other.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Internalist versus Externalist Conceptions of Epistemic Justification",
        url: "https://plato.stanford.edu/entries/justep-intext/",
        note: "Read the discussion of process reliability as an externalist standard for the contrast between this approach and standards that require accessible reasons.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Virtue Epistemology",
        url: "https://plato.stanford.edu/entries/epistemology-virtue/",
        note: "Read the accounts that define epistemic virtue in terms of reliable faculties, which is where a possible answer to the specification problem is developed.",
      },
    ],
    visual: {
      title: "Three descriptions of one process",
      description: "A four-step exercise in specifying a process type before evaluating its reliability.",
      steps: [
        "Describe one belief-forming episode in a sentence, with no evaluative words in it.",
        "Write two further descriptions at a broader and a narrower level of generality.",
        "Estimate how reliable each description would be from cases you have actually seen, and mark which estimate you could defend.",
        "Compare the verdicts for each level, and record which level you would have chosen before knowing whether the belief was correct.",
      ],
    },
  },
  '35': {
    explanation: "If every reason needs a further reason, justification appears to regress indefinitely, and three families of theory respond. Foundationalism stops the regress at basic justified beliefs, claiming that some beliefs are justified without being inferred from others, whether by experience, by self-evidence or by some other immediate warrant. Coherentism denies that the chain is the right picture and emphasizes mutual support within a system, so that a belief is justified by its place in a network whose elements support one another. Infinitism permits the chain to continue without end, holding that an infinite series of available reasons can justify as long as the series is non-repeating and each item is defensible. These are families rather than single labels, and each has versions that differ over what the stopping point or the network is supposed to be. Each also owes an account of why its structure connects to truth rather than to arbitrary assumption or to an internally consistent fiction, and that debt is where the interesting arguments lie.",
    example: "Asked why you trust a document, you cite an archive where it was held; asked why you trust the archive, you cite its cataloguing records; asked why those records are reliable, you cite their method of compilation. Foundationalism stops somewhere in that sequence, and the stopping point must be defended as basic rather than merely convenient, which raises the question of why direct observation or a record of procedure is basic. Coherentism stops asking for a chain and instead asks whether the document, the archive, the catalogue and the wider body of belief fit together, which raises the question of independent contact with the world. Infinitism keeps the chain going and must explain how an unending series ever terminates the demand for justification. Notice that the same exchange generates the pressure for all three, and that no answer has yet been assumed.",
    depth: {
      definitions: "A regress of reasons is a series in which each justification requires a further justification. A basic belief is one justified without being inferred from another belief. Foundationalism holds that all justified beliefs rest ultimately on basics. Coherentism holds that justification is a property of a system of mutually supporting beliefs. Infinitism holds that justification may be an infinite, non-repeating series of reasons.",
      mechanism: "The regress is generated by a principle that asks for a reason for each reason. Rejecting the principle produces foundationalism, restricting its scope produces coherentism, and accepting its endlessness produces infinitism. Each option has a cost. Foundationalism must explain how an unjustified belief can confer justification. Coherentism must explain why coherence is evidence of truth rather than of internal tidiness. Infinitism must explain how an infinite series can be completed by any finite thinker, or in what sense it could be available.",
      secondExample: "A mathematics student justifies a step by a rule, the rule by a theorem, and the theorem by axioms. Stopping at axioms is a foundationalist structure, and the axioms are accepted without proof of the usual kind. A legal argument works differently: a conclusion is supported by a statute, the statute by a principle, and the principle by its fit with other decided cases, in a network in which no single element is basic and each gains support from the rest.",
      mistake: "The usual error is to treat the three families as three easy options of which one is obvious. Another is to think that a coherent system must be attached to nothing, when many coherence theories include constraint from experience. A third is to assume that foundationalism requires certainty about its basic beliefs, when several versions require only that basics be non-inferentially justified.",
      application: "Take a belief you consider well supported and write the chain of reasons behind it until you reach something you cannot support further. Note what that stopping point is, whether it is an experience, a principle or another belief, and whether you could defend it as basic. Then ask what would change if that stopping point turned out to be false, which shows how much of the chain rests on it.",
      summary: "The regress forces one of three structures: basic beliefs, a coherent system, or an infinite series. Each owes an account of why its structure connects to truth.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Foundationalist Theories of Epistemic Justification",
        url: "https://plato.stanford.edu/entries/justep-foundational/",
        note: "Read the statement of foundationalism and the objections about basic beliefs for a precise account of what a stopping point has to be in order to stop anything.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Coherentist Theories of Epistemic Justification",
        url: "https://plato.stanford.edu/entries/justep-coherence/",
        note: "Read the formulations of coherence and the objection from the isolation of a coherent fiction, which is the challenge this lesson names directly.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Infinite Regress Arguments",
        url: "https://plato.stanford.edu/entries/infinite-regress/",
        note: "Read the account of when a regress is vicious and when it is benign, since that distinction is what an infinitist needs in order to make an endless series of reasons acceptable.",
      },
    ],
    visual: {
      title: "Following one chain to its end",
      description: "A four-step trace that reveals which structure a chain of reasons actually has.",
      steps: [
        "Write a belief you consider well supported and the first reason for it.",
        "Continue asking for the reason behind each reason until you cannot continue, and mark where you stopped.",
        "Classify the stopping point as an experience, a basic principle, a belief supported by the rest of your system, or a series you would carry on.",
        "State what would be lost if the stopping point were false, and write one objection that a rival structure would raise against it.",
      ],
    },
  },
};
