import type {LessonExpansion} from '../lesson-expansion';

/**
 * Philosophy lessons 36 to 60, the late section of the programme: social epistemology,
 * philosophy of science, normative ethics and the capstone. Each expansion keeps the claim
 * the short lesson already made and keeps its vocabulary, so the stub gains the teaching
 * around it rather than becoming a different lesson. Positions that are genuinely disputed
 * are set out with the objections each side faces, and nothing here settles a live argument
 * in the author's own voice. Since these lessons sit at the end of the course, they refer
 * back to the earlier levels rather than re-teaching them.
 */
export const subject = 'philosophy';

export const expansions: Record<string, LessonExpansion> = {
  '36': {
    explanation:
      "Almost everything you know about the world arrived secondhand: that a medicine has a given side effect, that a city lies on a river, that a theorem was proved in a particular century. Testimony is the channel, and the epistemology of testimony asks what makes accepting a report reasonable. Reductionist approaches answer that a report earns acceptance only when you have non-testimonial grounds for trusting the source, together with an observed record of reliability in that domain. Anti-reductionist approaches answer that testimony carries a defeasible entitlement: you may accept what you are told by default, as you accept what you seem to see, and the burden falls on whoever wants to raise a doubt. The two positions differ about the default, not about the goal, and the lesson keeps both of them honest by insisting that neither licenses credulity. Whatever the default, you are answerable for the reports you rely on. The practical checks are competence, sincerity, opportunity to know, and independence, and independence is the one most often skipped: a hundred repetitions of a single report are one observation wearing a hundred coats. Source tracing, not tallying, is the discipline.",
    example:
      "Three news summaries report that an unnamed witness saw a container loaded at night. Read separately they look like three confirmations, and a reader who counts outlets will raise confidence three times. Read carefully, each summary attributes the claim to the same unnamed witness, and two of them quote a single wire report filed the previous day. The agreement is real, but it is agreement about wording rather than agreement about the world, and it tells you that the copying was faithful, not that the witness was. Two features of the first report should have been checked instead. Did the outlet have an independent route to the event, or only to the wire? And did the witness have the opportunity to see what is attributed to her, from that position, at that hour? A fourth account from a driver who happened to be at the gate supplies something different in kind: a second evidential route. It may be less polished, less confident and less quotable, and it is worth more for corroboration, because it can fail independently of the first.",
    depth: {
      definitions:
        "Testimony is a report offered as evidence, spoken or written, that a hearer is asked to accept on the speaker's say-so. Reductionism about testimony holds that such acceptance needs support from non-testimonial evidence and an observed track record. Anti-reductionism holds that hearers have a defeasible entitlement to accept, defeasible meaning it can be defeated by specific doubts. Competence concerns whether the source could form the belief; sincerity, whether the source reports what they believe; opportunity, whether the source was positioned to observe; independence, whether two reports trace to separate routes.",
      mechanism:
        "A report travels through a channel, and the channel has three joints that can fail separately: the source's access to the fact, the source's honesty in reporting it, and the hearer's understanding of what was said. A failure at any joint is enough, which is why a confident, sincere, articulate source can still transmit nothing. Independence is a fourth matter, and it is about the shape of the whole body of reports rather than any one of them. Two reports are independent when their errors would not coincide, that is, when they do not share a source, an instrument, an incentive or an author. Counting reports instead of routes converts one failure into apparent consensus.",
      secondExample:
        "A hospital circulates a safety alert about a device, and the alert is repeated in three professional bulletins, a regulator's summary and two conference talks. Every one of them descends from a single incident report filed by one technician. The repetition is useful, because it shows the alert reached people and was taken seriously, but it adds no new evidence about whether the device fails. What would add evidence is a second incident from a different hospital, an independent bench test of the mechanism, or maintenance records showing the same fault arising separately. The correct response to the repetition is to keep the belief provisional and to say precisely what kind of second route would raise it.",
      mistake:
        "The common error is counting voices rather than tracing routes, which is easy to dress up as diligence: many sources were consulted, each was read carefully, and the conclusion still rests on one origin. The opposite error is equally common among careful people, namely refusing any report that cannot be verified firsthand. That standard cannot be met for most of what anyone knows, and it is self-undermining, since the arguments for it were themselves learned from books. A defeasible default plus attention to the four checks is the workable middle.",
      application:
        "Use the checks when you read anything that cites sources. Ask which claims rest on a single origin, whether the outlet had its own route, and whether the expert quoted had the opportunity to know. The same discipline governs expert deference in medicine, law and engineering: the question is rarely whether the expert is intelligent, and usually whether they are positioned, competent and unbiased on this specific question.",
      summary:
        "Testimony carries most of what we know. Acceptance is reasonable when competence, sincerity, opportunity and independence are assessed, and repetition of one origin is one observation, not many.",
    },
    readings: [
      {
        title: "Epistemological Problems of Testimony",
        url: "https://plato.stanford.edu/entries/testimony-episprob/",
        note:
          "Sets out the reductionist and anti-reductionist positions and the arguments about whether a hearer needs positive evidence for each source, which is the dispute this lesson sits inside.",
      },
      {
        title: "Evidence",
        url: "https://plato.stanford.edu/entries/evidence/",
        note:
          "Read for how evidence bears on a claim and how evidence about your own reasoning enters, which is the general frame for treating a report as a route rather than a vote.",
      },
    ],
    visual: {
      title: "Tracing a claim to its evidential routes",
      description:
        "A short sequence for turning a pile of reports into a map of how many independent routes support the claim, and where the claim remains single-sourced.",
      steps: [
        "List every report you have, and write the exact factual claim each one makes, since reports often agree in tone and differ in content.",
        "For each report, ask where its factual basis came from: a witness, a document, an instrument, or another report you already listed.",
        "Group the reports that share an origin, then count groups rather than items, and note that each group is one observation however many outlets repeat it.",
        "For each independent group, check competence, sincerity and opportunity to know, and record which of the three is uncertain.",
        "State which part of the claim rests on one route only, and name the kind of second route that would genuinely raise your confidence.",
      ],
    },
  },
  '37': {
    explanation:
      "Two people who have looked at the same evidence and are equally competent can still reach opposite conclusions. Call them epistemic peers: roughly equal in the relevant evidence and in the relevant competence for this question, not equal in intelligence, education or virtue generally. The question is what each should do on learning of the other's verdict. Conciliationist views say that the disagreement is itself evidence that one of you has misstepped, and since neither can tell in advance whose reasoning failed, both should move toward the middle, which in the pure case means suspending judgment. Steadfast views allow a party to keep her confidence in some circumstances, typically when she has reason to think her own reasoning was careful and the peer's was not. The lesson adds the difficulty that keeps the debate alive: peerhood has to be assessed independently of the verdict, and it is tempting to conclude that anyone who disagrees was never really your peer. That inference assumes your own correctness and makes the position unfalsifiable. Disagreement is higher-order evidence, evidence about the reliability of your reasoning rather than about the first-order facts, and higher-order evidence can be strong without being decisive.",
    example:
      "Two careful readers are asked what a contract clause means. The sentence is ambiguous: a modifier could attach to the list or to its final item. Each reads it twice, each has the same training, and they come out opposite ways. On discovering this, neither should simply repeat the conclusion more loudly. Each has learned something about the difficulty of the sentence, and each has reason to recheck the scope of the modifier, the surrounding definitions and the document's drafting history. Now suppose that in the course of rechecking one reader finds a paragraph, omitted from the version the other was given, that fixes the drafting convention. The disagreement has not been resolved by majority or by seniority; the evidential situation itself has become asymmetric. The reader with the full document has a specific reason to keep her reading, and the other has a specific reason to revise. Notice which discovery did the work: unequal access to relevant evidence, which bears on peerhood, and not the mere fact that a disagreement existed.",
    depth: {
      definitions:
        "Epistemic peers are parties roughly equal in the relevant evidence and the relevant competence for a particular question. Conciliationism holds that peer disagreement rationally requires reduced confidence, often suspension. Steadfastness holds that one may sometimes retain confidence despite peer disagreement. Higher-order evidence concerns the reliability of your own reasoning rather than the subject matter. A peerhood defeat is a discovered asymmetry in evidence, competence or access that removes the peer relation without appealing to who turned out right.",
      mechanism:
        "The pressure comes from the fact that your reasoning is opaque to you: you cannot inspect your inference for errors and certify it clean, since the inspection uses the same faculty. A competent dissenter is therefore a partial test of your process, and one that costs you nothing to run. The pressure is strongest when the disagreement is independent, that is, when the other party did not simply react to your argument, and when the question is one on which people with equal training reliably diverge. It is weakest when the disagreement is explained by a difference in access, interest or effort, in which case peerhood fails before the conciliation question arises.",
      secondExample:
        "Two auditors derive the same tax figure from the same ledger and get different totals. Before either publishes, they compare. One finds she had read a column of credits as debits; the disagreement dissolves and the error is localised, which is what happens when the question has a checkable answer. Suppose instead that both computations are internally sound and the difference turns on a judgement about how to classify a novel transaction. Here the asymmetry cannot be found by rechecking, and each has learned something about the fragility of her own classification. Reduced confidence is the honest response, together with a written statement of what evidence would settle the classification.",
      mistake:
        "The decisive mistake is defining a non-peer as anyone who disagrees, which converts a substantive question into a definition and guarantees the appearance of consensus with yourself. A second mistake is treating conciliation as an arithmetic ritual, splitting the difference in confidence between two positions without asking whether the disagreement is independent or whether one party had better access. A third is over-conciliating: if you lower your confidence every time you meet a confident dissenter, including dissenters with visibly worse evidence, you will be moved by noise.",
      application:
        "Disagreement is the ordinary condition of technical work: code review, clinical second opinions, forecasts, editorial judgement. The discipline is to state the question narrowly, fix the evidence set each party actually had, compare competence and access, and only then ask whether confidence should move. Where the disagreement persists symmetrically, say so, and record what would break the tie rather than pretending the question was settled.",
      summary:
        "Peer disagreement is higher-order evidence about your own reasoning. Assess peerhood by evidence and access rather than by verdict, and reduce confidence when the symmetry is real.",
    },
    readings: [
      {
        title: "Disagreement",
        url: "https://plato.stanford.edu/entries/disagreement/",
        note:
          "The survey of conciliationism and steadfastness, including the arguments about whether peer disagreement requires suspension and the objections each side faces.",
      },
      {
        title: "Evidence",
        url: "https://plato.stanford.edu/entries/evidence/",
        note:
          "Read the discussion of higher-order evidence, since the point of the lesson is that a peer's verdict is evidence about your reasoning rather than about the disputed facts.",
      },
    ],
    visual: {
      title: "Working a disagreement without begging the question",
      description:
        "A five step sequence that separates the question of peerhood from the question of who is right, so that confidence moves for a stated reason.",
      steps: [
        "State the disputed proposition narrowly, as a sentence that could be true or false, rather than as a topic or a stance.",
        "Fix the evidence set each party actually had, including documents, training and time, and note differences in access before discussing conclusions.",
        "Compare competence on this specific question, using track record and relevant expertise rather than general intelligence or seniority.",
        "If the symmetry holds, lower confidence toward the middle and say so explicitly; if it fails, name the exact asymmetry that removed peerhood.",
        "Record the tie-breaking evidence: the observation, document or calculation that would move both parties, and the conditions under which you would revise.",
      ],
    },
  },
  '38': {
    explanation:
      "The two forms of epistemic injustice are often run together, so keep them apart. Testimonial injustice is a defect in the allocation of credibility: a speaker's word is given less weight than it deserves because of identity prejudice, so the report is discounted by reference to who is speaking rather than to what is said or how it was established. The injustice is double. The speaker is wronged as a knower, and the audience loses a piece of information that was available to it. Hermeneutical injustice is different in structure: it concerns unfair disadvantage in making an experience intelligible, because the shared interpretive resources needed to describe it are absent or distorted. No individual need be prejudiced for the second to occur; a collective gap in the vocabulary can leave people unable to understand and to report something that has happened to them for a long time, and unable to persuade institutions to recognise it. The lesson's discipline is the important part. Not every disagreement, dismissal or hard conversation is an injustice. Identify the prejudice or the structural disadvantage, then show its epistemic effect: a lowered credibility judgement, or a genuine inability to articulate and be understood.",
    example:
      "A competent witness reports a safety failure and is described as irrational, over-emotional and unreliable, in a tone that nobody would use of a witness whose manner was different. The report is not shown to be inaccurate; the credibility judgement is simply lower, and it is lower in a way that tracks a stigmatised identity rather than the content of what was said. That is a credibility deficit driven by prejudice, and it is testimonial injustice. Notice what would count against the diagnosis: evidence that the report really was unreliable, or that the discounting followed a checkable methodological criterion rather than an impression of the person. Separately, consider a group of workers who experience a recurring form of interference that they can describe only by example, because the available vocabulary covers related but distinct harms. Their reports are hard to formulate and hard to hear, and the cost of that gap falls on them. No individual need be treated with contempt; the interpretive resources are the problem.",
    depth: {
      definitions:
        "Testimonial injustice is a credibility deficit that a hearer confers on a speaker because of identity prejudice. Identity prejudice is a prejudice that tracks a social group and is not specific to the individual. Hermeneutical injustice is unfair disadvantage in the intelligibility of one's experience, arising from an unequal participation in the practices that generate shared concepts. Interpretive resources are the vocabulary, categories and narratives a community shares. A credibility deficit is lower weight given to testimony than the evidence warrants.",
      mechanism:
        "Credibility is allocated through a fast judgement that mixes the hearer's impression of the speaker with the plausibility of the claim. Prejudice enters that judgement before it reaches content, so it does not need to be conscious, deliberate or articulated to do work. The structure of the second form is social rather than psychological. Concepts are generated and circulated unevenly, and groups that are excluded from the relevant institutions find their experience unnamed while everyone else's is named. The gap is then mistaken for the report's fault: a complaint that cannot be stated crisply is treated as vague rather than as unsupported by the shared repertoire.",
      secondExample:
        "Patients reporting a poorly distinguished pain pattern are often suspected of exaggerating, and the suspicion is denser for some groups than for others, which is the testimonial side. Meanwhile research and clinical vocabulary may have no settled category for the pattern, so even sympathetic clinicians have nothing to write in the record, and the cases drop out of the data that would generate the category. The two failures feed each other: the rhetorical absence makes the reports seem unreliable, and the perceived unreliability removes the incentive to build the vocabulary. A single case can involve both forms, which is why a careful diagnosis names each separately and says which institution would have to change.",
      mistake:
        "The usual error is inflation, calling any discounted opinion an injustice without identifying a prejudice or a structural disadvantage and without showing an epistemic effect. That move is unfair to the accused and it weakens the concept. The mirror error is deflation, requiring an intention to discriminate and then dismissing the concept when no culprit can be found, which misses structural cases entirely. In practice, the useful discipline is to ask three specific questions: which report was discounted, by how much, and on what basis was the discount made.",
      application:
        "The concepts are diagnostic tools for institutions more than for individuals. In complaint handling, ask whether comparable reports receive comparable weight. In hiring and peer review, ask whether judgements track evidence or manner. In medicine, ask whether the vocabulary available to patients and clinicians is sufficient to make their experience legible, and who carries the cost when it is not.",
      summary:
        "Testimonial injustice is a prejudiced credibility deficit; hermeneutical injustice is a gap in shared interpretive resources. Name the prejudice or the gap and the epistemic effect it produces.",
    },
    readings: [
      {
        title: "Feminist Social Epistemology",
        url: "https://plato.stanford.edu/entries/feminist-social-epistemology/",
        note:
          "Covers the credibility economy in detail, including how identity shapes the weight given to testimony and how gaps in interpretive resources are produced and distributed.",
      },
      {
        title: "Implicit Bias",
        url: "https://plato.stanford.edu/entries/implicit-bias/",
        note:
          "Reviews research on implicit bias and stereotyping, which is what someone must reason about when asked to show that a credibility judgement was distorted by prejudice.",
      },
    ],
    visual: {
      title: "Diagnosing which injustice you are looking at",
      description:
        "A sequence that forces the two forms apart and pins each one to a testable claim about credibility, vocabulary, or both.",
      steps: [
        "Identify the exact report or experience at issue, and write down the weight it was given compared with comparable reports.",
        "Ask whether the discount tracked the content of the report or the identity and manner of the speaker, and record the evidence either way.",
        "Ask separately whether the vocabulary needed to state the experience clearly exists, and if it does not, who was excluded from building it.",
        "Name the epistemic effect in each case, then state what evidence would count against the diagnosis.",
        "Identify the institution that could change, and state the smallest change that would alter the credibility allocation or the available concepts.",
      ],
    },
  },
  '39': {
    explanation:
      "Contextualism is a thesis about the word 'knows', not a thesis about the world. It holds that the truth conditions of a knowledge attribution can vary with the attributor's context, so that the same sentence about the same person can be true in one conversation and false in another without anything changing apart from the standards in play. What varies is which alternatives the attribution requires the subject to rule out, and how much evidence it demands. The claim is not that reality shifts when the stakes rise. It is also distinct from subject-sensitive views, which locate the practical facts in the subject's epistemic position: on that family of views, whether the subject knows depends on what is at stake for her, not only on the standards of whoever is speaking. The distinction matters for reading examples. Before judging one, fix three things: who is speaking, which alternatives count as relevant, and which evidence is held constant. Contextualism explains a real linguistic phenomenon without making knowledge arbitrary, and its opponents press the point that such attributions should have a stable extension. Whatever one concludes, the diagnosis of an example should say which of the three elements has moved.",
    example:
      "You remember that the museum usually opens at ten. A friend wandering past asks whether it is open, and you say you know it is. Nothing in that conversation turns on a rare closure, and the possibility of a private event for a member group is not on the table. Later in the day, someone is deciding whether to travel across the city for an irreplaceable exhibition and asks the same question. The same memory now feels insufficient, and the natural reply is that you are not sure and that they should check the website. The contextualist reading locates the shift in the standards governing the two knowledge attributions. In the first conversation, ordinary alternatives are relevant; in the second, the special closure becomes salient and the speaker demands that it be excluded. Nothing about the museum has changed, and nothing about the state of your memory has changed, apart from its being brought to bear on a more demanding question. A rival reading says your evidence was always insufficient and the first attribution was loose talk.",
    depth: {
      definitions:
        "Epistemic contextualism is the view that knowledge attributions are true or false only relative to a context of assessment, because the standards they invoke vary. Relevant alternatives are the counter-possibilities that an attribution requires the subject to exclude. A subject-sensitive view places practical facts in the subject's position rather than in the attributor's standards. An invariantist holds that knowledge attributions have the same truth conditions in every context. Salience is the availability of an alternative to a speaker's attention.",
      mechanism:
        "The mechanism is conversational rather than metaphysical: what a standard of knowledge requires is fixed by the questions a conversation is trying to settle. When a possibility becomes salient, an attribution that ignored it can strike speakers as going beyond what is warranted, and a denial becomes acceptable. Because the same evidence can be adequate for one question and inadequate for another, both attributions can be correct in their own setting. The cost of the view is that 'knows' then behaves in a way that ordinary predicates do not, and its defenders owe an account of why such variation is not simply a change of subject.",
      secondExample:
        "Two engineers discuss whether a bridge will hold. In an office conversation about whether the design is broadly sound, one says the team knows it will hold. At the signing meeting, with the same calculations on the table, someone asks whether they know it will hold given an unusual load combination, and the honest answer becomes that they do not know yet. Same people, same evidence, same bridge. A contextualist describes the change as a shift in the standard the second conversation imposes. A subject-sensitive view would ask, instead, what is at stake for the engineers, and would treat the practical situation as part of the epistemic position. Both descriptions preserve the evidence; they disagree about where the variability lives.",
      mistake:
        "The misreading to avoid is thinking contextualism says knowledge changes when we talk about it, which makes the view sound like magic. Speakers do not alter the world; they operate a standard that was vague all along. A second error is treating stakes as automatically decisive, as though any anxious speaker can raise the bar indefinitely. A third is to assume the debate is settled, since strong invariantist and relativist alternatives remain live, and the example above is not a refutation of either.",
      application:
        "The lesson is useful whenever a discussion heats up around who knew what. In law, in engineering sign-off and in journalism, the standard of evidence applied is often left implicit and then disputed later. Stating the standard, the alternatives that must be excluded, and the evidence held constant converts a quarrel about character into a tractable question.",
      summary:
        "Contextualism locates variability in the standards governing knowledge attributions, not in reality. Fix who is speaking, which alternatives matter and what evidence stays fixed.",
    },
    readings: [
      {
        title: "Epistemic Contextualism",
        url: "https://plato.stanford.edu/entries/contextualism-epistemology/",
        note:
          "States the contextualist position precisely, distinguishes it from subject-sensitive invariantism, and sets out the main objections it has to answer.",
      },
      {
        title: "The Analysis of Knowledge",
        url: "https://plato.stanford.edu/entries/knowledge-analysis/",
        note:
          "Background on what a knowledge attribution asserts and what justification contributes, useful for locating exactly which component context is said to affect.",
      },
    ],
    visual: {
      title: "Reading a stakes example without confusion",
      description:
        "A sequence for diagnosing a contested knowledge attribution by separating the speaker, the alternatives and the evidence.",
      steps: [
        "Write the attribution as a sentence with the subject, the proposition and the evidence that supports it.",
        "Identify the attributor, since contextualism asks whose standards are in play rather than whose life is affected.",
        "List the alternatives the attribution must rule out, and note which became salient and why.",
        "Hold the evidence and the facts of the case fixed, and ask what changed when the standard changed.",
        "Compare the contextualist reading with a subject-sensitive reading, and say which one fits the example better and what would decide it.",
      ],
    },
  },
  '40': {
    explanation:
      "An epistemic audit is the deliberate assembly of every tool from the earlier epistemology lessons onto one claim. Its aim is not a verdict on the claim's truth but a calibrated judgement about how much of it to accept, what it rests on, and what would change your mind. Four threads are traced. First, origin: where did this claim begin, and how many independent routes lead from there to you. Second, inferential route: which steps turned the evidence into the claim, and are those steps valid, as the logic lessons demanded, rather than merely persuasive. Third, defeaters: whether a challenge rebuts the claim by attacking its support, or undercuts it by attacking the channel, as lesson thirty-two distinguished. Fourth, residual uncertainty: what remains unknown after all of that, stated specifically rather than as a mood. Luck deserves a place too, since a supported belief can still be accidentally right. The output is a narrow judgement with revision conditions: this part is well supported, this part is not, and here is the evidence that would move me.",
    example:
      "A historical claim appears in several articles: that a particular harbour was used for a specified trade in a given decade. Every article cites the same memoir, written fifty years afterwards by someone who worked at the harbour and who is the only named source. The memoir itself is a genuine first-hand document, so dependence on it is not a scandal; it is simply one route. Two things then matter. The author had access, which supports competence and opportunity, but wrote long afterwards, which bears on memory and on the temptation to fit events to a later purpose. Second, a dated letter from a merchant, written in the period and independently preserved, conflicts with one detail of the memoir's account. An audit does not resolve this by majority of articles or by dismissing the memoir wholesale. It separates three things: the dependence of the articles on one route, the specific limitation of memory, and the specific conflict in one detail. The judgement is consequently narrower than the original claim, and the next step is a named piece of evidence.",
    depth: {
      definitions:
        "An epistemic audit is a structured review of a claim's origin, inferential route, defeaters and remaining uncertainty. A rebutting defeater gives positive evidence against the claim; an undercutting defeater attacks the support or the channel without addressing the claim directly. Independence here means separate evidential routes rather than separate documents. Calibration is the alignment between the confidence you express and the track record of that kind of judgement. A revision condition is a statement of which evidence would change the judgement.",
      mechanism:
        "The audit works by making the structure of the support visible before the conclusion is stated, because confidence is normally set by impressions of the conclusion rather than by the support. Writing the origin as a tree, and the inference as a chain, exposes the two places where audits usually find trouble: a cluster of reports that is really one node, and a step in the chain that is plausible but not valid. Defeaters are then placed against the right part of the structure, which is what determines whether they lower confidence a little or dismantle a section.",
      secondExample:
        "A workplace claim circulates: that a supplier's components fail at twice the industry rate. An audit finds the figure from one internal analysis, which drew on complaint records that only capture failures customers bothered to report. The inference from complaints to a failure rate is invalid without an assumption about reporting behaviour, and that assumption is unstated. Two later memos repeating the figure descend from the same analysis rather than adding evidence. The audited judgement is narrower and more useful than the original: complaints are elevated for this supplier, but the rate claim is unsupported until a denominator exists.",
      mistake:
        "The characteristic failure is theatrical scepticism, in which the audit becomes a performance of doubt that ends in the declaration that nothing can be known. That is not calibration; it discards the distinction between well supported and unsupported along with everything else. The opposite failure is audit as decoration, listing sources and doubts without letting either change the stated confidence. A genuine audit ends with a specific, bounded judgement and a named piece of evidence that would revise it.",
      application:
        "Audits are worth running before any consequential decision that rests on a body of evidence: a procurement decision, a policy memo, a diagnosis, a research programme's central claim. The written output should fit on one page: the claim stated narrowly, the routes to it, the inference, the live defeaters, the residual uncertainty, and the revision conditions.",
      summary:
        "Audit a claim by tracing origin, inference, defeaters and uncertainty. The product is a narrowed, calibrated judgement with explicit revision conditions, not a performance of doubt.",
    },
    readings: [
      {
        title: "Evidence",
        url: "https://plato.stanford.edu/entries/evidence/",
        note:
          "Covers what counts as evidence for a claim and how higher-order considerations about your own reasoning bear on it, the frame an audit relies on throughout.",
      },
      {
        title: "The Analysis of Knowledge",
        url: "https://plato.stanford.edu/entries/knowledge-analysis/",
        note:
          "Revisit the Gettier material from lesson thirty-one here, since an audit asks whether a supported belief is merely well supported or could be accidentally right.",
      },
    ],
    visual: {
      title: "Running an epistemic audit on one claim",
      description:
        "Five passes over a single claim, each producing a line of written output, so the finishing judgement can be inspected.",
      steps: [
        "State the claim at the narrowest width the evidence could actually support, and note what the broader version adds.",
        "Draw the origin: list the documents and witnesses, then merge those that share a source into one node.",
        "Write the inference from evidence to claim as numbered steps, and test each for validity rather than plausibility.",
        "Place every known challenge beside the node it attacks, marking it rebutting or undercutting and its effect on confidence.",
        "Close with the residual uncertainty and the specific evidence that would change the judgement, stated as a condition.",
      ],
    },
  },
  '41': {
    explanation:
      "Induction is reasoning that projects a pattern beyond the cases observed: this has held so far, so it will hold, or probably holds, in the next case. All empirical prediction rests on it. Hume's challenge is not that induction is useless but that it cannot be justified in the way its defenders assume. A deductive proof is unavailable, since the conclusion that the future resembles the past is not contained in any premises about observed cases, and the negation of that conclusion is perfectly conceivable. But an inductive proof is circular: to argue that induction will work because it has worked is to use the very principle under examination, or, if the argument is not to be circular, to assume the uniformity of nature, which is itself a projection beyond observation and so needs the very justification in question. The argument is about ultimate justification. It is not the claim that nobody can act, or that all predictions are equally reasonable. Controlled trials, diverse samples and known mechanisms give real support, and a forecast built on them is better than a guess. What the challenge denies is that this support can be captured in a non-circular demonstration that nature must continue to behave as it has.",
    example:
      "A laboratory instrument has behaved consistently in every trial on record. Asked what justifies expecting it to behave consistently tomorrow, an engineer says that it always has. The expectation is reasonable and it is not knowledge of the deductive kind. Two responses are open. The first adds history: the instrument is well made, its mechanism is understood, and the environment is controlled, all of which are observations that bear on reliability. They make the prediction better supported, and they are still observations, so the projection to tomorrow has not been given a non-deductive foundation. The second response insists that induction requires no justification at all, being a basic habit of expectation rather than a claim in need of a proof. That is a coherent answer and it is not obviously a refutation of Hume, which is why the problem remains live.",
    depth: {
      definitions:
        "Inductive reasoning projects an observed regularity to unobserved cases. The uniformity of nature is the principle that the future will resemble the past in the relevant respects. A circular justification assumes what it sets out to prove. Deductive certainty requires that the conclusion follow necessarily from premises. A probability judgement assigns a degree of confidence to an outcome rather than asserting it. Fallibilism holds that a belief can be justified without being guaranteed.",
      mechanism:
        "The problem is generated by the gap between the content of the premises and the content of the conclusion. Observations report only what has happened, and a prediction asserts what will happen, so no closure by logic is possible. Any bridge must be a general principle linking the two, and that principle cannot itself be drawn from observation without invoking the bridge. The dialectic then repeats: the principle is defended by citing its past success, which projects again. This is why the challenge is described as a regress rather than a refutation.",
      secondExample:
        "Consider the classical example of the sun having risen on every recorded day. That record is enormous and the prediction is about as safe as any prediction gets. Suppose someone points out that the record is also consistent with a cosmos whose regularities change on a date not yet passed. The observation record cannot discriminate, since by hypothesis nothing has happened yet. The reply that such a possibility is far-fetched is a judgement about what hypotheses deserve credence, not a proof, and this gap between a good statistical reputation and a demonstration is exactly where Hume's question lives.",
      mistake:
        "A frequent mistake is treating the argument as a counsel of paralysis, as if Hume had shown that prediction is irrational. He did not show that, and he was explicit that expectation is unavoidable. A second mistake is answering with a probabilistic argument and believing the problem solved, since any premise assigning a probability to the future on the basis of past frequencies is itself an inductive step. A third is supposing that later work has finally produced the missing proof in a way that settled the question, which misstates the standing of a live debate.",
      application:
        "The lesson matters for how claims of evidential support are worded. It justifies saying that a treatment is well supported by trials, and it also justifies something narrower: that the support is empirical, revisable and comparative, not a guarantee. In policy and medicine, this difference in wording is often the whole dispute, since a demand for certainty is a demand the sciences cannot meet.",
      summary:
        "Hume showed that induction cannot be justified deductively, and that justifying it inductively is circular. Empirical support remains real; deductive certainty about the unobserved does not.",
    },
    readings: [
      {
        title: "The Problem of Induction",
        url: "https://plato.stanford.edu/entries/induction-problem/",
        note:
          "The full treatment of Hume's argument, the circularity objection, the uniformity of nature and the replies that have been offered since, including the claim that the demand is misplaced.",
      },
      {
        title: "Inductive Logic",
        url: "https://plato.stanford.edu/entries/logic-inductive/",
        note:
          "Read for what a formal inductive system can and cannot deliver, since a precise probability calculus does not by itself answer Hume's question about the unobserved.",
      },
    ],
    visual: {
      title: "Placing Hume's challenge against a real prediction",
      description:
        "A sequence that separates the observations supporting a prediction from the principle that would be needed to guarantee it.",
      steps: [
        "Write the prediction as a sentence about a case not yet observed, and list the observations cited in its favour.",
        "Ask what general principle would be needed to move from those observations to that sentence.",
        "Test the principle: a deductive route fails because the negation remains conceivable, and an inductive route assumes the principle.",
        "Say what the observations genuinely support as a comparative judgement, and what additional mechanism knowledge adds.",
        "Record whether the claim is offered as empirical support or as guaranteed certainty, since the two cannot be traded for one another.",
      ],
    },
  },
  '42': {
    explanation:
      "A falsifiable claim excludes something. It says what will happen rather than what may happen, so that some possible observation would conflict with it. A risky prediction goes further: it names an outcome the theory could genuinely fail to produce, one that is unlikely on rival accounts and that the theory's defenders cannot reinterpret after the fact without cost. Falsifiability is offered as a criterion for scientific status, and as such it is one proposed criterion among others, not a guarantee of truth, usefulness or ethical acceptability. Three things follow from taking it that way. A false theory can be perfectly falsifiable, since excluding observations is no evidence of getting them right. A claim can be unfalsifiable and still worth discussing, because a metaphysical or conceptual question may not be settled by experiment. And passing a test is not automatic confirmation, since the test may have been easy, the alternatives may have been poor, or the prediction may have been revised into success. The virtue is exposure: a claim that states in advance what would count against it lets the world answer back.",
    example:
      "Compare two claims about a mechanism. The first says that under specified conditions, the mechanism produces a visible signal at a named magnitude, across a stated range, measured in a stated way. The second says that whatever happens reflects the mechanism's hidden intention. The first excludes outcomes: no signal at that magnitude in those conditions, using that instrument, would conflict with it. It might also turn out to be wrong, and that exposure is what makes testing possible. Notice that the first claim's risk comes from its specificity, not its confidence, and that a claim can be risky while hedged: the wording matters only insofar as it fixes which observations are excluded. The second claim excludes nothing unless the notion of intention independently constrains outcomes, which would require saying what an intention would not do. Its immunity is its defect as an empirical claim, even if the idea remains interesting in another register.",
    depth: {
      definitions:
        "A falsifiable claim is one whose content excludes at least one possible observation. A risky prediction specifies an observation that a theory would be unlikely to survive. Ad hoc modification is a change made to protect a claim from a specific refutation without independent support. Confirmation is support for a hypothesis from evidence that bears on it. A criterion of demarcation is a proposed test for distinguishing scientific from non-scientific discourse. Empirical content is the set of possible outcomes a claim rules out.",
      mechanism:
        "Prediction works as a test because a hypothesis, together with auxiliary assumptions, entails an observation claim, and the observation claim can fail. The more the hypothesis rules out, the more chances it has to fail and the more informative a pass is. This is why specificity matters more than tone: a hedged claim that still names an excluded outcome is testable, and a confident claim that names none is not. The mechanism also explains the danger of repair, since a theory can always be adjusted to survive, and each adjustment reduces what it excludes unless the adjustment is independently supported.",
      secondExample:
        "A dietary claim says that a supplement improves concentration. Testable version: in a randomized comparison with a placebo over eight weeks, a named measure improves by a stated margin. The prediction could fail, and the failure would be informative. Untestable version: the supplement helps those whom it helps, and apparent failures reflect insufficient dedication. No outcome can now conflict with the claim, and a customer's reported improvement cannot count as confirmation either, because it was guaranteed in advance. The difference between the versions is not enthusiasm but the specification of what would not happen.",
      mistake:
        "The standard error is treating falsifiability as a mark of truth, as though being testable meant being tested and passed. A second is using the criterion as a dismissal, so that anything unfalsifiable is called meaningless, which overreaches: the criterion is about scientific status and does not by itself grade the value of other discourse. A third is the opposite of risk, namely retrofitting a hypothesis after the data, which preserves the appearance of a prediction while removing the exposure that made it a test.",
      application:
        "The criterion is a practical tool when reading research and news. Ask what outcome the claim excluded, and whether the report says that in advance. In engineering and clinical work, prefer predictions that name magnitude, conditions and measurement, because those are the ones that can be checked. Where a claim cannot be tested, say what kind of claim it is instead of pretending the empirical question has been answered.",
      summary:
        "A falsifiable claim excludes possible observations, and a risky prediction names an outcome it could fail to produce. Falsifiability is a criterion of testability, never a guarantee of truth.",
    },
    readings: [
      {
        title: "Karl Popper",
        url: "https://plato.stanford.edu/entries/popper/",
        note:
          "Sets out the falsifiability criterion, the criticism of ad hoc rescue and the objections that the criterion is too strong for actual scientific practice.",
      },
      {
        title: "Confirmation",
        url: "https://plato.stanford.edu/entries/confirmation/",
        note:
          "Explains what passing a test is supposed to show, including the debate about novel predictions, which is the other half of the risky prediction idea.",
      },
    ],
    visual: {
      title: "Testing whether a claim really excludes anything",
      description:
        "A sequence for turning a vague claim into a specification of outcomes, and for checking whether it can still fail.",
      steps: [
        "Write the claim as a sentence about observable outcomes, naming the conditions, the measure and the expected magnitude.",
        "List the outcomes the claim rules out, and if the list is empty, rewrite until something is excluded.",
        "Ask whether the excluded outcome is likely on the rival account, since that is what makes the test discriminating.",
        "Check the auxiliary assumptions: instrument, sample and analysis must be able to fail independently of the central claim.",
        "Note any revision made after seeing results, and ask whether the revision excluded anything new or only protected the claim.",
      ],
    },
  },
  '43': {
    explanation:
      "A theory rarely entails an observable prediction on its own. The prediction follows from the theory together with auxiliary assumptions: that the apparatus works, that the background conditions hold, that the sample is what it is claimed to be, that the analysis was carried out as intended. This is the holism about testing associated with Duhem and, in a wider form, with Quine. The logical consequence is narrow and important. When the prediction fails, what is refuted is the conjunction of the theory and its auxiliaries, and logic alone cannot say which conjunct was false. The detector could be broken, the sample contaminated, the analysis misapplied, or the theory wrong. Two extremes are to be avoided. One treats a single anomaly as the automatic total refutation of a central theory. The other protects a favoured theory forever by inventing untestable repairs for every failure. The disciplined middle is to recheck auxiliaries only where their failure can be independently exposed, and to accept a result as bearing on the theory once the auxiliaries have their own support.",
    example:
      "A theory predicts a signal in a detector, provided the detector is calibrated and the sample is prepared as specified. No signal appears. Three readings are open before any evidence is gathered. The theory is false. The detector failed. The preparation went wrong. Nothing in the observation chooses between them, and a report that announces the death of the theory has overreached, while a report that announces nothing at all has underused the result. The next steps are comparative and independent. A calibration source with known output tests the detector without relying on the theory. A second laboratory replicates the preparation, which tests the sample assumption through a different route. If both auxiliaries hold up, the failed prediction now bears on the central theory, and the strength of that bearing is the share of the conjunction that has been independently supported. This is normal experimental work, and its logic is the logic of elimination rather than deduction.",
    depth: {
      definitions:
        "An auxiliary assumption is a claim other than the central theory required for a prediction, concerning apparatus, background conditions, materials or analysis. The Duhem-Quine thesis holds that observation refutes a group of claims rather than a single isolated hypothesis. A crucial experiment is one said to discriminate decisively between theories. Independent calibration is a check on an instrument that does not presuppose the theory under test. Replication is the repetition of a procedure to test whether it yields the same result.",
      mechanism:
        "The holism arises because prediction requires premises, and each premise is a place where error can enter. Logical inference from the conjunction tells you that at least one conjunct is false, never which. Experimental practice supplies the missing information by testing auxiliaries separately, so that a network of checks narrows the range of surviving candidates. Where an auxiliary has no independent test, the failure stays unlocated, and any allocation of blame to the theory or to the apparatus becomes a judgement rather than a deduction.",
      secondExample:
        "A pharmacology group finds that a drug fails to reduce a marker in a new cohort, contradicting earlier work. The auxiliaries are numerous: assay sensitivity, batch, dosing interval, participant adherence, statistical model. The batch is checked against a reference standard; the assay is re-run with a known concentration; adherence data are examined. Each independent check that holds constrains the space of explanations. If all of them hold, the disagreement with earlier work now rests on cohort or effect differences, and the argument turns empirical rather than defensive. If one check fails, the earlier finding stands and the new result is uninformative.",
      mistake:
        "The first error is treating one null result as a decisive refutation while the apparatus is unexamined. The second is its mirror image, an endless supply of untestable excuses, so that the theory becomes compatible with every outcome and thereby loses empirical content. A subtler third error is accepting a repair simply because it is possible, without asking whether it makes any new prediction. Repairs that exclude nothing new convert a test into a courtesy.",
      application:
        "Use this when a study and a theory disagree, and when someone cites a single failed replication. Ask which auxiliaries the result depends on, whether each has been independently checked, and what share of the prediction rests on them. The answer often shows that a dispute described as being about a theory is really about an instrument, which is a much easier thing to settle.",
      summary:
        "Predictions follow from a theory plus auxiliaries, so a failed test refutes the package. Independent checks on the auxiliaries are what let a result bear on the theory.",
    },
    readings: [
      {
        title: "Pierre Duhem",
        url: "https://plato.stanford.edu/entries/duhem/",
        note:
          "Explains the holism about testing that Duhem drew from physics, and the limits he placed on its sceptical consequences, which is the core of the lesson.",
      },
      {
        title: "Underdetermination of Scientific Theory",
        url: "https://plato.stanford.edu/entries/scientific-underdetermination/",
        note:
          "Places the Duhemian point in the wider debate about what evidence can decide, and distinguishes the holism of testing from stronger underdetermination claims.",
      },
    ],
    visual: {
      title: "Locating the failure in a theory plus auxiliaries",
      description:
        "A sequence for handling a failed prediction without either overreacting or endlessly repairing.",
      steps: [
        "Write the prediction as a conjunction: central theory, apparatus assumption, background conditions, sample, analysis.",
        "Note which conjunct has an independent test available and which has none at present.",
        "Run the independent checks first, and record whether each auxiliary survives on evidence that does not presuppose the theory.",
        "Recompute what remains under test once the surviving auxiliaries are set aside.",
        "State the confidence that has shifted and name one further discriminating test rather than a further possible excuse.",
      ],
    },
  },
  '44': {
    explanation:
      "Evidence underdetermines a theory when the available observations are equally consistent with a rival account. Two models can fit everything measured so far and still disagree about what happens outside the measured range. The important discipline is not to inflate this into the conclusion that all theories are equally good. Underdetermination can be local and temporary, in which case a discriminating observation may exist and simply has not been made, or it can be argued to be deeper, which is a much stronger and much contested claim. Between the extremes, several considerations do real work, and each of them needs argument rather than assertion. Predictive reach matters, because a model that correctly predicts unmeasured cases has survived tests the other has not faced. Simplicity matters, though a simpler model may be easier to calculate with without being truer; equating simplicity with truth requires a defence. Coherence with independent findings matters, and so does consistency with what is known about the mechanism. None of these virtues is a decision procedure, and the honest report says which one is carrying the weight.",
    example:
      "Two models account for the recorded motion of a system across a narrow band, and their curves through the data are indistinguishable. Outside that band they diverge sharply. Repeating the same narrow observations with greater precision may improve the fit of both without separating them, because precision in the region where they agree cannot discriminate. The efficient response is to locate a feasible region where their predictions differ and to measure there, provided the instruments remain trustworthy in that region, which must be checked rather than assumed. If no such measurement is feasible, the choice must be made on other grounds: which model has succeeded elsewhere, which is simpler under a stated measure, which fits known constraints on the mechanism. Notice that the lesson does not license treating the two as equivalent. It says that the tie-break has to be named and defended rather than smuggled in as a preference.",
    depth: {
      definitions:
        "Underdetermination is the situation in which the total available evidence is compatible with two or more competing theories. Empirical equivalence is the claim that two theories entail the same observational consequences. Predictive reach is the range of phenomena a model correctly forecasts. Simplicity is a comparative virtue, measured by parameter count, computational tractability or unification. Theoretical virtue is a feature that recommends a theory without entailing its truth. A discriminating test is an observation on which rivals differ.",
      mechanism:
        "The gap appears wherever a finite body of data is described by a model with more degrees of freedom than the data constrain. Within the unconstrained directions, the evidence is silent by construction. The remedy has two parts. Extending measurement into regions where the models diverge converts silence into evidence. Where extension is impossible, selection proceeds through virtues, and virtues earn their place by tracking something, such as predictive success or connection with established findings. Both parts are fallible, and their results are stated with the basis attached.",
      secondExample:
        "In an organizational setting, two accounts of a decline in productivity both fit the numbers: a fall in morale, or a rise in hidden rework. Existing measures cannot separate them because both depress the visible metrics in the same way. Rerunning the same monthly reports will not help. A discriminating observation exists, though: instrument the workflow to count rework, or survey the teams before and after a targeted change. Choosing between the accounts on the ground that one is more sympathetic is a selection on preference, not on evidence, and it should be labelled as such.",
      mistake:
        "The commonest error is the slide from 'the evidence does not decide' to 'nothing decides', which converts an epistemic situation into an excuse. Its partner is the opposite slide, deciding on preference and describing the preference as evidence, usually by calling the favoured account simpler without saying what the simplicity measure is. A third error is confusing underdetermination with indeterminacy of meaning: the fact that evidence cannot choose between two hypotheses does not mean the hypotheses say the same thing.",
      application:
        "The lesson applies wherever a model is used for a purpose the data did not test: an economic forecast outside its historical range, a credit model applied to a new population, a drug used beyond trial inclusion criteria. The right move is to state the region in which the evidence constrains the model, name the region the decision requires, and say what would be measured if the gap mattered enough.",
      summary:
        "When two models fit the same evidence, look for a discriminating observation before appealing to simplicity or coherence, and state which virtue carried the choice.",
    },
    readings: [
      {
        title: "Underdetermination of Scientific Theory",
        url: "https://plato.stanford.edu/entries/scientific-underdetermination/",
        note:
          "Separates transient from deeper underdetermination and explains why the stronger claim is contested, which keeps the lesson from sliding into relativism about theory choice.",
      },
      {
        title: "Measurement in Science",
        url: "https://plato.stanford.edu/entries/measurement-science/",
        note:
          "Read for what calibration and measurement presuppose, since the practical route out of underdetermination is measuring in a new region, and that presupposes instruments that hold there.",
      },
    ],
    visual: {
      title: "Choosing between two models that fit",
      description:
        "A sequence that establishes where the evidence stops constraining anything and what the tie-break actually rests on.",
      steps: [
        "Write both models and identify the parameters the existing data constrain and those it leaves free.",
        "State the region where the models make different predictions, and whether that region is measurable with a trustworthy instrument.",
        "If a discriminating observation is feasible, design it, rather than repeating observations where the models agree.",
        "If it is not feasible, name the virtue you are using to choose and define it, such as parameter count or successful prediction elsewhere.",
        "Record the confidence and the condition under which the choice would be revisited, since the silent region stays silent until measured.",
      ],
    },
  },
  '45': {
    explanation:
      "Scientific realism, in its mainstream form, holds that successful mature theories are at least approximately true, including in what they say about unobservable entities and structures, and that the success of such theories is best explained by this approximate truth. The instrumentalist family denies the need for that commitment: theories are instruments for generating predictions, and their value lies in their working. Constructive empiricism is a distinct position, not a synonym for instrumentalism: it holds that the aim of a theory is empirical adequacy, truth about the observable, and that accepting a theory requires only belief in that adequacy. Keeping these apart matters because they differ about what acceptance involves, not merely about what exists. The common ground is that successful prediction is genuinely impressive. What is disputed is what the success licenses beyond the observed. Realists cite the predictive achievements of mature science and ask what else could explain them. Anti-realists cite theory change, in which entities once central to successful theories were discarded, and reply that current success is not a reason to believe the unobservable story.",
    example:
      "A model posits an unseen mechanism to account for an unexpected pattern, and then predicts new observations that would be difficult to obtain otherwise. The predictions succeed. A realist may take that success as reason to believe the mechanism approximately exists as described, arguing that repeated novel success would be a coincidence if there were no such structure. A cautious empiricist accepts the whole observable record, adjusts practice accordingly, and withholds belief about the mechanism itself, treating it as a useful representational device whose empirical adequacy is what has been established. Note what is not in dispute: the observations were made, the predictions were correct, the model is useful. Note also that both parties may be right about different things, since the realist's claim is about truth and the empiricist's about what acceptance requires. The example is thus a clean test of which additional inference you are prepared to make.",
    depth: {
      definitions:
        "Scientific realism holds that mature successful theories are approximately true and that their unobservable posits exist. Instrumentalism treats theories as instruments for prediction. Constructive empiricism holds that acceptance of a theory involves belief only in its empirical adequacy. Empirical adequacy means agreement with observation. Approximate truth allows a theory to be partly right. The pessimistic induction argues from the falsity of past successful theories to caution about present ones.",
      mechanism:
        "The realist argument turns on explanation of a fact everyone accepts: the predictive success. If the posited structure were arbitrary, the argument runs, success in novel cases would be miraculous, so approximate truth is the better explanation. The anti-realist reply has two parts. One is historical, since past theories were successful and later abandoned, which weakens the inference from success to truth. The other is semantic, since observable adequacy is all that testing can establish, and adding existence claims adds content that no observation could confirm directly.",
      secondExample:
        "A software system predicts demand using a latent variable that is never directly observed and whose interpretation is disputed. It outperforms alternatives across several years. One team treats the latent variable as real, revising its interpretation when the model fails. Another treats it as a calculational fiction that earns its keep. The practical forecast is identical, and the difference appears when a decision requires acting on the mechanism rather than the number: the first team will intervene on what it takes to be real, the second will treat the variable as an index. Which stance serves better is an empirical question about practice, not a matter settled by the model's accuracy.",
      mistake:
        "The usual error is lumping all non-realist positions together, so that an instrumentalist and a constructive empiricist are treated as making the same claim, when they differ about what acceptance involves. A second error is arguing as though realists deny predictive success or empiricists deny that theories are useful, which misplaces the disagreement. A third is treating the pessimistic induction as a refutation, when it is an argument whose strength depends on how closely past cases resemble present ones.",
      application:
        "The distinction matters whenever a model is used to decide something in the world. If a decision depends on the unobservable structure, the realist commitment has practical weight and the anti-realist should say what would justify acting on a fiction. In regulation, in engineering safety cases and in applied modelling, stating which commitment a recommendation assumes is part of making the recommendation honest.",
      summary:
        "Realists and anti-realists agree that successful prediction happens. They disagree whether success warrants belief in the unobservable account that produced it.",
    },
    readings: [
      {
        title: "Scientific Realism",
        url: "https://plato.stanford.edu/entries/scientific-realism/",
        note:
          "States the realist position, the miracle argument, selective realism and the anti-realist alternatives including constructive empiricism, which is the map this lesson uses.",
      },
      {
        title: "Realism and Theory Change in Science",
        url: "https://plato.stanford.edu/entries/realism-theory-change/",
        note:
          "Sets out the pessimistic induction and the realist replies to it, which is the historical argument that does most of the work against realism.",
      },
    ],
    visual: {
      title: "Separating the prediction from the ontological commitment",
      description:
        "A sequence for identifying exactly what a successful model entitles you to believe about its unobservables.",
      steps: [
        "List the observable successes of the model, keeping them separate from any claim about what produced them.",
        "State the unobservable posits the model relies on, and which of its predictions actually require them.",
        "Ask what the success would look like if the posits were merely useful fictions, and whether that story is less plausible.",
        "Weigh the historical record of discarded successful entities, and ask how closely those cases resemble this one.",
        "Decide what acceptance requires here, then say which practical decisions depend on the realist commitment and which do not.",
      ],
    },
  },
  '46': {
    explanation:
      "Prediction and explanation are different achievements, and a theory can manage one without the other. Prediction concerns anticipating an outcome: given what is known, this will happen. Explanation concerns why or how it happens: which process produced it, in virtue of what. Several accounts of what explanation adds are on offer, and they disagree. Deductive-nomological accounts emphasise derivation from laws plus initial conditions. Causal and mechanistic accounts emphasise the process that produced the event. Unificationist accounts emphasise the reduction in the number of independent assumptions. Counterfactual accounts emphasise whether the event would still have occurred had something else been different. The choice among these matters practically, because different accounts license different interventions. A variable can predict an outcome without explaining its production, and often does: indicators track effects, and some quantities are correlated through a common cause. The lesson's discipline is to specify the question first, since explaining why an event occurred, why it occurred then, and why it had that magnitude may require genuinely different information.",
    example:
      "A falling barometer reading predicts a coming storm reliably, and it is not part of the storm's production. Smashing the barometer does not prevent the weather, which shows immediately that the reading is an indicator rather than a cause. Atmospheric conditions produce both the pressure change and the weather, so the correlation between instrument and storm is real and robust while the causal direction runs from the weather to the instrument, not back. This is why a good predictor can be an intervention target that does nothing. If a service predicts hospital admissions well using search queries, and an agency tries to reduce admissions by suppressing those queries, the failure follows the same pattern. The predictor's value survives the failed intervention, and its value as an explanation was never established by the accuracy of the predictions.",
    depth: {
      definitions:
        "Prediction is a claim about an unobserved outcome. Explanation is an account of why or how an outcome occurred. A mechanism is the organised process that produces an outcome. A common cause is a variable that influences two others and thereby creates an association between them. Counterfactual dependence holds when an outcome would not have occurred had the putative cause been absent. An intervention is a change imposed on one variable to observe the effect on another.",
      mechanism:
        "The gap between the two arises because information flows in both directions along causal links, while only one direction supports intervention. An effect carries information about its cause, so it predicts well. Changing the effect does not change the cause, so the prediction carries no leverage. Explanatory accounts attempt to capture the direction of production, which is why counterfactual and mechanistic accounts are popular: they encode what would change if the arrow were reversed. A pure correlation says nothing about that asymmetry, which is why prediction alone cannot tell you where to intervene.",
      secondExample:
        "A retailer notices that sales of a particular accessory rise before a seasonal event, and uses the rise to schedule staffing, which works well. The rise does not cause the demand; it reflects households preparing in the same way at the same time. If the accessory were removed from the shelves, staffing would need the same schedule. A second example sharpens the point: a symptom predicts a disease course and is worth measuring, while treating the symptom is not the same as treating the disease. Both cases show that accuracy and explanatory grip are separate properties of a variable.",
      mistake:
        "The error is treating predictive accuracy as evidence that a variable is a cause, and then acting on it as a lever. A second error is the reverse: dismissing a predictor because it does not explain anything, when accurate prediction is genuinely useful for planning. A third is conflating the several explanatory questions, so that an account of why an event happened is offered as an account of why it happened when it did, which often requires a different factor.",
      application:
        "Before intervening on a variable that predicts well, ask whether the prediction rests on a mechanism or on a common cause. In policy, in product analytics and in clinical decision rules, the distinction decides whether a dashboard is a planning tool or a theory of action. Asking a mechanism question is cheap, and it prevents interventions that do nothing while reporting no harm.",
      summary:
        "A predictor need not explain. Check whether a variable produces the outcome or merely tracks it, since only production makes it a target for intervention.",
    },
    readings: [
      {
        title: "Causal Approaches to Scientific Explanation",
        url: "https://plato.stanford.edu/entries/causal-explanation-science/",
        note:
          "Explains why causal and mechanistic accounts tie explanation to production rather than correlation, which is the distinction the barometer example turns on.",
      },
      {
        title: "20th Century Theories of Scientific Explanation",
        url: "https://plato.stanford.edu/entries/scientific-explanation-20th/",
        note:
          "Surveys the covering law, unificationist and pragmatic accounts, so that the lesson's opening list of rivals can be read in its original arguments.",
      },
    ],
    visual: {
      title: "Separating a predictor from a cause",
      description:
        "A sequence that asks what an observed relation would do under intervention, and what an explanation still owes.",
      steps: [
        "Write the prediction claim and the explanation claim as separate sentences about the same event.",
        "Draw the possible arrows: the variable produces the outcome, the outcome produces it, or a third factor produces both.",
        "Ask what would happen to the outcome if the predictor were changed by an intervention, as the barometer case asks.",
        "Name the mechanism that would have to exist for the arrow to run the way the explanation claims.",
        "Specify which of the why questions you are answering, since timing, occurrence and magnitude often need different factors.",
      ],
    },
  },
  '47': {
    explanation:
      "A confounder is a variable that influences both the proposed cause and the outcome, and its presence explains why an association can appear without the direct effect that the association suggests. Causal diagrams make this visible by drawing arrows, and the crucial thing to understand about them is what the arrows are. They encode assumptions about causal structure, not facts read off the correlations. A correlation is compatible with several structures: direct effect, reverse causation, no relationship but a shared cause, or a mixture. Adjusting for a confounder is a way of blocking a path through a common cause so that the remaining association is not carried by it. None of this is automatic. Adjustment requires substantive knowledge of which variables are plausibly common causes, and it requires knowing what you are estimating, because with multiple paths and multiple effects the same adjustment can help for one estimand and hurt for another. The tempting default, of putting every available variable into a model, is not a solution: some variables are common effects, and adjusting for those introduces bias rather than removing it.",
    example:
      "Ice-cream sales and drowning incidents rise together through the summer. The direct-cause story, that ice cream causes drowning, is not the best available explanation, because hot weather increases both ice-cream purchases and swimming, and greater swimming exposure increases the risk of drowning. The common weather-related pathway is the alternative, and it accounts for the correlation without any effect of ice cream on drowning at all. What should be investigated before any causal claim is made? The weather and exposure pathway, specifically by asking whether the association survives when you compare days with similar weather and similar swimming exposure, and by asking whether the mechanism story makes sense. That comparison is not merely statistical. It rests on the substantive claim that weather and exposure are the operative common causes, and on the further claim that neither is itself caused by ice-cream sales in a way that would reopen a path.",
    depth: {
      definitions:
        "A confounder is a variable that influences both the exposure and the outcome. A causal diagram is a graph whose nodes are variables and whose arrows encode assumed direct effects. A path is a sequence of arrows connecting two variables. A backdoor path runs through a common cause. Adjustment, or conditioning, means holding a variable fixed in the analysis. An estimand is the quantity the analysis is intended to recover, such as the effect of exposure on outcome in a population.",
      mechanism:
        "The bias arises because conditioning and causation are different operations. Blocking a backdoor path removes the association carried by the common cause, which is what you want. Conditioning on a common effect, or on a variable downstream of the exposure, opens paths that were closed or distorts the quantity estimated. Since a diagram records which is which, drawing the assumed structure before analysis is not decoration; it is the only step that tells you which variables may be held fixed. Where the structure is unknown, the analysis is a set of scenarios rather than a single estimate.",
      secondExample:
        "A firm finds that employees who use the internal training platform receive more promotions. Before crediting the platform, ask what causes both. Ambitious employees may use the platform more and also pursue promotion; managers may nominate the employees they already favour. Both are common causes, and both make the association uninformative about the platform's effect. A test is to compare employees within the same manager and similar prior rating, which blocks part of that path, or better, to vary access by assignment. Notice that adjusting for performance rating after the platform was used may condition on a downstream variable and create its own distortion.",
      mistake:
        "The characteristic error is the kitchen-sink regression, in which every measured variable is entered as a control on the reasoning that more control is more rigorous. Controls are assumptions, not hygiene, and some of them bias the estimate. A second error is treating the diagram as though it were estimated from the data, when its arrows are prior commitments that data can test only indirectly. A third is naming a confounder and stopping there, without saying what size or shape of effect would survive its removal.",
      application:
        "Use this in any observational comparison: teaching methods, health exposures, marketing channels, hiring sources. Write the diagram with the arrows you believe, mark the path that worries you, and state which variable would block it and whether you can measure that variable. Where you cannot, say what the estimate would look like under plausible values, rather than reporting a single number as though the structure were known.",
      summary:
        "Confounders create association without direct effect. Draw the assumed arrows first, then decide which variables may be held fixed and for which estimand.",
    },
    readings: [
      {
        title: "Causal Models",
        url: "https://plato.stanford.edu/entries/causal-models/",
        note:
          "Introduces the graphical approach, paths, blocking and the distinction between observing and intervening, which is the apparatus this lesson uses in words.",
      },
      {
        title: "Simpson's Paradox",
        url: "https://plato.stanford.edu/entries/paradox-simpson/",
        note:
          "Shows how aggregation can reverse an association, which is the sharpest warning that a correlation does not identify the structure producing it.",
      },
    ],
    visual: {
      title: "Drawing the confounded association",
      description:
        "A sequence for turning a suspicious correlation into a diagram, a blocking strategy and a stated estimand.",
      steps: [
        "Name the exposure and the outcome as variables with a direction of interest.",
        "List candidate common causes of both, and draw arrows from each into exposure and outcome.",
        "Mark the backdoor paths those arrows create, and identify which measured variable would block each one.",
        "Check any variable you plan to control for common effects and post-exposure variables, since adjusting for those can add bias.",
        "State the estimand and report the size of the association that survives the blocking, with the assumptions named.",
      ],
    },
  },
  '48': {
    explanation:
      "Random assignment is a procedure for allocating participants to conditions by chance, and its epistemic value is specific. In expectation, it makes the allocation independent of participant characteristics, known and unknown alike, so that the comparison between groups is not carrying a baseline difference. That is a real and unusual achievement, since no observational adjustment can balance on a characteristic nobody measured. The achievement is also bounded, and the boundaries are what this lesson is about. First, independence holds in expectation, not in every realized sample, so a particular trial can be badly unbalanced, which is why baseline tables exist and why chance imbalance is a reason for caution rather than for abandoning the design. Second, randomization does not prevent attrition, non-compliance or protocol drift after allocation, and each of those can reintroduce the very selection the design removed. Third, random assignment is not random sampling. Assignment supports causal comparison within the study, while sampling concerns how far the study's participants represent a wider population; a randomized trial of volunteers can be a rigorous experiment with a narrow scope.",
    example:
      "Volunteers for a course are assigned by chance to one of two teaching methods. The assignment does what it is supposed to do: among volunteers, the two groups differ only by chance on prior ability, motivation and everything else that was not measured, so a difference in outcomes is fairly attributed to the method rather than to who chose which class. It does not make the volunteers a random sample of all learners, so a claim that the better method works for everyone is an extrapolation rather than a result. Now suppose that, within a few weeks, the method that demands more independent work loses more of the struggling participants, and the analysts compare only those who complete the course. The initial randomization still happened, and the comparison at the end no longer rests on it, because the groups have been reshaped by differential dropout. This is the pattern worth remembering: a good starting allocation cannot repair every later selection problem.",
    depth: {
      definitions:
        "Random assignment allocates units to conditions by a chance procedure. Random sampling selects units from a population by a chance procedure. Exchangeability means groups are comparable in the relevant respects. Attrition is dropout after assignment. Non-compliance is failure to receive or follow the assigned condition. An intention-to-treat analysis compares groups as assigned. External validity concerns whether a result applies beyond the study population.",
      mechanism:
        "Randomization works by making the allocation independent of every characteristic, measured or not, and independence is what licenses the comparison. Conditioning on randomness rather than on covariates is the trick, since the analyst does not need to know the relevant variables. The mechanism also shows its limits: independence is a property of the allocation, and any later process that selects on both condition and outcome, such as dropout driven by difficulty, breaks it. This is why designs specify follow-up, and why analyses that keep the original assignment are preferred to those that compare only the treated.",
      secondExample:
        "A workplace assigns a new scheduling tool to teams by lottery. Baseline comparability among teams is credible, and differences in the following quarter can be attributed to the tool with reasonable confidence. Two problems remain. Teams that find the tool difficult may stop using it, so a comparison of actual users is a comparison of self-selected groups. And the lottery was among teams in one organisation, so extending the conclusion to a different sector requires an argument about which features matter. Both are ordinary questions and neither destroys the study; they mark what the study established.",
      mistake:
        "The persistent error is treating random assignment as a certificate of general applicability, so that a randomized result is described as showing what works, without qualification about who was studied. The second error is believing that randomization makes analysis automatic, when attrition, non-compliance and multiple comparisons can still distort what is reported. A third is confusing assignment with blinding or with concealment of allocation, which are separate safeguards against different failures.",
      application:
        "When you read or design a study, separate three questions: was allocation random, what happened to participants afterwards, and who was in the study at all. Each question has its own answer and its own remedy. When a report gives one answer and treats it as covering all three, the missing distinctions are worth naming before the result is reused in a policy or product decision.",
      summary:
        "Random assignment breaks confounding at baseline, in expectation. It does not sample a population, and it cannot repair attrition or selection after allocation.",
    },
    readings: [
      {
        title: "Causal Models",
        url: "https://plato.stanford.edu/entries/causal-models/",
        note:
          "Explains randomization and intervention in graphical terms, which makes clear why assignment identifies a comparison while later selection can undo it.",
      },
      {
        title: "Philosophy of Statistics",
        url: "https://plato.stanford.edu/entries/statistics/",
        note:
          "Background on what statistical inference establishes from data, useful before deciding how much a reported comparison among trial completers can carry.",
      },
    ],
    visual: {
      title: "Separating assignment, follow-up and sampling",
      description:
        "Three questions asked in order, so that a randomized study is credited with exactly what it achieved.",
      steps: [
        "Ask how units were allocated, and whether the procedure was genuinely random and concealed until assignment.",
        "Check baseline balance, treating observed imbalance as a caution rather than as proof of failure.",
        "Trace what happened after assignment: dropout, non-compliance, protocol changes and how each was analysed.",
        "Ask separately how participants were sampled, and state the population the result actually covers.",
        "Write the claim at the scope the design supports, then mark any wider claim as an extrapolation with reasons.",
      ],
    },
  },
  '49': {
    explanation:
      "A collider is a variable that is causally influenced by two others. Conditioning on a collider, whether by restricting the sample to one of its values or by including it in a regression, can create an association between its causes even when those causes are independent in the population. Selection into a dataset is the commonest way of doing this conditioning without noticing. If a program admits people on either of two criteria, then looking only at who was admitted makes high performance on one criterion go with lower performance on the other, purely as an artefact of the filter. The practical consequence is that adjustment is not automatically safer than no adjustment. Controlling a common cause removes a spurious path; controlling a common effect opens one. Since both operations are called controlling for a variable, the label conceals opposite effects. The remedy is procedural: draw the arrow directions before deciding which variables to hold fixed, and treat selection into the data as a variable in the diagram rather than as a fact about the sample.",
    example:
      "A program admits applicants who show exceptional research potential or exceptional performance in another dimension. Among admitted students, someone with weaker research credentials must generally have stronger performance to have qualified at all, so within the admitted group the two traits are negatively associated, even if they are independent among applicants. The association is produced by the admission rule, which is a common effect of the traits. Nothing about the students has changed, and no one's research ability was reduced by their performance record. Notice how easy it is to tell the wrong story: someone looking only at the admitted cohort may conclude that research skill trades off against performance, and may even propose a policy to correct the trade-off. The correction would be a correction of the admission filter's artefact, not of a fact about people.",
    depth: {
      definitions:
        "A collider is a variable with two or more causes, both arrows pointing into it. Conditioning means restricting analysis to a level of a variable or including it as a control. Selection bias arises when the sample is conditioned on a variable related to both the exposure and the outcome. A fork is a common cause, whose arrows point outward. A chain is a mediating path. Berkson style bias is selection on a common effect in a clinical or institutional setting.",
      mechanism:
        "The mechanism is arithmetic as much as causal. If admission requires a high score on at least one of two criteria, then among admitted cases there is a trade-off between the criteria that does not exist among applicants, because a low value on one must be offset by a high value on the other. Conditioning on the collider holds the sum above a threshold, which makes the parts move against each other. The same structure appears whenever a dataset contains only cases that passed some filter, applied unevenly to the two traits, which is why the filter belongs in the diagram.",
      secondExample:
        "A hospital studies whether a risk factor predicts a disease, using only patients who were admitted. Admission depends on symptoms and on the risk factor itself, since the factor also causes other conditions that lead to admission. Within admitted patients, the factor can appear protective, because people with the factor are admitted for reasons unrelated to the disease, diluting the group. The remedy is not a better statistical test but a different sample or an explicit model of the admission rule. This pattern, where the sampling frame behaves like a collider, is common in institutional data.",
      mistake:
        "The error is treating every control variable as a safeguard, so that the analysis looks more rigorous the more variables it holds fixed. When one of those variables is a common effect, the adjustment manufactures an association. A second error is failing to notice that the sample itself was selected, and reasoning as though the dataset were the population. A third is correcting in the opposite direction, refusing to adjust for genuine confounders out of a general suspicion of adjustment.",
      application:
        "Audit the sampling frame before choosing controls. Ask what had to be true for a case to enter the data, and whether that condition was influenced by both the exposure and the outcome. In user analytics, the filter is often something like completing a signup or remaining active; in clinical data, it is being admitted or tested. Naming the filter as a variable usually resolves the dispute about which controls belong in the model.",
      summary:
        "Conditioning on a common effect manufactures an association between its causes. Selection into a dataset is conditioning, so draw the arrows before choosing controls.",
    },
    readings: [
      {
        title: "Causal Models",
        url: "https://plato.stanford.edu/entries/causal-models/",
        note:
          "Covers colliders and the asymmetry between conditioning on a common cause and a common effect, which is the whole argument of this lesson in technical form.",
      },
      {
        title: "Simpson's Paradox",
        url: "https://plato.stanford.edu/entries/paradox-simpson/",
        note:
          "Examines cases where an association reverses under conditioning, a vivid companion to the collider case where conditioning creates an association rather than reversing one.",
      },
    ],
    visual: {
      title: "Checking whether the sample is a collider",
      description:
        "A sequence that treats selection into the data as a variable, then decides which controls are safe.",
      steps: [
        "Write down what had to be true for a case to appear in your dataset, including administrative and behavioural filters.",
        "Draw the arrows among exposure, outcome and the filter, and mark any variable with two arrows pointing into it.",
        "Identify which controls you planned to use, and label each as common cause, common effect, mediator or unrelated.",
        "Keep the common causes, and drop or model the common effects, noting what association each removal changes.",
        "Restate the finding as conditional on the selection, and say which population the claim would hold in.",
      ],
    },
  },
  '50': {
    explanation:
      "Preregistration is the practice of recording hypotheses, outcomes and analysis decisions before the relevant data are examined. Its epistemic purpose is to date the decisions. In an ordinary analysis many choices are made while looking at the data: which outcome to emphasise, which subgroups to inspect, which covariates to include, when to stop. Each choice can be defensible, and the sequence of them can produce an impressive pattern even when nothing is there, because the search space is large and only its best result is reported. Preregistration makes the difference between confirming a hypothesis and generating one visible, so that a reader can tell which is which. It does not guarantee a sound design, and it does not forbid exploration, which is where new hypotheses come from. What it changes is the label attached to a finding. A report that separates what was planned, what changed and why, and what independent follow-up would test a new idea, is doing the work that preregistration is meant to support, whether or not a document was filed.",
    example:
      "A researcher plans to test one primary outcome and finds little support for it. While exploring the data she divides the sample many ways and finds a striking pattern in one subgroup. The pattern may be real and worth investigating. Its evidential status, however, is not that of a prediction, because the analysis that produced it was chosen after seeing the data, and with enough divisions some pattern will look strong. Presenting it as the sole prior hypothesis hides the search and inflates its credibility, and a reader cannot detect the inflation from the report. The honest presentation is short: the planned test failed, an exploratory search across the subgroups found this pattern, the search was informed by the observed data, and an independent replication has been designed. That presentation costs a little rhetorical force and buys a result that other people can actually check.",
    depth: {
      definitions:
        "Preregistration records hypotheses and analysis plans before outcomes are examined. A confirmatory test evaluates a hypothesis specified in advance. Exploratory analysis generates hypotheses from data. Researcher degrees of freedom are the analysis choices available to an investigator. Selective reporting is the publication of a favourable subset of results. A registered report is a publication format in which review happens before results are known.",
      mechanism:
        "The mechanism is about the number of attempts rather than the honesty of any single one. When many analyses are possible and only the most impressive is reported, the reported result is the maximum of many draws, and its nominal uncertainty understates the real uncertainty. Dating the decisions removes this, because a hypothesis fixed in advance has one chance to fail. Exploration retains its value as hypothesis generation, and its results carry an obligation, namely independent testing before they are treated as established.",
      secondExample:
        "A product team tests a new onboarding flow and finds no effect on activation. During review, someone notices that users on one device type improved substantially. The team can announce a device-specific win or can report the planned test as null and the device split as a hypothesis. The second option is more useful, because it invites a follow-up test on that device, and it protects the team from building a roadmap on a pattern that may be the best of many comparisons. Nothing about the data changed; the description of the search did.",
      mistake:
        "The commonest error is retrospective prediction, in which a finding discovered in exploration is described as what was expected all along. A close second is treating preregistration as a guarantee, so that a registered analysis is accepted without checking the design, the measurement or the power. A third is the overcorrection that treats all exploration as illegitimate, which would remove the main source of new hypotheses. The distinction to preserve is between the status of a finding and its interest.",
      application:
        "Apply the discipline to your own analyses as much as to published ones. Write the question, the outcome and the analysis before looking, even in a single afternoon's work. When you explore, keep a note of what you tried and how many comparisons you made, and present anything found that way as exploratory. In reading, ask which results were planned and whether the report lets you tell.",
      summary:
        "Preregistration dates the analysis decisions, separating confirmation from exploration. It does not guarantee a good design, and exploration remains legitimate when labelled as such.",
    },
    readings: [
      {
        title: "Confirmation",
        url: "https://plato.stanford.edu/entries/confirmation/",
        note:
          "Read the material on hypothetico-deductive testing and novel prediction, since the value of fixing a hypothesis in advance depends on how a test is supposed to work.",
      },
      {
        title: "Scientific Method",
        url: "https://plato.stanford.edu/entries/scientific-method/",
        note:
          "Traces the history of methodological rules and the hypothetico-deductive picture in which a hypothesis is stated and then tested, the ancestor of the preregistration rationale.",
      },
    ],
    visual: {
      title: "Labelling planned and unplanned findings",
      description:
        "A sequence for reporting a study so a reader can tell confirmation from exploration without needing to trust the author.",
      steps: [
        "Record the hypothesis, primary outcome and analysis before looking at outcomes, and keep a dated copy.",
        "During analysis, log every additional comparison, subgroup and model you try, with a count of how many were tried.",
        "Sort the results into planned and unplanned, and report the planned test first regardless of its result.",
        "For unplanned findings, state the search that produced them and why the pattern is worth a second look.",
        "Propose the independent test that would convert an exploratory finding into a confirmatory one, with its outcome specified.",
      ],
    },
  },
  '51': {
    explanation:
      "Consequentialism holds that the rightness of an act depends on its consequences, and the act and rule versions agree about that while disagreeing about the unit of assessment. Act consequentialism evaluates each particular action by its own consequences: in these circumstances, this act produces the best available outcome, so it is right. Rule consequentialism evaluates actions by rules, asking which code of rules would have the best consequences if generally accepted or followed, and then requiring conformity to the code. The formulations differ in detail, and the detail matters: a rule view that only asks which rule would be best if everyone followed it in this case collapses toward the act view, while a view about accepted practice is genuinely distinct. The two positions then face mirror-image objections. A rule view must explain why breaking a rule is wrong when this particular breach appears to do more good, and answer the charge of rule worship. An act view must explain how an agent is supposed to know the consequences, since its standard apparently demands a foresight no one has, and must count the indirect effects of acting on a standard.",
    example:
      "A charity publishes a fabricated progress report to attract donations, reasoning that the money will do real good. On an act analysis, the immediate effects are favourable and the analysis cannot stop there: the risk of discovery, the loss of trust if it comes, the precedent set for others in the sector, and the effect on staff who learn how the figures are produced all belong in the calculation. Once those are counted, the act may well be worse than the honest alternative, and the reasoning is distinctively act consequentialist. On a rule analysis, the question is different in kind: what would the practice of permitting fabricated fundraising reports do to giving, trust and scrutiny across the sector? The rule view can reach the same verdict from a different direction, and that is the point. Agreement on the verdict does not show that the two theories are the same.",
    depth: {
      definitions:
        "Act consequentialism assesses individual acts by their consequences. Rule consequentialism assesses acts by their conformity to rules whose acceptance or general following has the best consequences. A maxim or rule is a general policy of action. Rule worship is the charge that a rule view honours rules when the point of having them is the good they produce. Expected consequences are consequences weighted by their probability. Indirect effects include the consequences of others imitating the act or revising their expectations.",
      mechanism:
        "The rule view's distinctive resource is the coordination argument. Rules are public, learnable and used by fallible agents, so what happens under a rule is not the sum of what would happen if each case were optimised by an ideal judge. Trust, promise keeping and fair dealing work because people can predict one another, and a practice of exemption for whoever judges the exception worthwhile erodes that predictability. The act view's distinctive resource is the refusal to let a rule block an outcome that is plainly better, plus the thought that the rule's own justification is consequentialist and so cannot outrank consequences when they diverge sharply.",
      secondExample:
        "Consider whether to break a promise to meet a friend in order to help a stranger. An act consequentialist weighs the good done against the disappointment and the erosion of a particular relationship, and may conclude the breach is right. A rule consequentialist asks what the practice of promise keeping with an exception for attractive opportunities does to the value of promises generally, and may conclude the breach is wrong even though this instance looks favourable. The disagreement is not about sentiment but about which unit of assessment carries the justification.",
      mistake:
        "A frequent error is thinking rule consequentialism is deontology with a cost benefit table, namely that it cares about intentions or intrinsic duty. It does not; the rule is justified by consequences, which is exactly why the rule worship objection is pressing. The matching error on the act side is the fantasy of perfect foresight, in which consequences are assessed as though known, rather than by expected value under uncertainty.",
      application:
        "The distinction is useful whenever an institution states a policy and then considers an exception. Ask whether the justification offered is about this case or about the practice. If it is about the practice, the exception needs an argument that the practice survives it. If it is about this case, the policy is being treated as a rule of thumb, and that should be said plainly.",
      summary:
        "Act consequentialism assesses acts, rule consequentialism assesses rules justified by their consequences. The rule view owes an answer to rule worship, and the act view to uncertainty.",
    },
    readings: [
      {
        title: "Consequentialism",
        url: "https://plato.stanford.edu/entries/consequentialism/",
        note:
          "The main statement of the family, including act and rule versions, the demandingness and uncertainty objections, and how indirect strategies are meant to answer them.",
      },
      {
        title: "Rule Consequentialism",
        url: "https://plato.stanford.edu/entries/consequentialism-rule/",
        note:
          "Sets out the rule view in its own terms, including the formulation choices and the rule worship objection, which is the point at which the lesson's two sides diverge.",
      },
    ],
    visual: {
      title: "Asking which unit is being justified",
      description:
        "A sequence that identifies whether an argument assesses a single act or a practice, and then tests it against the objection that fits.",
      steps: [
        "State the action under discussion and write the consequences the argument actually counts.",
        "Ask whether the justification cites this case alone or the effects of a general practice of acting this way.",
        "If it cites the practice, ask what acceptance of the rule would do to trust and to others' expectations.",
        "If it cites the case, ask how the consequences were known and whether imitation and precedent were counted.",
        "State the verdict, then name the objection your version still has to answer.",
      ],
    },
  },
  '52': {
    explanation:
      "Kantian universalization tests a maxim, and a maxim is a policy rather than a description of a physical action. It states what the agent proposes to do, in these circumstances, for this end: whenever I need money, I will promise repayment intending not to repay, so that I can obtain a loan. The test asks whether that policy can be willed as universal law, and it is not a survey of how many people would object. Kant's own discussion distinguishes two ways the test can fail. In one, the maxim cannot even be conceived as a universal law without contradiction, because the practice it depends on would be destroyed by universal adoption. In the other, the maxim can be conceived universally but cannot be consistently willed, because a rational agent who universalized it would be undercutting the ends she is pursuing. Formulating the maxim fairly is the hardest part and the part that does the most work. Adding a personal name, or narrowing the circumstances until the maxim describes only this agent, manufactures an exemption rather than passing the test. Different formulations of the categorical imperative and different readings of the universalization procedure lead to substantive disputes that are still live.",
    example:
      "Take the familiar case of obtaining money by a promise of repayment made with the intention never to repay. The maxim is not merely the utterance; it is the policy of making such promises when money is wanted. Universalize it: everyone in need of money makes promises they do not intend to keep. Promising then loses its point, because no one would accept a promise as a reason to part with money, and the institution of lending on a promise would collapse. The agent's own act depends on that institution operating, which is why the maxim cannot be willed universally without contradiction. The criticism is not that the liar is unusual or disliked; it targets the structure of exploiting a practice while adopting a maxim incompatible with the practice's universal operation. The same analysis shows why the test is not a popularity vote: the practice would break even if nobody complained.",
    depth: {
      definitions:
        "A maxim is a subjective principle of action, stating what an agent intends in given circumstances for a given end. Universalization is the procedure of asking whether the maxim could hold as universal law. A contradiction in conception arises when universal adoption would make the practice impossible. A contradiction in the will arises when the maxim can be universalized but cannot be consistently willed. The categorical imperative is Kant's supreme principle of morality. A hypothetical imperative commands conditionally on an end.",
      mechanism:
        "The procedure works by making the dependence of an action on a general practice explicit. Most maxims presuppose that others behave in a coordinated way, and the test asks what the maxim does to that coordination when generalized. Where the practice is the very thing being relied on, universal adoption removes the reliance, and the maxim is self-undermining. This is why the formulation of the maxim governs the outcome: a maxim that hides the reliance, or that exempts the agent, produces a different result from one that states it honestly.",
      secondExample:
        "Consider the maxim of making a promise with no intention of keeping it when keeping it would be inconvenient. Stated as a policy for all agents in that position, it does not merely cause disappointment; it removes the reason anyone has to accept promises. Stated instead as a policy only for people named in a certain way, or only when the inconvenience exceeds a threshold known to the agent alone, the maxim no longer describes a public practice and the test no longer applies to anything shareable. The lesson generalizes: the fairness of the formulation can be checked by asking whether you would accept the same maxim stated from another agent's position.",
      mistake:
        "The main error is rigging the maxim, either by naming the agent or by including hidden conditions that make the policy unrepeatable. A second is treating the test as a prediction about what would happen if everyone acted this way, which turns it into an empirical forecast rather than a test of consistency. A third is supposing the test settles every case: interpreters disagree about its scope, and Kantian ethics is not exhausted by universalization.",
      application:
        "The test is useful in professional and institutional settings, where the question is what rule you are acting on. Ask what policy your conduct expresses, state it without a personal exemption, and ask whether the practice it relies on survives that policy becoming general. This is a sharper question than whether the conduct is defensible in this instance.",
      summary:
        "Universalization tests a maxim, not an act, and a maxim must be stated fairly. The test fails when general adoption destroys the practice the maxim relies on.",
    },
    readings: [
      {
        title: "Kant's Moral Philosophy",
        url: "https://plato.stanford.edu/entries/kant-moral/",
        note:
          "Presents the categorical imperative, the universal law formulation and the two kinds of contradiction, and records where interpreters disagree about the procedure.",
      },
      {
        title: "Deontological Ethics",
        url: "https://plato.stanford.edu/entries/ethics-deontological/",
        note:
          "Places the universalization test among deontological theories more broadly, which helps when comparing it with the duty based views in the following lessons.",
      },
    ],
    visual: {
      title: "Stating and testing a maxim",
      description:
        "A sequence that produces a shareable maxim and then applies the universalization test to it honestly.",
      steps: [
        "Describe what you propose to do in these circumstances, for this end, without mentioning your own name.",
        "Check the formulation for hidden exemptions and for conditions only you can detect.",
        "Universalize it and ask whether the practice it relies on could still function if everyone acted so.",
        "If it could, ask whether a rational agent could consistently will that world while pursuing the same end.",
        "Record the verdict and the rival formulation you did not use, since the formulation often decides the case.",
      ],
    },
  },
  '53': {
    explanation:
      "Kant's humanity formulation requires that rational agents be treated as ends in themselves, and it forbids treating anyone merely as a means. The word merely carries most of the weight. Cooperation routinely involves using another person's services: a tutor uses a learner's fee, a learner uses a tutor's knowledge, and neither is thereby reduced to an instrument. What the prohibition targets is a relation in which a person's agency and ends are bypassed, so that they function as a tool within someone else's plan without the standing to assess or refuse it. Consent is central to that, and it must not be reduced to a checkbox. Consent obtained by deception is not the relevant kind, because the person did not choose under a description they could assess. Coercion, and the absence of acceptable alternatives, raise the same question about whether an agreement expresses agency or merely records a constraint. Note that other moral theories can reach the same verdicts on these cases while explaining them differently, so agreement in judgement is not agreement in reasoning.",
    example:
      "A tutor openly offers lessons at an agreed fee. Both parties pursue their own ends through cooperation: the tutor wants income, the learner wants competence, and each understands what the other gets. Nothing about the exchange makes one a tool of the other, even though each uses the other's services. Now consider a tutor who hides a material limitation, say a lack of the qualification the learner asked about, in order to secure the payment. The learner has paid for something under a description that is false, and the choice they made could not have been informed. The difference is not the presence of money or the presence of self interest. It is that in the second case deception obstructs the learner's informed agency, so the learner functions as a means of the tutor's plan rather than as a participant able to assess it. Asking what the learner could have understood changes the verdict, and it is a question that does not require a consequence calculation.",
    depth: {
      definitions:
        "The humanity formulation requires treating rational nature as an end in itself. To treat someone as an end is to respect their capacity to set and pursue ends. To treat someone merely as a means is to use them without the standing their agency requires. Informed consent is agreement given under a description the agent understands. Coercion is pressure that removes acceptable alternatives. Exploitation is taking advantage of another's constrained position for one's own benefit.",
      mechanism:
        "The formula works by distinguishing two ways a person can figure in another's plan. A person can be a means while also sharing in the end, when they understand the arrangement and can decline it. A person is a mere means when their participation is secured without that understanding or that option, since then their agency contributes nothing to the transaction except compliance. This is why deception is treated as more than a defect of information: it substitutes the deceiver's description for the agent's own, which is precisely the structure the formula forbids.",
      secondExample:
        "An employer offers a wage with hours and conditions stated accurately, and a worker accepts. The worker is a means to production and is also an end, since the terms were assessed and accepted, and the worker may leave. Now suppose the conditions are misdescribed, or the worker has no alternative but to accept terms that leave no time for anything else. The first variation is deception and the second is the constrained alternative, and both raise the question of whether the agreement expressed agency. Whether a specific wage is just is a further question, and the humanity formula alone does not answer it.",
      mistake:
        "The common misreading is that any use of another person, or any commercial exchange, treats them merely as a means, which would make ordinary cooperation impossible. The opposite error is treating a signature or a click as sufficient evidence of respect, when the question is whether the choice was informed and unforced. A third is supposing that this formulation settles questions of distribution, which it does less well than theories built for that purpose.",
      application:
        "The formulation is practically useful wherever one party controls information: consent forms, contracts, sales conversations, performance management. The question to ask is not whether agreement was obtained but whether the person could have understood the terms and could have refused them. That reframing catches cases a signature requirement misses.",
      summary:
        "Using another's services is not treating them merely as a means. The prohibition targets bypassed agency, so deception and unavailable alternatives undermine consent.",
    },
    readings: [
      {
        title: "Treating Persons as Means",
        url: "https://plato.stanford.edu/entries/persons-means/",
        note:
          "Analyses the merely as a means relation in detail, including consent, deception and coercion, which is where the two tutoring cases in the lesson separate.",
      },
      {
        title: "Kant's Moral Philosophy",
        url: "https://plato.stanford.edu/entries/kant-moral/",
        note:
          "Locates the humanity formulation within Kant's argument, including its relation to the universal law formulation from lesson fifty-two.",
      },
    ],
    visual: {
      title: "Testing whether agency was bypassed",
      description:
        "A sequence for distinguishing cooperation from instrumentalization in a concrete transaction.",
      steps: [
        "Describe what each party gives and gets, and what each understands about the other's ends.",
        "Ask whether the person could have understood the terms, including anything material that was withheld.",
        "Ask whether refusal was genuinely available, and what refusing would have cost them.",
        "Identify where agency entered: what the person assessed, chose and could have declined.",
        "State the verdict in terms of informed standing rather than in terms of whether money or self interest was present.",
      ],
    },
  },
  '54': {
    explanation:
      "In W. D. Ross's pluralist approach, morality contains several distinct duties, among them fidelity, gratitude, justice, beneficence, self improvement and non maleficence. Each supplies a genuine moral reason, and none is derived from a single master principle. A prima facie duty is a duty that is binding unless it is overridden by a competing duty in the circumstances. The Latin phrase is often misread. Prima facie here does not mean an apparent duty that evaporates once you look closely, nor a mere intuition with no weight. It means a duty that really counts, whose claim can be outweighed. When duties conflict, judgement is required to determine the all things considered duty, and Ross's view deliberately does not supply a numerical ranking that would make the judgement mechanical. Two features of the view do real work. First, an outweighed duty does not simply vanish, which is why apology, explanation or compensation can be appropriate after acting rightly. Second, the view acknowledges that reasonable people may weigh the same conflict differently, without concluding that the disagreement is arbitrary.",
    example:
      "You promised a friend routine help with a move on Saturday. On the way, you encounter someone who needs urgent assistance after an accident. The duty of fidelity is real and it is not cancelled by the inconvenience of keeping it; the duty of beneficence is also real, and on this occasion it outweighs. Ross's view describes the result as an all things considered judgement rather than a calculation. The residual feature is the interesting part. Because the promise retained its moral significance, it still generates reasons: to notify your friend as soon as possible, to explain what happened, to apologize for the disruption and to rearrange the help you promised. If the promise had genuinely disappeared when outweighed, none of that would be owed, and the friend would have no standing to be told. The apology is therefore not a confession that the emergency help was wrong; it is a recognition that something of value was set aside.",
    depth: {
      definitions:
        "A prima facie duty is a genuine moral reason that can be overridden by another such reason. An all things considered duty is what one ought to do once every relevant consideration is weighed. Residual obligation is the reason left over after a duty is overridden, often requiring acknowledgement or repair. Moral pluralism holds that there are several irreducible kinds of moral consideration. A conflict of duties occurs when two prima facie duties cannot both be fulfilled. Intuition here refers to a considered moral judgement about a case, not to a gut feeling.",
      mechanism:
        "The structure is a set of defeasible reasons rather than a ranked list. Each duty contributes weight in the circumstances, and the weights are not fixed in advance, which is why the same pair of duties can be weighed differently in a different case. Overriding is not deletion: the defeated reason continues to bear on what the agent owes afterwards, which is how the account explains regret, apology and compensation without treating them as irrational. Where two duties genuinely tie, the view allows that the agent may face a tragic choice rather than a determinate answer.",
      secondExample:
        "A clinician promised to attend a family event, and a patient deteriorates on the same afternoon. Beneficence and the professional duty to care outweigh the promise, and the promise survives as a reason to call, explain and reschedule. Contrast a case in which the competing claim is trivial and the promise is grave: a small convenience does not override a serious commitment, and the residual apparatus is not needed. The difference between the cases is not the type of duty involved but the weight of the reasons in context, which is exactly what the pluralist account says cannot be read off a table.",
      mistake:
        "The commonest mistake is reading prima facie as apparent or provisional in the sense of not really counting, which empties the view of its pluralism. A second is expecting a decision procedure, then treating the absence of a ranking as a defect, when the view is explicitly designed to require judgement. A third is treating the residual obligation as sentiment, when it is a claim on the agent that others can legitimately press.",
      application:
        "The view is useful for institutional ethics where duties to different parties collide: a journalist's obligations to a source and to readers, a manager's to a team and to a client, a researcher's to participants and to the field. Naming the duties that are in play, and stating which was outweighed and what residual obligation follows, produces a defensible record that a single principle would flatten.",
      summary:
        "Prima facie duties are genuine reasons that can be outweighed. When one is overridden it leaves residual reasons, which is why apology and repair can be owed.",
    },
    readings: [
      {
        title: "Deontological Ethics",
        url: "https://plato.stanford.edu/entries/ethics-deontological/",
        note:
          "Sets out Ross's pluralism alongside other deontological theories, including the prima facie duties and the objection that the account offers no decision procedure.",
      },
      {
        title: "Moral Dilemmas",
        url: "https://plato.stanford.edu/entries/moral-dilemmas/",
        note:
          "Examines genuine conflicts between moral requirements, which is the setting in which the residual obligation idea in the lesson is doing its work.",
      },
    ],
    visual: {
      title: "Weighing a conflict and recording the residue",
      description:
        "A sequence for handling a collision of duties without pretending a single principle resolves it.",
      steps: [
        "List the duties in play by name, such as fidelity, beneficence, gratitude, justice, and say what each requires here.",
        "Check that each is a genuine reason rather than an apparent one, by asking what it would demand if it were the only consideration.",
        "Weigh the reasons in context, and state which is outweighed and why, without claiming the weights were fixed beforehand.",
        "Record the residual obligation the overridden duty leaves, such as notice, explanation, apology or compensation.",
        "Note any point at which reasonable people could weigh the same conflict differently, and say what turns on it.",
      ],
    },
  },
  '55': {
    explanation:
      "The doctrine of double effect holds that there is a morally relevant difference between harm that is intended, including harm used as a means to one's end, and harm that is foreseen as a side effect of pursuing a good end. In the traditional formulation, an act with a bad side effect may be permissible when the act itself is not wrongful, the bad effect is not the means by which the good is achieved, the intention is directed at the good, and the bad effect is proportionate to the good. The third condition is the one that does most of the work and the one most often misapplied. Saying that one meant well is insufficient, because intention is not a feeling that accompanies an act; it is the structure of the plan. If the plan only works by producing the harm, the harm is intended in the relevant sense, whatever the agent's sentiments. Both the doctrine and its applications are contested, and the debate is substantive rather than settled: critics argue that the distinction between intended means and foreseen side effects does not track anything morally important, while defenders argue that it marks the difference between using people and accepting costs.",
    example:
      "Two demolition plans for the same building, each necessary in the sense that the building must come down. In the first, residents are warned, alternative accommodation is arranged, and the plan proceeds while accepting that some inconvenience is unavoidable; the inconvenience is foreseen and not sought, and the plan would work just as well if it turned out smaller than expected. In the second, residents are deliberately frightened, because fear is the chosen method of making them leave before the demolition date, and the plan depends on their fear to succeed. In the second, the distress is instrumental: remove it and the plan fails. That contrast establishes the means and side effect distinction, and that is all it establishes. It does not settle whether either plan is permissible, since proportionality, alternatives and the character of the act still have to be examined, and a defender of the first plan still owes an argument that the accepted inconvenience is proportionate.",
    depth: {
      definitions:
        "Intention covers what an agent aims at, including the means chosen. A side effect is a foreseen consequence not sought as a means or end. The doctrine of double effect permits certain acts with both good and bad effects under stated conditions. Proportionality requires the good to be sufficient relative to the bad. The means principle holds that one may not achieve a good end by producing harm to some as the method. Foresight is knowledge that an effect will occur.",
      mechanism:
        "The doctrine separates the description of a plan from the attitude of the agent. A plan is analysed by asking which effects it requires and which it merely accepts: an effect is required if removing it from the description makes the plan fail. This is why the doctrine can be applied without reading minds, and why it is vulnerable to redescriptions, since an agent may present a required effect as accepted. The further conditions exist to prevent the first condition from doing all the work, since almost any act can be described in a way that makes its immediate object sound innocent.",
      secondExample:
        "A palliative treatment that relieves pain and may shorten life, given because the pain is severe and the relief is the point, differs from a lethal dose administered because the death is what ends the suffering. In the first, the relief is the mechanism and the shortening is accepted; in the second, death is the mechanism. Whether the first is permissible depends on proportionality and on the alternatives, and the distinction alone does not respond to a critic who doubts that intention makes the moral difference claimed.",
      mistake:
        "The standard error is treating foresight as intention, so that any known consequence is described as aimed at, which collapses the distinction the doctrine exists to draw. The mirror error is treating a sincere statement of good intentions as sufficient, which ignores that the plan may require the harm. A third is thinking the doctrine delivers a verdict, when it sorts intended from accepted effects and leaves proportionality and alternatives open.",
      application:
        "The doctrine is used in clinical ethics, military planning and risk communication. Its practical contribution is a way of asking what a plan requires as against what it accepts. Where an institution describes unavoidable harm as accepted, the check is whether the plan would still work if that harm were smaller, and whether less harmful alternatives were actually considered.",
      summary:
        "Double effect distinguishes harm intended as a means from harm foreseen as a side effect. Ask what the plan requires to work, then examine proportionality separately.",
    },
    readings: [
      {
        title: "Doctrine of Double Effect",
        url: "https://plato.stanford.edu/entries/double-effect/",
        note:
          "States the traditional conditions, the intention and means distinctions, and the main objections, including the charge that the doctrine is manipulated by redescribing acts.",
      },
      {
        title: "Doing vs. Allowing Harm",
        url: "https://plato.stanford.edu/entries/doing-allowing/",
        note:
          "Provides the neighbouring distinction between acting and omitting, which the next lesson takes up and which is often confused with the intended and foreseen contrast.",
      },
    ],
    visual: {
      title: "Reading a plan for what it requires",
      description:
        "A sequence that identifies intended means and accepted side effects by testing the plan, not the agent's manner.",
      steps: [
        "Write the plan as a sequence of steps leading to the stated end, including how each step is supposed to work.",
        "For each harmful effect, ask whether the plan still succeeds if that effect is smaller than expected.",
        "Mark effects whose removal makes the plan fail as required, since those are intended in the relevant sense.",
        "Check the remaining conditions separately: the character of the act, the availability of alternatives and proportionality.",
        "State the verdict as conditional on those conditions rather than as a conclusion from the distinction alone.",
      ],
    },
  },
  '56': {
    explanation:
      "Many ethical views treat a distinction between causing harm and allowing harm as morally significant, and the distinction is easiest to state as a contrast between an act and an omission. Consequentialist objections press the opposite way: if an outcome was avoidable at bearable cost, the fact that it came about through inaction rather than action looks like a description of the mechanism rather than a justification, and the term negative responsibility names the responsibility one bears for outcomes one could have prevented. Neither description settles a case. The distinction is a conceptual tool, and what follows from it depends on further facts. Duties of care, prior involvement, professional role, knowledge, capacity and the cost of rescue can all make an omission gravely wrong, which is why the phrase I did not cause this is a poor defence in many institutional settings. The lesson's warning is against a specific slide: from the intelligibility of the act and omission distinction to the conclusion that inaction is presumptively permissible. The distinction can be real and the omission still be the thing one must not do.",
    example:
      "A caretaker notices a hazard in the area they are responsible for: a loose fitting that could be removed safely in a few minutes. Saying that they did not create the hazard is accurate and identifies an omission rather than a harmful act. It leaves the role-based protective duty untouched, because the duty attaches to the position and to the knowledge, not to the authorship of the risk. Now compare an uninvolved stranger who has no knowledge of the hazard and no role in the building. Their responsibility differs, and it differs for additional reasons rather than because omission is innocent. They lack knowledge, so there is nothing they could have done in the relevant sense; they have no role, so no protective duty attaches; and the cost of acting is different for them. The comparison shows what is doing the work in the caretaker case, namely knowledge, capacity and role, rather than the act and omission label.",
    depth: {
      definitions:
        "An act is a doing that brings about an outcome. An omission is a failure to act where action was possible. Negative responsibility is responsibility for outcomes one did not produce but could have prevented. A duty of care is a positive obligation attached to a role or relationship. The acts and omissions doctrine holds that causing harm is generally worse than allowing it. Capacity concerns whether the agent could have prevented the outcome at acceptable cost.",
      mechanism:
        "The distinction earns its place by marking differences in what an agent did, which matters for some questions, such as what to say about the agent's intentions and what a rule may permissibly require. It does not by itself mark differences in what an agent owes, since obligations also arise from roles, relationships, knowledge and capacity. Arguments for the distinction typically appeal to the difference between imposing harm and failing to benefit, and arguments against it appeal to the arbitrariness of a moral difference that turns on the arrangement of limbs or the direction of causation.",
      secondExample:
        "A safety officer receives a report of a failing alarm system and files it without escalation, and a fire later injures staff. The officer caused nothing and omitted a great deal. Contrast an engineer who installs a faulty system, which is a clear case of causing. Most institutional cases sit between these, and the analysis that matters is not the label but the specific obligations attached to the role, what the agent knew, and what acting would have cost. That analysis also tells you what the correct description of the failure is, which is usually more useful than the verdict that inaction is or is not permissible.",
      mistake:
        "The error to avoid is using the distinction as a licence, so that any harm that arrives through inaction is treated as someone else's business. Its mirror is collapsing the distinction entirely, which loses real differences in what agents intend and in what rules can demand. A third is deciding the description first and the obligations never, when the useful questions are about role, knowledge and capacity.",
      application:
        "The lesson applies wherever something is nobody's job until it fails: maintenance, moderation, monitoring, safeguarding. The practical response is to make omissions visible by assigning role-based duties and by treating knowledge as the point at which capacity begins. In personal cases, the same questions apply, with more room for judgement about what can reasonably be asked.",
      summary:
        "The act and omission distinction is intelligible and does not license inaction. Role, knowledge, capacity and cost of rescue determine what an omission costs the agent.",
    },
    readings: [
      {
        title: "Doing vs. Allowing Harm",
        url: "https://plato.stanford.edu/entries/doing-allowing/",
        note:
          "Sets out the distinction, the arguments for and against its moral significance, and the cases that make the difference between causing and allowing hard to draw.",
      },
      {
        title: "Consequentialism",
        url: "https://plato.stanford.edu/entries/consequentialism/",
        note:
          "Read for the consequentialist pressure on the distinction, including the idea that avoidable outcomes count whoever produced them, which is the objection the lesson balances.",
      },
    ],
    visual: {
      title: "Analysing an omission without hiding behind it",
      description:
        "A sequence that moves from the label to the facts that actually generate responsibility.",
      steps: [
        "Describe what happened as an act or an omission, then set the label aside and write the facts underneath it.",
        "List the agent's role and any duty of care that attaches to it, including informal expectations.",
        "Establish what the agent knew or could readily have known, since knowledge marks where capacity begins.",
        "Assess the cost of acting: time, risk, money, competing obligations, and whether rescue was feasible at all.",
        "State the responsibility that follows, and compare it with the responsibility of an uninvolved party to see what the role added.",
      ],
    },
  },
  '57': {
    explanation:
      "The control condition says that moral assessment should depend on what lies within an agent's control. Moral luck is the name for the cases where factors beyond control appear to affect moral judgement, and it comes in several forms. Resultant luck concerns how an action turns out. Circumstantial luck concerns the situations an agent happens to face. Constitutive luck concerns the traits and capacities an agent has. The puzzle is not that consequences have no practical relevance; they plainly do, since outcomes determine what must be repaired. The puzzle is that blameworthiness, compensation and emotional response seem to be pulled in different directions, and it is unclear which of them should track outcomes. Two careless drivers behave identically, and only one encounters a pedestrian. Both were reckless, so their culpability looks equal. Only one caused an injury, so their obligations differ. The lesson's contribution is to hold those two judgements apart rather than letting either absorb the other, and to notice how strongly ordinary blame responds to outcomes even when we say that control is what matters.",
    example:
      "Two drivers take the same corner at the same excessive speed, with the same inattention and the same disregard for the risk. One arrives home; the other strikes a pedestrian who stepped out. Nothing in the agents' control differed, and yet the second faces criminal liability, civil damages, a lifetime of reflection and social condemnation, while the first may receive a fine and forget the evening. It is coherent to say that their culpability for the risk-taking is equal and that their obligations afterwards are unequal, because the injury creates duties of compensation and care that the near miss does not. What is harder to defend is the thought that the first driver did nothing wrong because nothing happened, or that the second driver's wrongdoing is exhausted by the outcome. The emotional response of the second driver is also not straightforward evidence of greater guilt; it may be the appropriate response to having caused harm.",
    depth: {
      definitions:
        "The control condition holds that moral assessment should depend on what the agent controls. Resultant luck concerns outcomes. Circumstantial luck concerns the situations one faces. Constitutive luck concerns one's character and capacities. Culpability is the blameworthiness of the agent's conduct. Strict liability is legal responsibility without fault. Compensation is the obligation to make good a loss one has caused.",
      mechanism:
        "The tension arises because two evaluative practices run at once. Culpability assesses the quality of the choice, and its natural inputs are what the agent knew, could have known and could have done otherwise. Liability and repair respond to the world, where an injury exists and someone must bear its cost. When a single verdict is demanded, one practice colonises the other, and the result is either a morality indifferent to harm or a morality that treats bad luck as bad character.",
      secondExample:
        "Two surgeons perform the same operation with the same care, and a rare complication occurs in one case. Their skill and diligence are equal, and only one patient suffers. Responsibility to explain, to support the patient and to review the case falls on the surgeon whose patient was harmed, while blame for negligence falls on neither. A system that treats the complication as evidence of fault will produce defensive practice, and a system that treats it as morally irrelevant may neglect the patient. Keeping the two judgements distinct is what allows both responses to be proportionate.",
      mistake:
        "The usual error is to conclude that because outcomes matter practically, they must matter to culpability, which converts luck into desert. The opposite error is to insist that only control matters and then to have nothing to say about victims, repair or the emotional life of the person who caused harm. A third is to use moral luck as an excuse, treating any influence of circumstance as a reason to withhold all assessment.",
      application:
        "The distinction is most useful in institutional design: disciplinary systems, incident review, insurance and compensation. Assigning fault on the basis of outcomes produces both injustice and concealment, since people learn to hide near misses. Separating culpability from liability lets an organisation learn from outcomes without pretending that unlucky agents were negligent, and it lets it compensate harm without requiring blame.",
      summary:
        "Culpability tracks control while liability tracks outcomes. Keeping them apart preserves both a fair assessment of agents and a serious response to harm.",
    },
    readings: [
      {
        title: "Moral Luck",
        url: "https://plato.stanford.edu/entries/moral-luck/",
        note:
          "Distinguishes resultant, circumstantial and constitutive luck and sets out the arguments that the control condition cannot be given up or fully satisfied.",
      },
      {
        title: "Justice and Bad Luck",
        url: "https://plato.stanford.edu/entries/justice-bad-luck/",
        note:
          "Extends the problem to distributive questions, asking when unchosen misfortune is something others must repair, which is the social version of the drivers case.",
      },
    ],
    visual: {
      title: "Separating culpability from liability",
      description:
        "A sequence that keeps the assessment of the agent apart from the obligations created by what happened.",
      steps: [
        "Describe what the agent controlled: the choice, the information available and the alternatives open.",
        "Describe what was outside control: the outcome, the circumstances and the traits that shaped both.",
        "Assess culpability from the controlled conduct alone, and note whether a near miss would change it.",
        "Assess liability and repair from the outcome, and name who bears the loss if no one is blamed.",
        "Decide what each party is now owed, and check whether your emotional response tracks culpability or merely harm.",
      ],
    },
  },
  '58': {
    explanation:
      "Scanlonian contractualism holds that an act is wrong if it would be disallowed by any principle that no one could reasonably reject as a basis for informed, unforced general agreement. Three parts of that formula do the work. The test is on principles, not on acts directly, so the question is always which general rule could be justified to everyone affected. The standard is reasonable rejection, not actual rejection, so the test is a normative one about the strength of objections rather than a survey of what people happen to accept. And the comparison is between principles, so a burden must be weighed against the alternatives available rather than against an imaginary baseline of no burdens at all. The view is not a consent theory: nobody has to sign anything, and a principle can be justified even if some people object to it unreasonably. Its distinctive consequence is a resistance to aggregation. If many people gain small benefits from an arrangement that imposes a severe burden on one person, the arithmetic of total benefit does not by itself settle the question, because the person bearing the burden still has a complaint to state.",
    example:
      "A proposed institutional rule imposes a severe and avoidable burden on one member, in exchange for small conveniences to a large number of others. A utilitarian calculation may find the aggregate favourable. A contractualist asks a different question: does that member have a reasonable complaint against this principle when it is compared with the alternatives that were available? The answer depends on the size and nature of the burden, on whether the alternatives impose comparable burdens on anyone else, and on whether the burden is avoidable. Counting beneficiaries does not answer the person who bears the concentrated cost, and invoking the majority does not address the content of their complaint. Note what the view does not say: it does not say that concentrated burdens are always decisive, since a principle that spared this person might impose worse burdens on others. It requires the comparison to be made rather than skipped.",
    depth: {
      definitions:
        "Contractualism holds that principles are justified when no one could reasonably reject them. Reasonable rejection is a standard for the strength of an individual's objection, taking account of the alternatives. Informed and unforced agreement excludes agreement produced by deception or duress. Aggregation is the summing of benefits and burdens across persons. A complaint is the statement of what a principle costs a particular person. Contractarianism, in contrast, grounds morality in actual agreement or mutual advantage.",
      mechanism:
        "The procedure works by shifting attention from totals to individuals, one at a time. For each person affected, the question is what this principle costs them compared with the alternatives, and whether that cost is one they could reasonably be asked to bear. Since every person's complaint is considered rather than summed, a severe burden on one cannot be dissolved by adding small gains for many others. The view then generates a substantive demand: principles must be formulated so that the worst placed complaint is answerable, which tends to favour rules that protect basic standing and that distribute avoidable burdens differently.",
      secondExample:
        "A workplace policy requires one team to work night shifts permanently, so that scheduling is simple for everyone else. The aggregate gain is real, and the burden is concentrated on a small group. A contractualist asks which principle could be justified to the night team: permanent night work for whoever is assigned, or rotation with compensation, or a rule fixing night work by agreement. Each principle is compared by asking what the worst placed person could reasonably reject. If rotating the burden is feasible at modest cost, a principle that concentrates it is hard to defend, not because the total is smaller, but because the concentrated burden cannot be answered.",
      mistake:
        "The error is treating contractualism as a demand for actual consent, so that any dissent is taken to defeat a principle. That misreads the test, which is about reasonable rejection. The mirror error is treating reasonable rejection as whatever the theorist finds unreasonable, which empties the standard of content. A third is assuming contractualism and consequentialism must disagree on every case; they often agree, and the disagreement appears in the reasoning rather than the verdict.",
      application:
        "The view is useful for policy design where burdens are concentrated: accessibility provisions, shift allocation, fee structures, moderation rules. The practical method is to write the candidate principles, identify who bears the worst burden under each, and ask whether the worst placed person could reasonably reject that principle given the alternatives. That question is more informative than a total, and it can be asked before a decision is made.",
      summary:
        "Contractualism tests principles against reasonable rejection, not actual consent. Compare the worst placed complaints across alternatives instead of summing benefits.",
    },
    readings: [
      {
        title: "Contractualism",
        url: "https://plato.stanford.edu/entries/contractualism/",
        note:
          "Sets out the reasonable rejection formula, the contrast with contractarianism and utilitarianism, and the objections about aggregation and about whose complaints count.",
      },
      {
        title: "Distributive Justice",
        url: "https://plato.stanford.edu/entries/justice-distributive/",
        note:
          "Background on how burdens and benefits are allocated across persons, which is the subject the contractualist test is applied to in the lesson's institution example.",
      },
    ],
    visual: {
      title: "Comparing principles by the worst complaint",
      description:
        "A sequence for applying reasonable rejection to a real allocation question instead of counting beneficiaries.",
      steps: [
        "State two or three candidate principles that could govern the decision, in general terms rather than for this case.",
        "For each principle, identify who bears the heaviest burden and state that burden concretely.",
        "Ask whether that person could reasonably reject the principle, given what the alternatives would cost others.",
        "Check that no complaint was manufactured or dismissed by assumption, and record the strongest objection you found.",
        "Choose the principle whose worst complaint is most answerable, and say what would change the comparison.",
      ],
    },
  },
  '59': {
    explanation:
      "Reflective equilibrium is a method rather than a doctrine. It seeks a considered fit among three things: judgements about particular cases, general principles, and relevant background beliefs, including empirical beliefs about how institutions and people work. Revision can move in any direction, and that mutuality is what distinguishes the method from both intuitionism and deductivism. An intuitionist treats case judgements as fixed data that principles must match; a deductivist treats principles as axioms from which judgements are derived. Reflective equilibrium allows either to give way, because intuitions can be biased by upbringing and familiarity, principles can be overbroad or too narrow, and background beliefs can be mistaken. The method is often described as narrow when it adjusts only the fit among one's own initial judgements, and wide when it compares rival frameworks and considers how one's judgements were formed. Coherence is the goal, and coherence is a standard of disciplined revision rather than a guarantee. A community can reach a stable consensus that is still mistaken, so agreement is not what the method aims at.",
    example:
      "You endorse equal treatment as a principle, then judge that accessible formats should differ by need. The two can look contradictory if equality means identical provision. Rather than discarding either immediately, refine the principle toward fair access, then test the refined version against cases: does it also justify extra tutoring for a struggling student, and would that follow be acceptable? Test it against resource constraints, since a principle that requires unlimited provision cannot guide a budget. Then examine the direction of revision honestly, by asking whether your judgement about accessible formats was itself shaped by familiarity with the people affected or by their absence from the conversation. Finally, compare the refined principle with a serious rival, for instance one that treats equal treatment as identical provision with separate accommodation, and ask which handles the cases better. Equilibrium is the state in which no further adjustment is wanted, and reaching it is an argument, not a feeling.",
    depth: {
      definitions:
        "Reflective equilibrium is a method of adjusting particular judgements, principles and background beliefs until they cohere. Considered judgements are judgements formed under conditions free of obvious distortion, such as haste or self interest. Narrow equilibrium adjusts within one's own set of beliefs. Wide equilibrium compares rival frameworks and examines how the initial judgements were formed. Coherence is mutual support among beliefs. A counterexample is a case whose judgement conflicts with a proposed principle.",
      mechanism:
        "The method runs as a loop. A principle is proposed, cases are judged, conflicts are located, and whichever element is least defensible is revised. Progress is measured by the reduction of unexplained conflict rather than by the survival of the original position. The wide version adds a second loop, since it asks whether the standards used to judge the cases are themselves defensible, and whether a rival framework would handle the same cases with fewer revisions. The danger is that the loop can terminate too early, when a judgement is simply protected from revision.",
      secondExample:
        "You believe promises should be kept, then judge that a promise to meet at a specific time may be broken to help at an accident. Either the principle narrows to exclude emergencies, or the judgement is revised. Test both: a principle with an emergency exception invites the question of who decides what counts, while refusing the exception makes ordinary morality unrecognisable. Comparing rival frameworks, such as a rule consequentialist account, may handle the pair with fewer adjustments. The method does not tell you which element to revise; it tells you that some element must move and that the move has to be argued.",
      mistake:
        "The characteristic failure is protecting the starting intuition, so that principles are adjusted indefinitely to match whatever one already believed. A milder version is stopping at narrow equilibrium and calling it coherence. The opposite failure is treating coherence as truth, which would make a consistent system correct by construction. Neither captures what the method claims, which is disciplined revisability in both directions.",
      application:
        "The method is the ordinary working procedure of applied ethics, law and policy analysis. In practice it means writing down the case judgements and the principle, marking which one you are prepared to revise and why, and deliberately constructing the strongest rival. In a committee, this becomes a productive format, because the disagreement is located in a specific commitment rather than in general outlook.",
      summary:
        "Reflective equilibrium adjusts case judgements, principles and background beliefs together. Wide equilibrium compares rivals, and coherence is disciplined revision rather than proof.",
    },
    readings: [
      {
        title: "Reflective Equilibrium",
        url: "https://plato.stanford.edu/entries/reflective-equilibrium/",
        note:
          "Explains the method, the narrow and wide versions, and the main objections, including the worry that it merely systematises existing prejudice.",
      },
      {
        title: "John Rawls",
        url: "https://plato.stanford.edu/entries/rawls/",
        note:
          "The method's most influential use, in which principles of justice are adjusted against considered judgements about particular cases and about the basic structure.",
      },
    ],
    visual: {
      title: "Reaching equilibrium by argument",
      description:
        "A sequence that makes each revision visible, so the outcome can be inspected rather than merely reported.",
      steps: [
        "Write the principle you hold and three case judgements it is meant to cover, including one that conflicts with it.",
        "Mark which element you are prepared to revise, and state the reason rather than the preference.",
        "Construct the rival principle that handles the conflicting case with the fewest further adjustments.",
        "Examine how the initial judgements were formed, including who was absent from the discussion producing them.",
        "Stop when no further adjustment is warranted, and record the remaining conflict instead of hiding it.",
      ],
    },
  },
  '60': {
    explanation:
      "The capstone asks for a decision, not a survey. A defensible public decision combines empirical uncertainty with explicit moral reasons, and the earlier levels supply the parts. From the evidence lessons: which claims are supported by independent routes, which are inferences from a model, and where underdetermination leaves the choice resting on a virtue rather than on data. From the logic lessons: whether the argument from those facts to the recommendation is valid, and which premise is doing the work. From the ethics lessons: consequentialist effects, duties and constraints, and contractualist objections, each used as a distinct test rather than blended into a single score. The tests often disagree, and pretending they converge hides the disagreement that a reader most needs to see. The output should be a bounded recommendation: what to do, for whom, at what cost, with the strongest objection stated in the objector's own terms, and a concrete condition under which the recommendation would be revised. A capstone is practice in producing that artifact, not a demonstration of expertise.",
    example:
      "A library has a fixed budget and must choose between expanding its standard collection and funding accessible formats. Begin by separating demand evidence from assumption: circulation figures are evidence, while an estimate of unmet need among users who cannot use standard formats is likely an inference from partial data. Next compare gains and exclusions. Standard materials serve many users cheaply and exclude those who cannot use them; accessible formats serve fewer users and address an exclusion that is not a matter of preference. Then apply the distinct tests. A consequentialist comparison of total benefit favours the standard expansion. A duty of equal access to a public service presses the other way, and a contractualist test asks whether the users facing exclusion could reasonably reject a principle that funded standard stock first. The example does not generate a universal budget formula, and it should not be presented as though it did. A defensible recommendation might prioritize a basic accessible collection, name the unmet demand it leaves, and commit to a review that would change the allocation if use or need data shifted.",
    depth: {
      definitions:
        "A public decision is a choice by an institution affecting people who did not individually consent. A bounded recommendation states the action, the population, the cost and the conditions of revision. An empirical premise asserts a fact about the world, while a normative premise asserts what ought to be done. A steelmanned objection is the strongest available version of the opposing case. A revision condition is a specified observation that would change the policy. Feasibility concerns whether an option can be implemented with available means.",
      mechanism:
        "The discipline works by keeping the argument's parts visible. State the alternatives, including the status quo, since an unstated baseline makes any change look like a pure gain. Attribute burdens to specific groups rather than to the public in general, because concentrated burdens are what objections are made of. Attach each moral test to the part of the case it addresses, so that a consequentialist comparison is not mistaken for an answer to a fairness objection. Then state the uncertainty, because a recommendation that hides its weakest inference cannot be corrected by the people who notice.",
      secondExample:
        "A transit agency must decide whether to spend a fixed sum on extending a route to a low density area or on making existing stations step free. The demand evidence for the extension is a forecast from a model, while the accessibility gap is a measured feature of the built environment. A consequentialist reading of ridership favours the extension; a duty to provide an accessible public service and a contractualist complaint from disabled residents favour access. A defensible answer states the trade, prioritizes the exclusion that is not a matter of degree, and sets a review tied to a specific measurement.",
      mistake:
        "The commonest failure is announcing a favoured theory and deriving the answer, which produces a conclusion no evidence could have changed. The second is hiding the empirical uncertainty under a confident recommendation, so the reader cannot see which premise is fragile. The third is stating an objection in a weak form that the recommendation easily survives, which is not a test but a decoration.",
      application:
        "The same structure serves real memos, board papers and consultation responses: alternatives, evidence quality, distribution of burdens, the distinct moral tests, the strongest objection, and the revision condition. Written in that order, the decision can be audited by someone who disagrees with it.",
      summary:
        "Justify a public decision by stating alternatives, evidence limits, who bears each burden, separate moral tests, the strongest objection and a revision condition.",
    },
    readings: [
      {
        title: "Disability and Justice",
        url: "https://plato.stanford.edu/entries/disability-justice/",
        note:
          "Examines what equal access requires of institutions and how accessibility bears on distributive questions, which is the normative core of the library case.",
      },
      {
        title: "Justice and Access to Health Care",
        url: "https://plato.stanford.edu/entries/justice-healthcareaccess/",
        note:
          "A worked parallel from another public service, useful for seeing how access claims are argued and rationed without treating the dispute as merely budgetary.",
      },
    ],
    visual: {
      title: "Writing a bounded public recommendation",
      description:
        "A sequence that produces an auditable recommendation: alternatives, evidence, burdens, tests and a revision condition.",
      steps: [
        "State the feasible alternatives including the status quo, with the cost and scope of each.",
        "Separate the evidence for each premise from the inferences drawn, and mark which premise is weakest.",
        "Name who bears each burden under each alternative, using groups rather than the public in general.",
        "Apply the consequentialist, duty based and reasonable rejection tests separately, and report where they conflict.",
        "State the strongest objection in its own terms, then the measurement or event that would revise the recommendation.",
      ],
    },
  },
};
