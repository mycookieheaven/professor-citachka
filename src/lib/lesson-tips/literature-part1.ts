import type {ProfessorTip} from '../lesson-extras';

/**
 * Professor Citachka notes for Literature, lessons 01 to 40.
 *
 * Keyed by lesson id alone, because the subject is the file. Every note is written
 * against that lesson's own rule, worked example, distractor or correction, so a
 * note can only be true of the lesson it sits beside.
 */
export const subject = 'literature';

export const tips: Record<string, ProfessorTip[]> = {
  '01': [
    {
      kind: 'key',
      text: "Author and narrator are two different offices. Charlotte Brontë builds the voice; Jane Eyre speaks it. A narrated memory is evidence about Jane as a teller before it is evidence about anything else.",
    },
    {
      kind: 'warning',
      text: "Brontë speaking without mediation is the distractor, and it is the trap in miniature. It turns a crafted fictional voice into a biographical confession and makes every sentence a statement of the author's beliefs.",
    },
    {
      kind: 'relevance',
      text: "The distinction travels. A memoir, a signed column, a company apology and a witness statement all construct a speaker, and asking who is speaking, and to whom, is the first question worth putting to any of them.",
    },
    {
      kind: 'fun',
      text: "Jane Eyre reached readers in 1847 under the name Currer Bell, so even the name on the title page was a construction rather than the author speaking plainly to her public.",
    },
  ],
  '02': [
    {
      kind: 'key',
      text: "Observation names a detail you can point to: the curtain between Jane and the household. Inference says what it may mean: a refuge. Criticism is the visible bridge between the two, plus a limit on how far it reaches.",
    },
    {
      kind: 'warning',
      text: "The overreach here is the claim that Jane can never want companionship. One physical object cannot establish a permanent fact about a person, so say what the curtain supports and stop at that point.",
    },
    {
      kind: 'relevance',
      text: "Separating observation from inference is what a good report does in law, medicine or journalism. The detail is not the conclusion, and arguments fail when the two are presented as though they were one thing.",
    },
  ],
  '03': [
    {
      kind: 'key',
      text: "Setting includes who may enter a room, not only what the room looks like. In Jane's childhood household the question is the rule of access, and that rule is where the description of an interior becomes a statement about power.",
    },
    {
      kind: 'warning',
      text: "Reading the room as decoration, or as nothing but the colour of its wallpaper, is the distractor this lesson targets. It leaves the exclusion unexamined and converts a social arrangement into interior style.",
    },
    {
      kind: 'relevance',
      text: "Access is still how institutions display their arrangements: who sits at the table, who waits outside, who is admitted at all. Treating space as a permission system works on a school or an office as readily as on a novel.",
    },
  ],
  '04': [
    {
      kind: 'key',
      text: "Character can be built from conduct rather than handed out in adjectives. Darcy's behaviour at the assembly establishes rudeness in that encounter, so the claim should be scaled to the evidence the encounter actually supplies.",
    },
    {
      kind: 'warning',
      text: "The trap is the phrase about an unchangeable character in every situation. A local observation does not license a permanent diagnosis, and the distractor earns its plausibility by sounding like a firm and finished judgement.",
    },
    {
      kind: 'relevance',
      text: "Judging from one encounter is ordinary, and ordinary is exactly why it needs watching. Interviews, first dates and trials all over-read a short sample, and naming the sample is what keeps a judgement revisable.",
    },
  ],
  '05': [
    {
      kind: 'key',
      text: "Irony is a gap between what a sentence says and what its context lets it mean. Austen's opening sounds like a universal law about rich men, and Mrs Bennet's hopes show a family interest dressed in the costume of that law.",
    },
    {
      kind: 'warning',
      text: "Anything faintly amusing is not thereby ironic. The test is whether a literal reading becomes inadequate in context, which is why the distractor fails: nobody claims wealthy men are scientifically shown to want wives.",
    },
    {
      kind: 'relevance',
      text: "Advertising, political speech and household politeness all run on this gap. Naming the context that makes a literal reading inadequate protects you from taking a claim at its word when the surrounding situation withdraws it.",
    },
  ],
  '06': [
    {
      kind: 'key',
      text: "Story chronology is when events happened; narrative order is when they are told. Nick narrates Gatsby's story afterwards, so his delays and confessions form a second layer to chart rather than a neutral transcript.",
    },
    {
      kind: 'warning',
      text: "The error to avoid is assuming a narrator met events in the order he reports them. A retrospective teller can withhold, reorder and reinterpret the past, and the plot stops explaining the book once you forget that.",
    },
    {
      kind: 'relevance',
      text: "Any account written later, an incident report filed next week or a case study assembled after the outcome is known, has this double structure. Two timelines stop the order of learning from being mistaken for the order of events.",
    },
  ],
  '07': [
    {
      kind: 'key',
      text: "An image is one sensory moment; a motif is that moment returning in related circumstances. A door in a single scene is scenery, while thresholds recurring at moments of exclusion become evidence for a pattern of restricted belonging.",
    },
    {
      kind: 'warning',
      text: "Assigning a single object a universal meaning is the commonest fault in motif work. Recurrence and its changing circumstances supply the evidence, and without them the claim rests on a symbol dictionary rather than on this text.",
    },
    {
      kind: 'relevance',
      text: "Tracking recurrence is how you read anything long: a season of television, a person's habits, a company's annual reports. Noting when a repeated element changes its surroundings separates a real pattern from a coincidence.",
    },
  ],
  '08': [
    {
      kind: 'key',
      text: "A metaphor is read by asking which features transfer. With the city is a furnace, heat, pressure or labour may carry across, and the reading should name which of them the surrounding language actually supports.",
    },
    {
      kind: 'warning',
      text: "Treating every property of a real furnace as transferable produces nonsense, since the line never claims that buildings burn fuel like an oven. Asking where the comparison breaks down is part of interpreting it.",
    },
    {
      kind: 'relevance',
      text: "Metaphors are how science and policy are explained to non-specialists, and the features they carry across decide what an audience will believe. Asking what a comparison leaves out is a practical skill, not an ornament.",
    },
  ],
  '09': [
    {
      kind: 'key',
      text: "A topic names an area, ambition. A theme states a defensible proposition about it: ambition without responsibility can damage dependents. Only the second can be argued for or tested against what Victor actually does.",
    },
    {
      kind: 'warning',
      text: "One word is not a thesis. If your sentence could serve as a heading in a table of contents, you have named a topic, and the Frankenstein version of that error leaves you with nothing to examine in the novel.",
    },
    {
      kind: 'relevance',
      text: "This difference shows up wherever a claim has to be defended. A subject heading is not an argument, and a report that only names its subject has not yet said anything that could be shown right or wrong.",
    },
  ],
  '10': [
    {
      kind: 'key',
      text: "An analytical paragraph joins a precise claim, a located detail and the reasoning between them. The curtain and the book are the detail; the sentence explaining why a physical boundary permits attention she controls is the reasoning.",
    },
    {
      kind: 'warning',
      text: "Adding events will not repair a paragraph that retells instead of argues. More summary cannot replace the reasoning between evidence and interpretation, and a longer plot account only postpones the missing step.",
    },
    {
      kind: 'relevance',
      text: "Lab reports, policy briefs and case notes use the same paragraph shape. A recommendation without a stated warrant gets rejected, however accurate the facts supporting it happen to be.",
    },
  ],
  '11': [
    {
      kind: 'key',
      text: "A frame places one account inside another, and each layer has its own speaker, audience and means of transmission. Walton writing to his sister carries Victor's story, and Victor carries the creature's, so every sentence arrives at a known depth.",
    },
    {
      kind: 'warning',
      text: "Mediation is not the same as dishonesty. The distractor offers an entirely unfiltered recording, which framed narrative never supplies; the useful question is what a reporting layer selects, not whether it lies.",
    },
    {
      kind: 'relevance',
      text: "News reaches you through wire copy, an editor and a platform, and that chain of custody explains what has been trimmed. Naming the reporting layer, rather than stopping at the final text, is the habit to keep.",
    },
  ],
  '12': [
    {
      kind: 'key',
      text: "Reliability asks what a narrator can know, remember and interpret, not whether the narrator is good. Nick repeats party rumours about Gatsby, which establishes that those claims circulated, not that each allegation is true.",
    },
    {
      kind: 'warning',
      text: "Biased does not mean false in every sentence, and repeating a rumour does not turn it into fact. Use reported confidence as evidence of an atmosphere and look for independent support before treating a claim as biography.",
    },
    {
      kind: 'relevance',
      text: "Most of what anyone knows about a public figure arrives as hearsay with a confident tone attached. Sorting circulating claims from verified ones is the operation this lesson performs on Nick's party gossip.",
    },
  ],
  '13': [
    {
      kind: 'key',
      text: "Free indirect discourse carries a character's idiom inside third-person narration without a reporting clause. In the invented example, the exclamation about an intolerable man may belong to the woman who shut the letter rather than to a neutral narrator.",
    },
    {
      kind: 'warning',
      text: "The distractor misreads technique as biography, asking whether the author personally dislikes every man. A device inside narration does not establish an author's private view, and attribution in this technique is often left open on purpose.",
    },
    {
      kind: 'relevance',
      text: "Reportage and fiction both blend voices this way so that information sounds like a mind. Spotting whose evaluative words sit in a sentence tells you whether you are reading a description or an opinion wearing one.",
    },
  ],
  '14': [
    {
      kind: 'key',
      text: "A symbol gathers associations as it recurs, and a strong reading revises its claim when the image changes. Gatsby reaching toward the distant green light supports elusive desire through distance and gesture before any colour code is needed.",
    },
    {
      kind: 'warning',
      text: "Begin with action and spatial detail, not with a dictionary. A universal rule that green always means money is the distractor here, and importing it early makes the later scenes of the novel hard to notice properly.",
    },
    {
      kind: 'relevance',
      text: "Brands and campaigns assemble meaning the same way, by repetition in shifting contexts. Reading a logo or a slogan as a fixed code misses how its sense is built across uses, exactly as the green light resists a single key.",
    },
  ],
  '15': [
    {
      kind: 'key',
      text: "Revisions change wording, emphasis and implied causality, so an argument resting on a disputed phrase has to name its edition. The 1818 and 1831 Frankenstein texts are not word for word identical, and a claim about fate must say which passage it read.",
    },
    {
      kind: 'warning',
      text: "An audiobook timestamp is not a citation, because timings shift with the performer. Pair the edition with a passage location, since those two identifiers survive reprints, different narrators and different page layouts.",
    },
    {
      kind: 'relevance',
      text: "Contract drafts, software versions and amended statutes raise the same issue. A quotation without a version cannot be checked, and many disagreements about what a text says are disagreements about which text is being read.",
    },
  ],
  '16': [
    {
      kind: 'key',
      text: "Historical context explains the pressures on a decision without excusing its harm or dictating one reading. Inheritance restrictions help explain the Bennet family's anxiety, and the explanation leaves their choices still open to judgement.",
    },
    {
      kind: 'warning',
      text: "Proving that all choices were unavoidable is context abused. Constraints shape what was available without erasing agency, and a reading that converts explanation into inevitability has quietly stopped analysing the novel.",
    },
    {
      kind: 'relevance',
      text: "Economic and legal conditions still set the terms of apparently private choices about housing, care and work. Using context to explain a pattern while refusing to excuse it is the ordinary standard in social history.",
    },
  ],
  '17': [
    {
      kind: 'key',
      text: "A counterreading is a plausible rival account of the same evidence, and it must be stated in its strongest form. The parties can suggest enjoyment as well as longing, so contrast the public spectacle with the solitary reaching rather than denying what guests feel.",
    },
    {
      kind: 'warning',
      text: "Ignoring an alternative because it threatens the thesis is the distractor, and it usually means the thesis is doing too little work. Test the rival against the same details and qualify the claim; precision is what survives the comparison.",
    },
    {
      kind: 'relevance',
      text: "A good decision memo has this structure. Naming the strongest objection and answering it is what separates an argument from an advertisement for a conclusion you had already reached before reading.",
    },
  ],
  '18': [
    {
      kind: 'key',
      text: "Comparison needs a shared question and real differences. Adult Jane and Nick both look back, so the analytical question is how retrospective selection shapes moral judgement, while position, knowledge and social vulnerability keep the cases apart.",
    },
    {
      kind: 'warning',
      text: "Noting that both books contain narrators is the distractor, and it is not yet an argument. A broad similarity opens the inquiry; the comparative claim begins when you say what the resemblance explains and where it stops.",
    },
    {
      kind: 'relevance',
      text: "Benchmarks, reviews and case comparisons fail in this way, by listing resemblances without a question. The shared question is what makes a comparison informative rather than a catalogue of things noticed.",
    },
  ],
  '19': [
    {
      kind: 'key',
      text: "A critical lens foregrounds relations: class, gender, form, colonial power. It generates questions, and every question it generates must still be answered from sentences, as a class reading of Austen must answer from property and marriage.",
    },
    {
      kind: 'warning',
      text: "A framework that fixes its answer before reading is the distractor, and it produces the same essay about every text. Test the lens against passages and let a passage that resists the framework change what you claim.",
    },
    {
      kind: 'relevance',
      text: "Analytical frames are used in policy and management too, where a cost lens and an equity lens each hide what the other would see. Running two lenses on one case is a check on the first, not a betrayal of it.",
    },
  ],
  '20': [
    {
      kind: 'key',
      text: "Revision fits a claim to its evidence. Nick always lies becomes a located claim that his handling of party rumour requires distinguishing reporting from verification, and the narrower sentence can be tested against chapters.",
    },
    {
      kind: 'warning',
      text: "Qualification is not weakness. The distractor is the absolute claim about every sentence Nick speaks, and its problem is that no evidence could fully support it or cleanly defeat it, which makes it unfalsifiable rather than bold.",
    },
    {
      kind: 'relevance',
      text: "What separates a claim a reviewer can check from one that merely sounds confident is scope. Narrowing it, answering a counterexample and admitting what stays unresolved is what makes a report usable by someone else.",
    },
  ],
  '21': [
    {
      kind: 'key',
      text: "A speech act can fail to mean what its speaker intends. Darcy's declared affection and his stated objections to her family arrive in the same breath, so intention and insult are not rival explanations; both belong to the proposal.",
    },
    {
      kind: 'key',
      text: "The proposal opens with In vain have I struggled: the first subject of the sentence is Darcy's own difficulty, not Elizabeth's wishes. Word order announces whose effort counts before any question is put to her.",
    },
    {
      kind: 'warning',
      text: "The temptation is to argue that Elizabeth is wrong about Wickham, therefore the whole speech is justified. That transfers a correction across unrelated claims; split the paragraph into separate propositions and let each find its own evidence.",
    },
    {
      kind: 'relevance',
      text: "Apologies and negotiations fail this way all the time: a sincere offer delivered with condescension is heard as insult, and the giver's sincerity is no veto over how the offer landed.",
    },
  ],
  '22': [
    {
      kind: 'key',
      text: "Admissions, explanations and checkable allegations are three different kinds of claim. Darcy concedes discouraging Bingley and concealing Jane's presence, and that candour establishes what he did, not that his defence succeeds.",
    },
    {
      kind: 'warning',
      text: "The credibility halo is the trap: because a speaker admits an embarrassing fact, everything else he says must be honest. The inverse is equally lazy. Mark each sentence as admission, interpretation or checkable claim before weighing the letter.",
    },
    {
      kind: 'relevance',
      text: "Testimony at a hearing or in a workplace investigation follows the same rule. One concession raises credibility without proving the rest, and a named witness such as Colonel Fitzwilliam is a route to checking rather than a completed check.",
    },
    {
      kind: 'key',
      text: "Order is argument. The letter separates the Bingley material from the Wickham history, and that division assigns unequal moral weight before the defence begins, so read the sequence as a position rather than a neutral table of contents.",
    },
  ],
  '23': [
    {
      kind: 'key',
      text: "Recognition in this chapter is a process, not a moment. Elizabeth rereads the same document, reclassifies old observations and revises what she trusts, so the line about never knowing herself marks a stage rather than the end of the work.",
    },
    {
      kind: 'warning',
      text: "The intensity of shame does not validate a conclusion. Emotion can accompany a justified revision without proving it, so ask which comparison, the letter against remembered conduct, actually changed the evidence available to her.",
    },
    {
      kind: 'key',
      text: "Charlotte's earlier remark about Jane's reserve becomes relevant only now. An old observation acquires new significance with no new event, which is why a timeline of the story cannot explain how Elizabeth's judgement changes.",
    },
    {
      kind: 'relevance',
      text: "Belief revision works this way outside novels: a document, a rereading, a remembered remark that suddenly fits. Noticing which old detail has changed meaning is more useful than waiting for one dramatic conversion.",
    },
  ],
  '24': [
    {
      kind: 'key',
      text: "A beautiful estate can organize an impression of taste and stewardship without certifying the owner's character. The approach to Pemberley prepares a revision in Elizabeth's judgement, and preparation is not yet evidence about Darcy.",
    },
    {
      kind: 'warning',
      text: "Mrs Reynolds is neither an objective database nor a paid liar. Long service is what lets her report conduct, and her position is exactly the limitation to record beside her testimony rather than a reason to discard it.",
    },
    {
      kind: 'relevance',
      text: "Property and presentation persuade in ordinary life: an immaculate office or a well kept garden says something about care and nothing conclusive about ethics. Naming the association stops an impression from passing as proof.",
    },
    {
      kind: 'key',
      text: "Elizabeth's imagining herself mistress of Pemberley is interrupted by the recollection of relations she would have had to exclude. The fantasy does not run unbroken, and that interruption is what a purely mercenary reading has to explain away.",
    },
  ],
  '25': [
    {
      kind: 'key',
      text: "A private belief and a public correction are different operations. Miss Temple listens, writes to Mr Lloyd and promises public clearance, so repair must reach the audience before whom Jane was accused, not only the person who chose to believe her.",
    },
    {
      kind: 'warning',
      text: "The scene does not establish that calm speakers are truthful and distressed ones unreliable. Jane's comment concerns how her account sounded and was received, and turning that into a general law reproduces the bias under inspection.",
    },
    {
      kind: 'relevance',
      text: "Schools, workplaces and courts still separate a sympathetic listener from an actual finding. The three stages of this chapter, private reassurance, inquiry and public vindication, describe what a fair process has to include.",
    },
    {
      kind: 'key',
      text: "The tea scene makes care material. An inadequate ration is supplemented with cake from Miss Temple's own store, so a generous individual works around a rule without altering it, and one comfortable evening proves nothing about Lowood as a system.",
    },
  ],
  '26': [
    {
      kind: 'key',
      text: "The creature's education runs from observation to inference to conduct. Tears beside visible plenty are a puzzle, hunger understood is an inference, and leaving the food alone then gathering wood are decisions, which is the sequence to trace.",
    },
    {
      kind: 'warning',
      text: "Resist making him naturally evil for taking food or naturally perfect for supplying wood. Both verdicts erase the represented sequence of ignorance, discovery and choice, and both convert one moment into a settled character judgement.",
    },
    {
      kind: 'relevance',
      text: "Understanding another person's deprivation depends on your own baseline of ordinary life. He misreads the cottage as luxurious because want had set his comparison point, and that error is worth recognizing in yourself as well.",
    },
    {
      kind: 'fun',
      text: "His earliest words are household objects: fire, milk, bread and wood. The material life he is shut out from is also what teaches him to speak, an efficient irony in a chapter about entry, need and exclusion.",
    },
  ],
  '27': [
    {
      kind: 'key',
      text: "The creature reads Paradise Lost as true history and compares himself first with Adam. The comparison turns analytical when he names both a likeness, solitary origin, and a difference, since Adam receives care and instruction while he is abandoned.",
    },
    {
      kind: 'warning',
      text: "Quoting the Satan reference without its context turns analysis into a symbol dictionary, and the same fault appears in the claim that Shelley proves education makes people evil. If your paragraph could stand without chapter 15, it is too generic.",
    },
    {
      kind: 'relevance',
      text: "People still interpret their lives through borrowed stories: a diagnosis, a genre of memoir, a template of success. Asking which relations a comparison carries and where it breaks down keeps a model useful instead of distorting.",
    },
    {
      kind: 'fun',
      text: "Shelley has him read three named books, Paradise Lost, Plutarch's Lives and the Sorrows of Werter. Their effects differ, one cosmic, one civic, one inward, so the chapter refuses the idea that reading teaches a single settled lesson.",
    },
  ],
  '28': [
    {
      kind: 'key',
      text: "I am malicious because I am miserable is a causal explanation, not a justification. It connects conduct to suffering and settles neither whether misery always produces malice nor whether harm is thereby permissible.",
    },
    {
      kind: 'warning',
      text: "Keep duty, proposed action, predicted outcome and means of agreement on separate lines. Turning the companion into a cure or a reward repeats the negotiators' assumption instead of analysing it, and it hides that threats produced the bargain.",
    },
    {
      kind: 'relevance',
      text: "Bargains made under threat resemble agreement and are not consent. Recognizing that difference is the same task in contract negotiation, plea bargaining and any settlement reached with someone who has no alternative.",
    },
    {
      kind: 'key',
      text: "The imagined companion never speaks in chapter 17. She is described entirely through the desires of two men, which is the strongest reason to ask who is absent from the negotiation that decides her future.",
    },
  ],
  '29': [
    {
      kind: 'key',
      text: "Walton's return is a change of action, not a narrated conversion. He consents to sail south if the ship is freed and describes his disappointed hopes through blame, so the ending shows a limit placed on ambition without a change of heart.",
    },
    {
      kind: 'warning',
      text: "Two opposite errors: claiming Victor's story cures Walton, which ignores his resentful language and Victor's exhortation to the crew, and claiming nothing is resolved, which ignores the literal return. Some actions settle while motives do not.",
    },
    {
      kind: 'key',
      text: "Announcing that he will end his life and moving away into darkness is not the same as a witnessed death. The letter reports movement, so symbolic finality and observed event require separate handling in any argument about closure.",
    },
    {
      kind: 'relevance',
      text: "An organisation can reverse course after an objection without its leaders conceding the point. Reading action against stated attitude is how you judge whether a reversal is real or a retreat that will be quietly undone.",
    },
  ],
  '30': [
    {
      kind: 'key',
      text: "The capstone asks one question of three texts: how does a hearer decide whose account deserves belief? A thesis that calm speech wins belief breaks on the three cases, and that break is the revision the comparison is meant to force.",
    },
    {
      kind: 'warning',
      text: "Avoid false symmetry. Elizabeth receiving a gentleman's defence, a schoolgirl answering an accusation and an isolated being asking admission hold unequal freedom to refuse the encounter, so a sentence true of all three conceals the difference.",
    },
    {
      kind: 'relevance',
      text: "Assessing testimony is a live task in human resources, medicine and journalism. The comparative hinge, an explicit relationship such as contrast or qualification, is what turns three examples into one transferable finding.",
    },
    {
      kind: 'key',
      text: "Organize by the shared question rather than by book. One paragraph on opportunities to speak, one on what counts as verification and one on whether belief produces repair will argue; three miniature book reports will not.",
    },
  ],
  '31': [
    {
      kind: 'key',
      text: "Two speakers share the pronoun. The sentence sourcing his name from a tombstone and his sister belongs to the adult narrator, while the plea not to have his throat cut belongs to the boy, and the gap is the chapter's method.",
    },
    {
      kind: 'warning',
      text: "Do not read I as Dickens, and do not force the narrator into truthful or lying. This chapter is accurate in facts and adult in judgement with a child's perceptions inside both, which is the middle case worth describing.",
    },
    {
      kind: 'relevance',
      text: "The two questions, who could know this and when, apply to a memoir, a witness statement or an email written the next morning. The gap between the person who lived a thing and the person now explaining it is always audible.",
    },
    {
      kind: 'fun',
      text: "Dickens opens with a boy taking his own name from a gravestone. Identity arrives as a document before the child has any feeling about it, which is precisely why the sentence cannot be the frightened boy's thought.",
    },
  ],
  '32': [
    {
      kind: 'key',
      text: "In third person the question is what the narration is permitted to know. A plain dress is reportable by any observer, a theoretic mind is an inward claim, and a Saint Theresa born here and there is a generalisation no character could verify.",
    },
    {
      kind: 'warning',
      text: "Third person is not neutral report, and an omniscient narrator is not automatically right. Prefix a sentence with I think; if it becomes obviously contestable, it was never the innocent fact it appeared to be.",
    },
    {
      kind: 'relevance',
      text: "Reports, appraisals and news copy mix the same three classes: what was seen, what a source felt and what the writer generalises. Separating them tells a reader which parts could in principle be checked.",
    },
    {
      kind: 'fun',
      text: "The dress sentence leans on relief, a term from painting and sculpture, then compares her sleeves to drapery in Italian paintings. The vocabulary alone reveals a speaker whose range of reference no neighbour in the town shares.",
    },
  ],
  '33': [
    {
      kind: 'key',
      text: "Borrowed idiom, borrowed deixis, third-person past-tense grammar: that is free indirect discourse. In the real evils sentence, at present and with her anchor the judgement inside Emma's moment rather than the narrator's survey.",
    },
    {
      kind: 'warning',
      text: "Past tense and third person cannot identify this technique, since plain narration uses them too. Look for wording that could only come from inside a mind, and accept that agreement between narrator and character stays deliberately open.",
    },
    {
      kind: 'relevance',
      text: "Irony in a profile or a review often works this way, the writer's sentence carrying a subject's self-assessment. Noticing whose words sit in the sentence tells you whether you are being given a fact or shown a viewpoint.",
    },
    {
      kind: 'key',
      text: "The chapter offers a usable test: rewrite the sentence as direct speech. If having rather too much my own way sounds like the character, you have a candidate; if it sounds like nobody at all, you have an overreading.",
    },
  ],
  '34': [
    {
      kind: 'key',
      text: "The frame carries opinions. Lockwood calls the country a misanthropist's Heaven and decides that he and Heathcliff are a suitable pair, an interpretation that reveals the interpreter rather than reporting a mutual understanding.",
    },
    {
      kind: 'warning',
      text: "Frames are interested more often than false, so is he lying is the wrong question. Ask what this teller knows, wants and values, and mark the levels: Lockwood's report, Nelly's narration and anything she reports at second hand.",
    },
    {
      kind: 'relevance',
      text: "Every account of an event reaches you through someone with a position. The chain of custody, who speaks at which level and with what stake, is what a careful investigation reconstructs and a careless summary erases.",
    },
    {
      kind: 'fun',
      text: "The chapter's first hard fact is a date, 1801, and the forecast about being troubled with his landlord inherits the diarist's mood. A frame supplies atmosphere as well as information, and everything after it keeps that temperature.",
    },
  ],
  '35': [
    {
      kind: 'key',
      text: "Irony here works by presupposition. The sentence assumes heroines form a recognisable type and that infancy might reveal one, and the chapter then denies each assumption, so the joke is aimed at a convention as much as at a girl.",
    },
    {
      kind: 'warning',
      text: "Saying the opposite is only one form of irony, and an ironic narrator need not be unreliable. This narrator is consistent and authoritative, and a voice unable to hold a norm steadily could not produce irony at all.",
    },
    {
      kind: 'relevance',
      text: "Satire and corporate statements share the structure, a literal sentence whose point depends on conventions the writer is quietly mocking. Testing the literal reading for coherence is the practical check on either.",
    },
    {
      kind: 'key',
      text: "The lesson offers a loss test. Write the literal reading out in full and ask what the chapter would lose if you adopted it; if the only loss is that the tone feels mocking, you have a preference rather than an interpretation.",
    },
  ],
  '36': [
    {
      kind: 'key',
      text: "Drama characterises by conduct under cost. Goneril bids in quantities of love and risks nothing, Cordelia answers with a bond, and Kent is banished for plain speaking, so each figure is measured by what the decision costs.",
    },
    {
      kind: 'warning',
      text: "Length of speech measures rhetoric, not depth; Goneril's longest speech is the emptiest. Treat a single act as a provisional claim and ask whether the trait recurs, as Kent's disguised return and Goneril's later conduct do.",
    },
    {
      kind: 'relevance',
      text: "The love test is a familiar institutional failure: a request for declared loyalty that rewards performance. Asking what a bid costs its bidder is useful whenever someone is asked to say how much they value something.",
    },
    {
      kind: 'key',
      text: "Cordelia's answer is the single word Nothing, and the scene is built on her refusal to supply the required currency. That refusal is why the exchange can characterise by price rather than by descriptive adjective.",
    },
  ],
  '37': [
    {
      kind: 'key',
      text: "Nothing in the poem states the speaker's age. Seasons, twilight and ashes supply the images, and the repeated frame, that time of year thou mayst in me behold, is what can be counted on the page.",
    },
    {
      kind: 'warning',
      text: "Close reading is not the hunting of hidden meanings. State the reading, name the feature, and say what would change if the feature were absent; if nothing would, the feature is decoration and should be dropped.",
    },
    {
      kind: 'relevance',
      text: "Paraphrase is a first step and never the destination. Rewording the falling leaves as I am near the end of life discards the order and the suspension that do the work, and the same loss occurs when a summary stands in for a quotation.",
    },
    {
      kind: 'fun',
      text: "Bare ruined choirs holds two senses at once, since a choir is a body of singers and also the stalls they sang in. Branches become architecture and absent music together, and where late the sweet birds sang completes the ambiguity.",
    },
  ],
  '38': [
    {
      kind: 'key',
      text: "Metre counts beats, not letters. The Ancient Mariner stanza runs four stresses in the odd lines and three in the even ones, with rhyme only on the shorter lines, so shrink and drink close each half stanza on a jolt.",
    },
    {
      kind: 'warning',
      text: "Counting syllables and calling it scansion is the recurring fault, since a line can carry ten syllables and four beats. Iambic pentameter also permits substitutions, so a good description says where they fall instead of asserting uniformity.",
    },
    {
      kind: 'relevance',
      text: "The same poem can differ across printings: this edition reads Ne any drop where later ones read Nor any drop. Edition and apparatus belong to formal description, not to a footnote attached afterwards.",
    },
  ],
  '39': [
    {
      kind: 'key',
      text: "This paragraph argues before it describes. Coketown is a triumph of fact, and the sameness of streets and inhabitants is presented as a product of shared hours, pavements and work rather than a defect in the people who live there.",
    },
    {
      kind: 'warning',
      text: "Smoke as evil and dye as sin is the over-reading to avoid. State the literal function first, industrial exhaust that also figures entrapment, and note that the chapter concedes comforts of life abroad, which decorative prose would never anticipate.",
    },
    {
      kind: 'relevance',
      text: "Descriptions of a workplace, a platform or a supply chain make the same kind of claim about how a system produces a condition. Asking what a description selects and omits turns a vivid passage into an argument you can evaluate.",
    },
    {
      kind: 'key',
      text: "The pistons work like the head of an elephant in a state of melancholy madness, and the smoke trails as serpents that never get uncoiled. The figures give machinery the attributes of living beings and of a knot that will not come undone.",
    },
  ],
  '40': [
    {
      kind: 'key',
      text: "The narration offers symbols as proposals rather than keys. The rose may serve, let us hope, to symbolise some sweet moral blossom, and the modals with the indefinite some leave the reader watching what the object does instead of decoding it.",
    },
    {
      kind: 'warning',
      text: "A reading no passage could refute is an over-reading. Chapters I and II never connect the rose to Hester and she never sees it, so the escape claim has no supporting link and no condition under which it would fail.",
    },
    {
      kind: 'relevance',
      text: "Unfalsifiable interpretation is common outside literature, in cultural commentary and brand analysis. Completing the sentence, if the evidence were this I would abandon my claim, is a cheap and effective test on any reading.",
    },
    {
      kind: 'key',
      text: "The letter is described through its effect on spectators, since it had the effect of a spell, taking her out of the ordinary relations with humanity. Its isolating power is produced by a crowd's reading as much as by the embroidery.",
    },
  ],
};
