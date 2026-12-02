import type {LessonExpansion} from '../lesson-expansion';

/**
 * Lessons 01 to 20, the original literature level. Each expansion is built on the claim
 * the short lesson already made, so the lesson keeps its own argument and gains the teaching
 * around it. Readings point at free full texts and at university writing resources, and each
 * note says what to look for there. Where a lesson names a novel, the discussion stays with
 * described action and scene rather than invented quotation.
 */
export const subject = 'literature';

export const expansions: Record<string, LessonExpansion> = {
  '01': {
    explanation: "The author makes the work; the narrator is the voice constructed to tell it. Bronte wrote Jane Eyre, and Jane Eyre speaks inside it. Those are two different agents, and the difference is the first tool a reader needs. A first-person voice carries a perspective, not automatic access to every mind in the story. When Jane says I, the pronoun points at a fictional person whose knowledge is bounded by her position, her age at the time of the events and the moment at which she tells them. The narrator can be mistaken, partial or self-justifying without the author being any of those things. Bronte's control shows in what she lets the voice notice, in what order the voice reveals it, and in the moments when the voice addresses a reader directly. Recognizing that construction does not make the narrator false. It makes the narrator evidence, and it makes the author's arrangement of that evidence the thing a reading can argue about. Keeping the two roles apart protects you from two opposite errors, treating a character's opinion as the book's verdict, and treating the book as a diary whose sentences are simply the writer's private beliefs.",
    example: "In the first chapter of Jane Eyre, the child Jane is shut out of a family gathering and retreats behind a curtain with a book. The scene reaches us through Jane's own words, and the words carry judgment: the household is unfair, the cousin is cruel, the retreat is necessary. Because the older narrator is reconstructing a childhood memory, the passage gives you layered evidence. It reports what a frightened child did with a curtain and a book. It also shows how an adult narrator organizes that memory, what she chooses to explain and what she leaves in a child's vocabulary. A reader can therefore claim that Jane's telling emphasizes her isolation, and can test that claim against later scenes. A reader cannot claim that Bronte personally resented her own cousins on the strength of this passage. The sentence about the household is Jane's sentence. Bronte's authorship is visible in a different place, in the decision to begin with this exclusion and to let a child's grievance open a long retrospective account.",
    depth: {
      definitions: "The author is the person who composed and published the work. The narrator is the constructed voice that tells it, whether a character inside the story or a voice outside the action. First-person narration uses I and is limited to one perspective. Third-person narration refers to characters as he, she or they. Point of view names the position from which information reaches the reader, and access names what that position can plausibly know.",
      mechanism: "A narrator's authority is built out of limits, not out of completeness. The voice can report only what its position could perceive, remember or infer, so every sentence carries an implicit boundary. Authors exploit that boundary by withholding, sequencing and emphasizing. A retrospective narrator can tell a childhood scene with adult vocabulary, which lets one sentence sound like a child's grievance and an adult's summary at the same time. The effect is not a mistake in the voice but a design in the writing. This is why the same event told by a different character would produce a different set of facts, not merely a different tone.",
      secondExample: "Imagine a novel that opens with a servant watching a family arrive at a house. The servant can report the carriages, the order of entrance, who spoke first and who was left standing in the hall. The servant cannot report what the family discussed in the carriage. If the narration suddenly explains a passenger's private fear, the reader has moved from limited to omniscient narration, and the shift is a fact about the telling rather than about the servant's insight. Gatsby's Nick is a comparable case: he is present at parties and can describe what he sees, and he must reconstruct the rest from what others tell him, which is exactly where hearsay enters the account.",
      mistake: "The common error is to read a first-person narrator's judgments as the book's conclusions, so that Jane's dislike of a household becomes Bronte's verdict on it. The opposite error is equally common: treating every limited narrator as unreliable, and therefore dismissing testimony that is perfectly good evidence about the speaker's experience. A narrator who is biased about motives can still be accurate about weather, furniture and who entered the room.",
      application: "Take one page of a first-person passage. Mark every sentence that reports something the narrator could have seen and every sentence that claims to know another person's inner state. For each claim of inner knowledge, write where the narrator could have learned it. Then write one sentence that attributes a view to the narrator and one that attributes an arrangement to the author, using the words narrator and author explicitly.",
      summary: "The author composes the work and the narrator is the voice built to tell it, so a first-person claim is evidence about a telling, not a transcription of the writer's beliefs.",
    },
    readings: [
      {
        title: "Standard Ebooks, Charlotte Bronte, Jane Eyre",
        url: "https://standardebooks.org/ebooks/charlotte-bronte/jane-eyre",
        note: "Open the full text from this catalogue page and read chapter 1, where a child narrator describes being excluded and retreating behind a curtain with a book. Use the chapter to practise separating what Jane reports from what Jane concludes.",
      },
      {
        title: "OpenStax, Writing Guide with Handbook, 16.1 An Author's Choices: What Text Says and How It Says It",
        url: "https://openstax.org/books/writing-guide/pages/16-1-an-authors-choices-what-text-says-and-how-it-says-it",
        note: "Read the section for the distinction between the content of a text and the choices of language, structure and voice that deliver it. That distinction is the general form of the author and narrator split this lesson applies to one novel.",
      },
    ],
    visual: {
      title: "Sort sentences into what the narrator knows and what the author arranges",
      description: "A short procedure that keeps the two roles separate on any first-person page. Read the steps in order; nothing depends on colour or on a diagram.",
      steps: [
        "Pick one paragraph of first-person narration",
        "Underline every claim about another character's inner state",
        "For each such claim, write how the narrator could have learned it",
        "Mark places where the voice addresses a reader or summarizes a memory from a later vantage point",
        "Label those marks as authorial arrangement rather than narrator knowledge",
        "Write one sentence using the word narrator and one using the word author",
      ],
    },
  },
  '02': {
    explanation: "Observation identifies a textual detail. Inference explains what that detail might mean. The two are different acts, and criticism is judged by the bridge it builds between them. An observation should be locatable: a word, an image, a gesture, a structural fact such as which chapter a scene falls in. An inference is a proposal about significance, and it can be more or less supported. Strong criticism states the detail precisely, states the interpretation, and then explains the reasoning that connects them, including the alternative readings the detail would also allow. That last clause matters. A curtain separating a child from a household can support a claim about shelter, about surveillance, about a physical boundary that a character controls, or about the novel's interest in private reading. The detail does not select among those claims by itself. What selects among them is the surrounding language and the pattern across scenes. A reading that admits alternatives is not weaker than one that does not; it is more honest about the size of the evidence. When a claim outruns its detail, the fix is usually narrower scope rather than more adjectives.",
    example: "Consider the curtain in the first chapter of Jane Eyre. The observation is plain and checkable: a physical barrier stands between the child and the rest of the household, and she is on the far side of it with a book. An inference such as the curtain may offer a refuge proposes that the barrier is protective as well as excluding, and the claim is testable, because later scenes show whether enclosed spaces continue to be where Jane reads, thinks and recovers. A different sentence, Jane can never want companionship, uses the same curtain to establish a permanent fact about her whole character. The detail cannot carry that weight. Nothing in a piece of fabric rules out a wish for company; the scene may even imply the opposite by showing the child reading about distant places. The first claim can be revised by further evidence, and the second cannot, which is the practical difference between a supported inference and an overreach.",
    depth: {
      definitions: "An observation is a statement about what is present in a text, stated precisely enough that another reader can find it. An inference is a statement about what that presence means or does. Evidence is the detail offered in support of a claim. Scope is how much a claim covers, from one scene to an entire work. A bridge is the explicit reasoning that connects a detail to an interpretation.",
      mechanism: "Interpretation is not deduction from a single clue but an argument about pattern and context. A detail gains meaning from what surrounds it, from the words used to describe it, and from where it sits in a sequence. Because several meanings can fit one detail, support comes from the fit between a proposed reading and the rest of the text. The test is comparative: does the reading explain more of the passage than a rival reading, without contradicting details it cannot account for? That is why criticism develops by widening the evidence base rather than by repeating the original object with more confidence.",
      secondExample: "Take a sentence reporting that a character closes a door. The observation is the closed door. One reading says the closure marks a refusal of the household, another says it marks a claim to privacy, and a third says the door is simply stage furniture in a scene about a conversation. To choose, you look at what happens next, whether the same character closes doors elsewhere, and whether the narration lingers on the gesture. If the novel returns to the door twice in scenes about being watched, the privacy reading gains support. If the next sentence is a discussion of dinner, the stage furniture reading may be adequate, and the ambitious claim should wait for better evidence.",
      mistake: "The standard error is to move from a detail straight to a thesis, skipping the reasoning, so that the reader is asked to accept a conclusion because the object is memorable. A second error is to treat an inference as if it were an observation, writing as though the meaning were visible on the page in the same way the word curtain is. A third is to assume that a supported inference proves that no other reading is possible.",
      application: "Choose one short passage and write two sentences: a pure observation with no interpretive words, then a single inference. Next write one sentence that explains why the detail supports that inference and one that names an alternative the detail also permits. If you cannot write the third sentence, the inference is currently a guess, and you should collect another scene before developing it.",
      summary: "Observation names a detail and inference proposes its meaning, so criticism earns its conclusions by stating the reasoning that links one to the other and by naming what else the detail allows.",
    },
    readings: [
      {
        title: "Purdue OWL, Writing in Literature: Writing About Literature",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_about_literature/index.html",
        note: "Read this index for the distinction between summarizing a text and making an argument about it. It frames the move this lesson practises, from a located detail to a defensible claim.",
      },
      {
        title: "University of North Carolina Writing Center, Evidence",
        url: "https://writingcenter.unc.edu/tips-and-tools/evidence/",
        note: "Read the page for its central point that evidence does not speak for itself and must be interpreted by the writer. Use its advice to check whether your paragraph explains its detail or merely displays it.",
      },
    ],
    visual: {
      title: "Build the bridge between a detail and a claim",
      description: "A four-column procedure for testing one inference against a located detail. Work through it on paper; it needs no software.",
      steps: [
        "Write the detail as a locatable observation with no interpretive words",
        "Write the inference as one sentence about meaning",
        "Write the reasoning that connects them, naming what in the wording supports it",
        "List one alternative reading the same detail would allow",
        "Add a second detail from elsewhere in the text and check whether it strengthens or weakens the inference",
      ],
    },
  },
  '03': {
    explanation: "Setting includes material conditions as well as location. Rooms, property and access can reveal who has power to act or belong. A description of a house is therefore also a description of a social arrangement, and the useful question is not what a room looks like but who may enter it, who is expected to leave it, and who decides. In Jane Eyre's childhood household, the geography is explicit: there are rooms Jane may use and rooms she is excluded from, chairs that are hers and chairs that are not. The exclusion is not decoration. It shapes what she can do in a scene, whom she can speak to, and what she is allowed to read. Reading setting as constraint means tracking permissions. It means noticing when a character is placed in a doorway, a corridor or a window seat rather than in the middle of a room, and asking what that placement permits or forbids. This habit also protects against two weak readings, the scenic one that treats description as backdrop, and the allegorical one that turns every object into a message. Setting becomes analytically interesting when you can show that a spatial fact changes what a character can do.",
    example: "In the opening chapters of Jane Eyre, the household is organized around who belongs where. Jane is sent from a shared sitting room, told to stand apart, and left to find a place behind a curtain with a book. The description supplies more than atmosphere. It tells you which rooms are open to her, which people control that access, and what she does with the small space she can claim. A reading of the scene as exclusion can then point to specific material facts: the curtain as a barrier she chooses, the book as an occupation she controls, the interruption as evidence that her privacy is revocable. A reading of the same scene that treats the room as merely decorative has nothing to say about the interruption, because it has not asked who holds the right to cross the threshold. Access, not upholstery, is what connects this passage to the novel's interest in belonging.",
    depth: {
      definitions: "Setting is the time and place in which action occurs, including the physical conditions that limit it. Material conditions are the concrete facts of property, money and access that a scene assumes. Constraint is anything that restricts what a character can do or say. A threshold is a doorway, corridor or other boundary that a character must cross, and it is often where social permission becomes visible.",
      mechanism: "Space organizes permission, and permission organizes plot. A character who can enter any room can act on any conversation, while a character confined to one room can act only through what reaches it. Descriptions of buildings therefore do double work: they establish the physical scene and they record a distribution of power that exists before any character speaks. Because the distribution is stable within a scene, a change in it is legible as an event. A servant entering an uninvited room, an heir losing a house, or a child being sent to a corridor all register as changes in the arrangement rather than as mere movement.",
      secondExample: "Consider two versions of the same conversation. In the first, two characters talk in a shared parlour and anyone may interrupt. In the second, the same words are exchanged through a partly open door, with one speaker standing in a corridor. The dialogue is identical, and the scenes mean different things, because the second version places a barrier inside the exchange and lets the reader hear who is entitled to be present. No word of the conversation has changed; only the access has, and access is part of setting.",
      mistake: "The usual mistake is to describe setting only in terms of mood, so that a room is gloomy or welcoming and nothing follows from it. The opposite mistake is to read every object as a symbol with a fixed meaning, which returns you to decoration by another route, since a wallpaper pattern then stands for something general rather than for a specific constraint on action.",
      application: "For one scene, list every room named and every character who enters it, then note who invited whom and who was refused. Write a single sentence stating which character controls access in the scene. Then identify one action that would have been impossible under a different arrangement. That sentence is the beginning of a setting argument, and it can be tested against another scene in the same building.",
      summary: "Setting is material as well as scenic, so the analytical question is who controls access to a space and who is kept outside it, because permission limits what a character can do.",
    },
    readings: [
      {
        title: "Standard Ebooks, Charlotte Bronte, Jane Eyre",
        url: "https://standardebooks.org/ebooks/charlotte-bronte/jane-eyre",
        note: "From this catalogue page open the full text and read the opening chapters, tracking which rooms Jane may occupy and who sends her out of them. The lesson's argument about access is built on those scenes.",
      },
      {
        title: "Purdue OWL, Writing in Literature: Reading Criticism",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_in_literature_detailed_discussion/reading_criticism.html",
        note: "Read for how published critics turn observations about a text into arguments, and note how often a reading of a scene rests on conditions it establishes rather than on the scene's mood alone.",
      },
    ],
    visual: {
      title: "Map who may enter which room",
      description: "A drawing-free method for turning a described interior into an argument about permission and constraint.",
      steps: [
        "List the rooms or spaces the scene mentions",
        "List each character and mark where they are placed",
        "Note who arrives uninvited and who is sent away",
        "Name the character who controls access",
        "Write one action that the arrangement makes possible and one it makes impossible",
        "Check a later scene in the same building for a change in that arrangement",
      ],
    },
  },
  '04': {
    explanation: "Characterization can be direct description or an inference from action and speech. The two carry different evidential weight. When a narrator says a character is proud, that is a report about a judgment; when a character behaves dismissively at a dance, that is an event a reader can observe and interpret. Most strong readings of character are built from the second kind of evidence, because actions and speech can be located, compared and contested. The discipline is scope. One dismissive remark supports a claim about conduct in that encounter. It does not support a claim about an unchangeable personality across every situation, and it certainly does not support a diagnosis of hidden motive. In Pride and Prejudice, Darcy's behaviour at the assembly gives Elizabeth real evidence of rudeness, and she generalizes from it quickly, which the novel then spends many chapters complicating. A reader who repeats her generalization has mistaken a local observation for a whole character. The better habit is to keep a running record: what the character did, in what circumstances, in front of whom, and whether later scenes repeat or revise the pattern.",
    example: "At the assembly in Pride and Prejudice, Darcy declines to be introduced and speaks slightingly of the company, and Elizabeth overhears enough to form a judgment. Her evidence is genuine. He was dismissive in that room, on that evening, in front of witnesses. From that she builds a larger account of his character, and that larger account is where the inference outruns the observation, because a single evening establishes a manner rather than a nature. The novel then tests her. Later scenes place Darcy in different circumstances, with different people and different obligations, and the reader who tracked the specific conduct can measure how far the early judgment holds. The lesson is not that Elizabeth is foolish. It is that her inference was proportionate to her evidence and then hardened into certainty, and the correction comes from more scenes rather than from a retraction of the first one.",
    depth: {
      definitions: "Characterization is the means by which a reader learns what a character is like. Direct characterization states a trait outright, as when a narrator labels someone proud. Indirect characterization invites inference from action, speech, appearance or the responses of others. A trait is a disposition, while conduct is what happens in a particular encounter. Local evidence concerns one scene, and global evidence concerns a pattern across the work.",
      mechanism: "Readers build characters from accumulated behaviour and from the company a character keeps, and the build is always provisional. Because action is observable and interpretation is not, conduct keeps its evidential value even when an interpretation of it is rejected. This asymmetry is what makes character argument possible. A scene can be read as rude by one critic and as shy by another while both agree on what was said. The disagreement is then about the bridge, which is exactly where it should be, and it can be advanced by finding further scenes that fit one account better than the other.",
      secondExample: "Suppose a character leaves a letter unanswered for a week. One reading says indifference, another says uncertainty about how to reply, a third says an interruption of the plot. The conduct is the same in all three. What decides among them is context: whether the text shows the character rereading the letter, whether the sender matters elsewhere, and whether the delayed reply is ever discussed. If the novel shows the letter carried in a pocket across several days, the indifference reading weakens without the fact of the delay changing at all.",
      mistake: "The most common error is the permanent universal diagnosis, in which one bad evening becomes a fixed essence and every later scene is read through it. A second error is to accept a narrator's direct characterization as settled fact and stop looking at conduct. A third is to explain conduct by inventing motives the text never supplies, which converts an inference into a fabrication.",
      application: "Keep a three-column log for one character across several scenes: what was done or said, who was present, and what the narrator or another character says about it. After five entries, write a claim whose scope matches the entries, using words such as in this scene or so far rather than always or never. Then check whether any entry contradicts the claim, and revise the scope rather than deleting the entry.",
      summary: "Character judgment should be pitched to the evidence, since one dismissive remark supports a claim about conduct in that encounter and not a permanent account of the person.",
    },
    readings: [
      {
        title: "Standard Ebooks, Jane Austen, Pride and Prejudice",
        url: "https://standardebooks.org/ebooks/jane-austen/pride-and-prejudice",
        note: "Open the full text and read the assembly scenes in the early chapters, where Elizabeth forms a judgment of Darcy from a single evening. Compare what he actually says with the character she concludes he has.",
      },
      {
        title: "Purdue OWL, Writing in Literature: Building an Argument",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_in_literature_detailed_discussion/building_an_argument.html",
        note: "Read for how a claim about a text should be supported and limited by the passages offered. The page is useful for testing whether a character claim is pitched at the size of its evidence.",
      },
    ],
    visual: {
      title: "Log conduct before concluding character",
      description: "A running record that keeps observations separate from judgments about a character, so that a claim can be sized to its evidence.",
      steps: [
        "Choose one character and five scenes",
        "Record what the character did or said in each scene, without adjectives",
        "Note who was present and what was at stake",
        "Record any direct characterization offered by the narrator or another character",
        "Write a claim using so far or in these scenes rather than always",
        "Revise the claim when an entry contradicts it",
      ],
    },
  },
  '05': {
    explanation: "Irony opens a gap between surface wording and contextual meaning. The wording says one thing, and the situation makes a literal reading inadequate. That gap is not the same as humour, and it is not the same as ambiguity. To call a passage ironic you need to name the context that makes the surface reading fail, otherwise the label is only a reaction. The opening of Pride and Prejudice offers a clear case. It presents a statement about wealthy single men and marriage in the cadence of a universal truth, and the chapters that follow show a household managing its finances and its daughters with the newcomer very much in view. The generalization is voiced in the register of settled fact, and the surrounding action reveals it as a local interest dressed in general clothing. The irony is therefore not that the sentence is false in every case. It is that the sentence's confidence is supplied by the very people who need it to be true. Reading irony well means locating the pressure that the surface cannot account for, which may come from the next sentence, from a character's behaviour, or from a whole chapter's arrangement of events.",
    example: "The first sentence of Pride and Prejudice states as a general truth that a single man with a fortune must be in want of a wife. Read alone, it sounds like a maxim. Read after the following paragraph, it sounds like the hope of a household with five unmarried daughters and an estate that cannot be inherited by a woman. The evidence for irony is contextual, not lexical. Mrs Bennet's immediate interest in the new neighbour shows the desire that the maxim describes, and shows it situated in one family's circumstances rather than in the nature of wealthy men. The sentence has not changed; the setting has arrived and changed what the sentence is doing. A reader who only laughs has felt the effect. A reader who can say which paragraph creates the gap, and what interest the general claim serves, has an argument that another reader can check against the page.",
    depth: {
      definitions: "Irony is a gap between what is said and what the context indicates. Verbal irony concerns the words themselves, situational irony concerns a contrast between expectation and outcome, and dramatic irony concerns a gap between what a character knows and what the audience knows. A maxim is a compact general statement. The target of an irony is the thing the wording is quietly undermining, which is not always the thing it names.",
      mechanism: "Irony depends on shared context, because the reader must be able to see that the literal reading is insufficient. The mechanism is a mismatch between the register of a statement and the conditions surrounding it. High generality applied to a particular interest produces the mismatch, and so does confident prediction followed by a contrary event. Because the gap is created by arrangement, it can be built across sentences, paragraphs or chapters, and its target can be the speaker, the statement, or the social world that makes the statement sound natural.",
      secondExample: "Imagine a narrator who describes a character as a model of financial prudence in the paragraph immediately after showing him lending money he does not have. The words are complimentary and the arrangement is damning. The irony sits between the epithet and the scene, and naming the scene is what turns an impression into an observation. A different passage might reverse the direction, using a disparaging description of a character whose actions have just been generous, in which case the irony targets the describer rather than the described.",
      mistake: "The usual error is to label any witty or unpleasant passage ironic without identifying the gap, which makes the term mean merely that the reader enjoyed the sentence. Another error is to conclude from an ironic statement that its exact opposite is the author's position, since irony often targets a way of speaking rather than proposing a replacement doctrine.",
      application: "Choose a general statement early in a novel and write it down. Then find the paragraph or scene that first puts pressure on it, and describe that pressure in one sentence without using the word ironic. Only after that sentence exists should you use the label, and then state what the irony targets: the speaker, the statement, or the social arrangement that makes the statement plausible.",
      summary: "Irony is a gap between wording and context, so name the context that defeats the literal reading and the target it undermines, rather than labelling anything amusing ironic.",
    },
    readings: [
      {
        title: "Standard Ebooks, Jane Austen, Pride and Prejudice",
        url: "https://standardebooks.org/ebooks/jane-austen/pride-and-prejudice",
        note: "Open the full text and read the first chapter twice: once for the opening general statement on its own, once for the family conversation that follows it. The second reading shows the interest the maxim serves.",
      },
      {
        title: "OpenStax, Writing Guide with Handbook, 16.1 An Author's Choices: What Text Says and How It Says It",
        url: "https://openstax.org/books/writing-guide/pages/16-1-an-authors-choices-what-text-says-and-how-it-says-it",
        note: "Read the section for the separation of a text's stated content from the way it is voiced and arranged. That separation is what makes it possible to describe an ironic gap precisely.",
      },
    ],
    visual: {
      title: "Locate the gap that makes a sentence ironic",
      description: "A procedure for converting an impression of irony into a checkable claim about context and target.",
      steps: [
        "Copy the sentence whose surface meaning seems insufficient",
        "Read the next two paragraphs and note what they assume or reveal",
        "Write one sentence describing the pressure the context puts on the wording, without the word irony",
        "Name the target the gap undermines",
        "Check whether a literal reading can still be defended anywhere in the passage",
        "State what the ironic reading explains that the literal reading cannot",
      ],
    },
  },
  '06': {
    explanation: "Story chronology is the order events happened. Narrative order is the order they are told. These are two different sequences, and confusing them is one of the most common reasons a reading of plot goes wrong. A retrospective narrator has already lived through the events and can therefore begin anywhere: at the end, in the middle, with a rumour, with an object that only matters later. That reordering is not a defect of memory. It is a design on the reader's judgment, because information withheld for a hundred pages changes the meaning of the information given on the first. In The Great Gatsby, Nick Carraway tells the story of a summer after it has finished, and he tells it as an outsider who was also a participant. His account moves between what he witnessed, what he heard, and what he only understood afterwards. Keeping two timelines, one for the events and one for the telling, lets you see where the narration delays a fact deliberately and where it admits confusion. The comparison turns plot from a summary into an argument about who controls the reader's knowledge and when.",
    example: "In The Great Gatsby, the narrator describes a summer of parties, a reunion and a death, and he does so from a position after the events, when he has had time to arrange them. A reader can construct two columns. The first column lists events in their probable order: a man arrives in a district, acquires a house, gives parties, meets a woman again, and the situation collapses. The second column lists the order in which Nick discloses each of these things, noting where he admits he did not know a fact at the time. The two columns diverge, and the divergences are the interesting part. A fact held back until late arrives with the weight of a revelation, while a rumour offered early shapes the reader's suspicion before any evidence exists. A summary that keeps only the first column reads as a story about a man and a woman. A reading that compares the columns can argue about how the telling manages sympathy.",
    depth: {
      definitions: "Story chronology is the sequence in which events occur within the fictional world. Narrative order is the sequence in which the text presents them. Analepsis is a movement backwards in time and prolepsis a movement forwards. A retrospective narrator tells from a position after the action. Delay is the withholding of information the narrator already possesses.",
      mechanism: "Reordering changes judgment because readers interpret early information in the absence of later facts. If the narration presents a rumour before the evidence that contradicts it, the rumour sets an expectation that the correction must work against. If the narration presents an ordinary scene before the revelation that gives it a second meaning, the reader must revise a settled impression, which is a more demanding and more memorable experience. Retrospection also allows the narrator to comment, so that a scene can be delivered together with its later significance, and the reader can be invited to feel wiser or more foolish than the characters.",
      secondExample: "Imagine a novel whose first chapter shows a woman leaving a house with a suitcase and whose fourth chapter explains why. The chronological order places the explanation first in the world and second on the page. If the explanation had opened the book, the suitcase would be an illustration of a known cause. Because the suitcase arrives first, it functions as a question, and the reader supplies provisional explanations that the later chapter corrects. Nothing about the suitcase has changed; the order of disclosure has changed what the object does.",
      mistake: "The standard error is to assume a narrator experienced events in the order the text presents them, which turns a constructed sequence into a false chronology. A second error is to treat a delay as a mistake or a gap, when a text that withholds a fact from a narrator who knows it is usually making a deliberate arrangement. A third is to reduce plot to chronological summary and then wonder why the novel has any structure at all.",
      application: "Take one retrospective novel and draw two columns on a single sheet: event order and telling order. Enter the first ten chapters of telling order, and for each entry note the probable event date. Mark every place where the telling order departs from the event order, and next to each mark write what the departure makes the reader do, such as suspect, wait or revise.",
      summary: "Story chronology and narrative order are separate sequences, so keeping two timelines shows where retrospection delays information on purpose and how that delay shapes judgment.",
    },
    readings: [
      {
        title: "Standard Ebooks, F. Scott Fitzgerald, The Great Gatsby",
        url: "https://standardebooks.org/ebooks/f-scott-fitzgerald/the-great-gatsby",
        note: "Open the full text and note the narrator's position after the events. Read the opening pages for the way he frames the summer retrospectively before any of its action is described.",
      },
      {
        title: "Purdue OWL, Writing in Literature",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/index.html",
        note: "Read this index page for the set of resources it collects on writing about fiction, including how attention to structure and narrative technique supports an argument rather than a summary.",
      },
    ],
    visual: {
      title: "Keep two timelines side by side",
      description: "A two-column method for separating the order events happened from the order the text reveals them.",
      steps: [
        "Number the chapters in reading order",
        "Beside each, write the events it delivers",
        "Estimate when each event happened in the story world",
        "Mark every departure between the two sequences",
        "For each departure, write what the reader is made to suspect, wait for or revise",
      ],
    },
  },
  '07': {
    explanation: "An image evokes sensory experience. A motif recurs in a meaningful pattern. The two are related but not identical, and the difference decides whether a claim about pattern is worth making. One image can be vivid and isolated, existing to make a room visible or a body felt. A motif requires repetition, and repetition is the evidence: the same object, gesture or word returning in different circumstances. What makes a motif analytically useful is not the number of appearances but the relation between them. A door described once is furniture. A door that reappears at the moments when a character is shut out, admitted or left waiting is a pattern that a reader can show. Recurrence is evidence worth tracking, and it is not a fixed dictionary of meanings. A red object does not automatically mean passion, and a threshold does not automatically mean transition. The meanings that a motif carries are the ones the text actually builds by placing it in related situations, and those meanings can shift as the pattern develops.",
    example: "Jane Eyre returns repeatedly to enclosed spaces and to the boundaries of rooms: the curtain in the first chapter, doorways that a child may not cross, and later large houses whose interiors are described in detail. Taken one at a time, each passage gives a room. Taken together, in the order they appear, the recurrences cluster around moments when belonging is at issue, so a reader can argue that thresholds are a motif of restricted belonging. The argument must be built from the sequence, not from one object with a borrowed meaning. If a later scene uses an interior for safety rather than exclusion, the motif claim should be refined rather than protected, since the change is part of what the pattern is doing. A claim that treats every doorway in the book as an identical sign would have to ignore the differences, and those differences are the strongest evidence available.",
    depth: {
      definitions: "An image is a verbal representation of sensory experience. A motif is a recurring element that accumulates meaning across a work. A symbol is an element that carries a meaning beyond itself, often built by motif. Repetition is recurrence of wording, object or gesture. A pattern claim states how the recurrences relate, not merely that they occur.",
      mechanism: "Repetition works by accumulation and contrast. Each new appearance of an element arrives with the memory of its earlier appearances, so a bare mention can carry the weight of a whole sequence. When the circumstances change, the contrast becomes meaningful: the same threshold that once excluded can now admit, and the difference registers as development. This is why motifs can support an argument about change over the course of a work, while single images can only support a claim about a scene. It is also why the strongest motif claims quote two or three appearances and describe how each one differs.",
      secondExample: "Consider hands in a novel about labour. A single description of cracked hands establishes work. If hands recur at moments of greeting, of refusal and of farewell, the pattern supports a claim about what the characters can and cannot offer each other. If one later scene shows clean hands belonging to a character who has stopped working, the motif has changed direction, and a reading that tracks the change explains more than a reading that treats every hand as the same sign of labour.",
      mistake: "The common error is the single object assigned a universal meaning, such as a mirror that means vanity wherever it appears. A second error is counting occurrences without reading their circumstances, so that a motif claim becomes a tally. A third is to import a meaning from outside the text, from a list of conventional symbols, and then find only the passages that agree with the imported list.",
      application: "Pick one recurring object or gesture and collect four appearances with chapter and page. For each, write one line: what is happening, who is present, and what the object is doing in the scene. Then write a claim of the form, across these four scenes the object marks X, and adjust the claim wherever an appearance does not fit. Keep the unfitting appearance in the notes rather than deleting it.",
      summary: "A motif is built by recurrence in related contexts, so track the repetitions and how their circumstances change before generalizing about what the pattern means.",
    },
    readings: [
      {
        title: "Standard Ebooks, Charlotte Bronte, Jane Eyre",
        url: "https://standardebooks.org/ebooks/charlotte-bronte/jane-eyre",
        note: "Open the full text and track one recurring element, such as doorways and enclosed rooms, across the opening chapters and then in a much later house. Note how the circumstances of each appearance differ.",
      },
      {
        title: "OpenStax, Writing Guide with Handbook, 16.1 An Author's Choices: What Text Says and How It Says It",
        url: "https://openstax.org/books/writing-guide/pages/16-1-an-authors-choices-what-text-says-and-how-it-says-it",
        note: "Read for the idea that repeated choices of language and detail are part of how a text means, not decoration around a message. Use it to justify treating recurrence as evidence rather than impression.",
      },
    ],
    visual: {
      title: "Track one motif across four scenes",
      description: "A collection sheet that turns impressions of recurrence into a sequence a reader can inspect.",
      steps: [
        "Choose one recurring object, word or gesture",
        "Find four appearances and record chapter and page for each",
        "For each, note what is happening and who is present",
        "Describe how the element is used differently in each scene",
        "Write a pattern claim naming what the recurrences share",
        "Note any appearance that does not fit and keep it rather than deleting it",
      ],
    },
  },
  '08': {
    explanation: "A metaphor describes one thing through another. Asking which features transfer is the whole analytical task, and asking where the comparison breaks down is the check on it. A metaphor is not normally a literal identity claim. When an invented line says the city is a furnace, no reader believes the buildings are burning fuel. The comparison invites selected features to cross over, perhaps heat, pressure, relentless work or an environment that consumes what enters it, and the surrounding language decides which of those candidates the line is actually using. Some features are irrelevant, and some would produce absurdity if applied. Reading a metaphor well therefore means testing transfer against context rather than assuming that everything about the vehicle applies to the tenor. It also means noticing when a comparison is doing argumentative work, since a metaphor can smuggle in an evaluation, making a crowd into a tide or a policy into a machine, and the evaluation should be examined as an inference rather than accepted as description.",
    example: "The invented line the city is a furnace is deliberately marked as invented in this lesson, so treat it as an exercise rather than as a quotation. If the surrounding sentences describe summer heat, crowded streets and work that does not stop, then heat and pressure are the features doing the work, and the metaphor makes the city feel like an environment that processes people. If the surrounding sentences instead describe coal, chimneys and soot, the comparison leans on combustion and labour, and a different feature set transfers. If the next sentence describes a quiet park with a fountain, the metaphor is already strained, and the strain is worth reporting rather than smoothing over. In each case the procedure is the same: name the vehicle, which is the furnace, name the tenor, which is the city, list the candidate features, and keep only those the context supports.",
    depth: {
      definitions: "A metaphor states that one thing is another in order to transfer selected features. A simile makes an explicit comparison using like or as. The tenor is the thing being described and the vehicle is the thing borrowed to describe it. A transferred feature is a quality the comparison invites you to carry across. Literal reading treats the words as an identity claim, which is almost always the wrong response to metaphor.",
      mechanism: "Metaphor works by selective mapping under contextual constraint. The vehicle brings a cluster of associations, and the surrounding language activates some of them while leaving others dormant. Because the selection is contextual, the same metaphor can carry different weight in different passages. Metaphor also compresses evaluation: describing a bureaucratic process as a machine simultaneously asserts likeness and implies a judgment about inflexibility. That compression is efficient and it is also why metaphor is a place to look for the argument a text is making without stating it.",
      secondExample: "Imagine two sentences about a family business. In the first, the shop is an anchor, and the surrounding sentences describe storms and debts, so stability and weight transfer. In the second, the same shop is an anchor in a paragraph about a family that cannot move to a better city, and now the transfer is about constraint rather than safety. The vehicle has not changed; the context has changed which features are live. A reader who assumed anchors only mean security would miss the second meaning entirely and would also miss the sentence's quiet criticism.",
      mistake: "The most common error is to assume every feature of a real furnace transfers, so that a figurative city is treated as literally combusting. A second error is the reverse, dismissing metaphor as mere decoration and ignoring the judgment it carries. A third is to decode a metaphor by looking up a conventional meaning instead of testing which features the passage activates.",
      application: "Take any metaphor from a text you are reading. Write the tenor and the vehicle. List five features of the vehicle, then mark each as supported, contradicted or unused by the surrounding sentences, citing the words that decide. Write one sentence stating which features transfer, and one sentence describing where the comparison breaks down. Report the breakdown; it is evidence, not a failure of the figure.",
      summary: "A metaphor transfers selected features rather than asserting identity, so test which qualities the surrounding language supports and say where the comparison stops working.",
    },
    readings: [
      {
        title: "OpenStax, Writing Guide with Handbook, 16.1 An Author's Choices: What Text Says and How It Says It",
        url: "https://openstax.org/books/writing-guide/pages/16-1-an-authors-choices-what-text-says-and-how-it-says-it",
        note: "Read for the treatment of figurative language as a deliberate authorial choice with effects a reader can describe. Use it to connect a single metaphor to the argument of a whole passage.",
      },
      {
        title: "Standard Ebooks, F. Scott Fitzgerald, The Great Gatsby",
        url: "https://standardebooks.org/ebooks/f-scott-fitzgerald/the-great-gatsby",
        note: "Open the full text and read a descriptive passage, listing the comparisons it makes and checking which features of each vehicle the neighbouring sentences actually activate.",
      },
    ],
    visual: {
      title: "Test which features a metaphor transfers",
      description: "A short exercise that separates the vehicle from the tenor and keeps only contextually supported features.",
      steps: [
        "Write the tenor, the thing being described",
        "Write the vehicle, the thing borrowed to describe it",
        "List five features of the vehicle",
        "For each feature, mark it supported, contradicted or unused, citing the passage",
        "State in one sentence which features transfer",
        "State where the comparison breaks down",
      ],
    },
  },
  '09': {
    explanation: "A topic is an area such as ambition. A theme is a defensible proposition the work develops about that area. The difference is the difference between naming a subject and making an argument, and it separates a seminar remark from a thesis. Ambition is a topic in Frankenstein because the novel is plainly concerned with it. Ambition without responsibility can damage dependents is a theme, because it makes a claim that specific scenes can support or complicate. A theme should explain patterns rather than flatten complexity, which means it has to survive the scenes that do not fit neatly. If a thematic statement requires you to ignore the creature's own eloquence or the novel's sympathy for the abandoned, the statement is too simple. The test of a theme is coverage and honesty: does it account for the major movements of the text, and does it allow the text to be more complicated than the sentence? Two further points follow. A theme is not a moral, and it is not a lesson the author intended to deliver. It is a proposition a reader can defend from evidence.",
    example: "For Frankenstein, ambition is a topic. A reader notices that Victor pursues knowledge with intensity, that Walton pursues discovery, and that the novel keeps returning to the cost of pursuit. Turning that into a theme requires a proposition. Ambition without responsibility can damage dependents is one candidate: Victor's work produces a being he abandons, and the damage falls on people who did not choose the experiment. The claim can be tested. Scenes that show Victor's neglect and the consequences for his family support it. Scenes that give the creature an articulate grievance complicate it, because the creature is a dependent who is also a moral agent, and a simple claim about damage does not capture that. A stronger statement might say that the novel tests whether creation without care can ever be justified, which names the question the scenes keep asking instead of answering it for them.",
    depth: {
      definitions: "A topic is a subject area a work addresses, expressible in a word or phrase. A theme is a proposition about that area which the work develops and which evidence can support. A thesis is a reader's own arguable claim, often a version of a theme. Coverage is how much of the text a theme accounts for. Complexity is the degree to which a theme admits the text's contrary or complicating material.",
      mechanism: "Themes emerge from pattern plus conflict. A topic becomes a theme when the text keeps placing that topic in situations where a question arises and different characters or scenes answer it differently. The recurrence creates the pattern, and the disagreement supplies the proposition. This is why thematic claims are best written as sentences with verbs, and why one-word themes are usually just topics. It is also why the strongest thematic statements are hedged: a claim that admits difficulty explains more of the book than a slogan that requires selective reading.",
      secondExample: "Take a novel about a family business and a legacy. Inheritance is a topic. A theme might be that a legacy accepted without scrutiny can preserve an injustice, and the test is whether scenes of acceptance and scenes of scrutiny line up in the way the claim predicts. If the novel also shows an heir who examines the business and still keeps it for good reasons, the claim needs qualification. Naming that counter-case is what converts the sentence from a slogan into a defensible reading.",
      mistake: "The first error is to offer a one-word topic as though it were an argument, which leaves nothing to defend. The second is to write a theme that is a moral instruction, as though the book were a set of lessons. The third is coverage failure: a thematic statement that requires ignoring whole chapters, especially the ones that give a supposedly villainous character a case.",
      application: "Write the topic of your current text as one word. Then write three candidate sentences that make a claim about it, and for each list two scenes that support it and one that complicates it. Choose the sentence with the best coverage, and revise it so that the complicating scene is addressed rather than omitted. The revision is usually the thesis.",
      summary: "A topic names an area and a theme makes a defensible claim about it, so write the claim as a sentence, test its coverage and let the complicating scenes qualify it.",
    },
    readings: [
      {
        title: "Purdue OWL, Writing in Literature: Building an Argument",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_in_literature_detailed_discussion/building_an_argument.html",
        note: "Read for how an arguable claim about a text is constructed and supported. The page helps convert a topic into a thesis that evidence can test rather than a subject heading.",
      },
      {
        title: "Standard Ebooks, Mary Wollstonecraft Shelley, Frankenstein",
        url: "https://standardebooks.org/ebooks/mary-shelley/frankenstein",
        note: "Open the full text and read the opening letters and Victor's early chapters, where pursuit of knowledge is introduced. Note how often the novel pairs the pursuit with an obligation to someone dependent.",
      },
    ],
    visual: {
      title: "Turn a topic into a testable theme",
      description: "A staged exercise that moves from a subject word to a sentence with coverage and a named complication.",
      steps: [
        "Write the topic as one word or phrase",
        "Write three candidate sentences making a claim about it",
        "For each candidate, list two supporting scenes with locations",
        "For each candidate, name one scene that complicates it",
        "Choose the candidate with the best coverage",
        "Revise it so the complicating scene is addressed in the sentence itself",
      ],
    },
  },
  '10': {
    explanation: "An analytical paragraph links a precise claim, a located detail and reasoning. Plot summary supplies context; interpretation explains why a choice of language matters. The distinction sounds elementary and it is the most frequent failure in student writing, because summary feels like progress. A paragraph that retells events has told the reader what happened and has not told them what to think about how it was told. The remedy is structural. State the claim in a sentence that could be disputed. Locate the detail so that another reader can find it, naming the chapter or the passage rather than gesturing at the book. Then write the reasoning, which is the sentence that explains why this detail, in this wording, supports this claim. Reasoning is where the interpretation lives, and it is usually the sentence a writer skips because the connection feels obvious. It feels obvious to the writer because the writer made it. The reader needs it stated. A useful check is to ask whether the paragraph would still make its point if the quotation were removed; if not, the reasoning is present.",
    example: "A working paragraph on Jane Eyre might run as follows. The claim is that the novel's opening gives Jane a refuge she controls, not merely a hiding place. The detail is located: in the first chapter, a curtain separates her from the household and she holds a book behind it. The reasoning explains that the curtain is chosen rather than assigned, that the book is an activity she can direct while excluded from the household's activity, and that the interruption a few lines later shows the refuge is revocable, which makes the private space valuable and precarious at once. Compare a summary version of the same material, which reports that Jane is unhappy, is sent away from the family, and reads a book until she is found. The summary is accurate and does nothing. It does not say what the curtain does, what the book does, or why the interruption matters, and no reader could disagree with it, which is the surest sign that no claim has been made.",
    depth: {
      definitions: "A claim is a statement about the text that another reader could dispute. A located detail is evidence identified precisely enough to be found, by chapter, scene or quoted phrase. Reasoning is the explanation of how the detail supports the claim. Summary reports what happens and interpretation explains what the telling does. A warrant is the general assumption that allows the reasoning to work.",
      mechanism: "A paragraph works by making its support visible step by step. The claim sets an expectation that evidence will follow. The detail meets that expectation with something checkable. The reasoning closes the gap by explaining the connection, and it is the part that costs the writer the most thought. When reasoning is omitted, readers are asked to accept a conclusion on the writer's authority instead of on the text's evidence, and the argument becomes unfalsifiable. When reasoning is included, a reader who disagrees knows exactly which link to contest, which is what makes the writing arguable rather than assertive.",
      secondExample: "Suppose a paragraph argues that a novel's narrator is unreliable. A summary describes three scenes in which he gives different accounts of the same evening. The analytical version instead quotes a specific contradiction, names both passages, and then explains why the difference is not a harmless slip: the second account changes who was present at a moment the narrator claims to have witnessed alone. The reasoning is what makes the contradiction evidence rather than trivia, because it identifies what the contradiction affects.",
      mistake: "The first error is to pad with plot, as though length were support. The second is to drop a quotation without comment, leaving the reader to work out why it was chosen. The third is to write reasoning that merely restates the claim in other words, which produces the appearance of analysis with none of its work.",
      application: "Take a paragraph you have written and label each sentence claim, detail or reasoning. If no sentence is labelled reasoning, the paragraph needs one. If reasoning is present but vague, replace it with a sentence that names which word or structural fact carries the argument. Then delete any sentence whose removal leaves the paragraph's argument intact, and check that the remaining sentences still read in order.",
      summary: "An analytical paragraph states a disputable claim, locates its detail and explains why that detail supports the claim, while summary only reports events and leaves the reasoning undone.",
    },
    readings: [
      {
        title: "University of North Carolina Writing Center, Evidence",
        url: "https://writingcenter.unc.edu/tips-and-tools/evidence/",
        note: "Read the page for its argument that evidence requires interpretation and does not carry a point by itself. It supplies practical tests for the reasoning sentence this lesson asks you to write.",
      },
      {
        title: "OpenStax, Writing Guide with Handbook, 16.1 An Author's Choices: What Text Says and How It Says It",
        url: "https://openstax.org/books/writing-guide/pages/16-1-an-authors-choices-what-text-says-and-how-it-says-it",
        note: "Read for the distinction between what a text says and how it says it. That distinction is what makes an interpretive claim about wording possible in the first place.",
      },
    ],
    visual: {
      title: "Label claim, detail and reasoning in a paragraph",
      description: "A revision procedure that shows whether a paragraph argues or merely summarizes.",
      steps: [
        "Write the paragraph's claim in one disputable sentence",
        "Identify the located detail and check another reader could find it",
        "Write one sentence explaining why that detail supports the claim",
        "Delete any sentence whose removal does not change the argument",
        "Check that the remaining sentences connect in order",
        "Ask whether a reader could disagree, and if not, sharpen the claim",
      ],
    },
  },
  '11': {
    explanation: "A frame places one account inside another. Each layer has a speaker, an audience and conditions of transmission: who is speaking, who is being addressed, and how the words reached the reader. Mediation is not proof of dishonesty, but it does require attention, because every layer can select, summarize, quote or misremember. Frankenstein is built from nested accounts. Robert Walton writes letters to his sister, and inside those letters he reports Victor Frankenstein's spoken narrative, and inside that narrative the creature tells his own story to Victor. Three voices, three audiences, and a chain of retellings between the events and the reader. The letters establish the outer reporting layer, and they are not a transparent window: they are written by a man with his own ambitions and his own loneliness, who finds Victor's story compelling for reasons he partly states. Reading the frame well means asking at each layer what could have been omitted, what the reporter wanted from the listener, and whether the listener's interests make some parts of the account more likely to have been preserved than others.",
    example: "In Frankenstein, Walton's letters give the reader Victor's history, and the letters also give the reader Walton. He is on an expedition, he wants a friend, and he is pursuing a discovery in conditions of isolation. Those facts shape what he finds worth writing down. When Victor's narrative includes the creature's account of his own suffering, that account has passed through two tellings before reaching the sister, and the reader can see that the creature is given a voice inside a hostile frame. A reader can argue that the novel's sympathy for the creature is produced precisely by this arrangement: the reader hears the abandoned being in his own words, placed within the account of the man who abandoned him. The frame is not scaffolding around the story. It is one of the instruments by which the story makes its case.",
    depth: {
      definitions: "A frame narrative is an account enclosed within another account. A layer is one level of telling, with its own narrator and audience. A mediator is any speaker who transmits another speaker's words. The outer frame is the account closest to the reader, and the inner story is what is told within it. Transmission conditions are the circumstances under which an account reaches its listener, including medium and purpose.",
      mechanism: "Nested telling produces authority and distance at the same time. The frame lends credibility, since a reported document or letter feels evidential, and it also interposes a filter, so that everything inside can be attributed to the reporter rather than to the text as a whole. Because the reporter has motives, the frame can explain why some material is preserved in detail and other material is compressed. Frames also allow the reader to compare versions, and comparison is what makes questions about selection and emphasis visible rather than theoretical.",
      secondExample: "Consider a novel structured as a series of letters from one character to another. The letters report gossip, conversations and eventually a confession. The reader notices that the writer never reports anything that would damage herself to her correspondent, that long speeches are summarized when they are about money, and that one character's finer statements are reproduced almost word for word. These are not necessarily lies. They are the ordinary habits of a person writing with an audience and an interest, and they become visible only because the frame puts a named correspondent in view.",
      mistake: "The usual error is to treat the outer frame as neutral machinery and quote the inner story as though it came from the novel directly. The opposite error is to treat mediation as corruption, concluding that a reported account must be false. A frame commonly guarantees that a recognizable voice has spoken while leaving open how faithfully it was transmitted.",
      application: "For a framed text, draw the chain from the reader back to the events and label each link with a speaker, an audience and a medium. Then choose one inner passage and write a sentence naming what its transmission could have altered, such as emphasis, detail or the choice of what to include. Check whether the frame anywhere hints at the reporter's interest in a particular version.",
      summary: "A frame places one account inside another, so identify each speaker, audience and medium, and treat mediation as a condition of the report rather than as proof of deceit.",
    },
    readings: [
      {
        title: "Standard Ebooks, Mary Wollstonecraft Shelley, Frankenstein",
        url: "https://standardebooks.org/ebooks/mary-shelley/frankenstein",
        note: "Open the 1818 full text and read the opening letters, noting who writes, to whom, and where the shift into a reported narrative happens. The lesson's account of nested layers is drawn from that opening.",
      },
      {
        title: "Standard Ebooks, F. Scott Fitzgerald, The Great Gatsby",
        url: "https://standardebooks.org/ebooks/f-scott-fitzgerald/the-great-gatsby",
        note: "Open the full text and compare its single retrospective narrator with a chain of reports. The difference shows what an extra layer of transmission adds to a reader's questions about selection.",
      },
    ],
    visual: {
      title: "Draw the chain of tellings",
      description: "A layer diagram of who speaks to whom, and by what means, between the reader and the events.",
      steps: [
        "Start at the reader and name the outermost speaker",
        "Name that speaker's audience and medium",
        "Add each inner layer in order, naming speaker and audience",
        "Mark where one voice ends and the next begins",
        "For one inner passage, note what its transmission could have altered",
        "Record any hint in the frame that the reporter has an interest in this version",
      ],
    },
  },
  '12': {
    explanation: "Narrative reliability concerns what a speaker can know, remember or interpret. It is a set of questions rather than a verdict. The shortcut to avoid is the assumption that a biased speaker must be lying about everything, because bias and inaccuracy are not the same thing. A narrator can be perfectly accurate about a room and completely wrong about why someone left it. In The Great Gatsby, Nick Carraway reports rumours about the title character: stories about his past, his money and his conduct, offered at parties by guests who do not know him. Those rumours are excellent evidence of a social atmosphere, of what people are willing to believe, and of what the community requires of a man in Gatsby's position. They are poor evidence of fact. A reader who repeats a rumour because Nick repeats it has confused reporting with verification. The disciplined move is to mark each claim with its source, then ask what kind of knowledge that source could have. Some narrators are unreliable in matters of judgment and reliable in matters of observation, and a reading that can say which is which is worth more than a verdict on trustworthiness.",
    example: "In The Great Gatsby, guests trade stories about their host at his own parties. A claim that he once killed a man is repeated in conversation, and the reader meets it as a remark rather than as a report. The rumour's evidential value is real and specific: it shows that a stranger with money attracts suspicion, and that people who accept his hospitality will still construct violent stories about him. It does not show that he killed anyone. A paragraph that cites the rumour as biography has misused the passage, while a paragraph that cites it as evidence of circulating claims and social suspicion has used it correctly. The distinction also protects Nick's account from a false kind of suspicion. He can be a reliable witness to what was said in his hearing and an unreliable judge of what it meant, and both facts can be true at once.",
    depth: {
      definitions: "Narrative reliability is the extent to which a narrator's account can be trusted in a given matter. A source is the person or document from which a claim reaches the narrator. Hearsay is information reported by someone who does not have first-hand knowledge. Access is what the narrator could have witnessed. Bias is a partiality that may distort emphasis or judgment without necessarily falsifying observation.",
      mechanism: "Narrators are reliable in some respects and not others because reliability is domain-specific. A narrator who participated in events has first-hand access to what happened in his presence and only second-hand access to everything else. When second-hand material enters the account, it carries the interests of its source, and the text often signals this by reporting attribution, as in a sentence that names who said something. Those signals are the reader's instruments: they allow a claim to be filed as reported rather than established, and they allow a pattern of reporting to be examined.",
      secondExample: "Imagine a memoir that includes a colleague's story about a private meeting. The writer was not in the room. The story may be true, and it is still evidence primarily about what the colleague was willing to say. If two later sources contradict the colleague, the reader now has three reported versions and no direct access, and the honest conclusion concerns the dispute rather than the fact. Naming that the reader is looking at a dispute is a stronger finding than choosing the version that sounds most convincing.",
      mistake: "The main error is to treat a narrator's repetition of a claim as verification of it. The mirror error is to decide that a narrator with obvious biases is worthless throughout, which throws away good observation along with poor judgment. A third error is to call any narrator unreliable because a novel is fictional, which makes the term mean nothing.",
      application: "Take a chapter and mark every sentence that reports something the narrator did not witness. Beside each, write the named or implied source. Sort the marks into three groups: witnessed, reported with a named source, and reported with no source at all. Then write one sentence stating what each group can support, and check that no claim in your argument depends on the third group.",
      summary: "Reliability is a question about what a speaker could know in a particular matter, so use rumour as evidence of circulating claims unless something independent supports the fact.",
    },
    readings: [
      {
        title: "Standard Ebooks, F. Scott Fitzgerald, The Great Gatsby",
        url: "https://standardebooks.org/ebooks/f-scott-fitzgerald/the-great-gatsby",
        note: "Open the full text and read the party scenes, listing the claims guests make about their host. Note which ones the narrator repeats without any independent support.",
      },
      {
        title: "Purdue OWL, Writing in Literature: Reading Criticism",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_in_literature_detailed_discussion/reading_criticism.html",
        note: "Read for how critics state the basis of their claims about a text. The habit of naming where a claim comes from is the same habit this lesson applies to a narrator's sources.",
      },
    ],
    visual: {
      title: "File every claim by its source",
      description: "A three-way sort that separates what a narrator witnessed from what was reported to him.",
      steps: [
        "Mark every sentence in the chapter the narrator could not have witnessed",
        "Write the source beside each mark, or note that none is given",
        "Sort the marks into witnessed, named source and unsourced",
        "Write what each group can support as evidence",
        "Check whether any claim in your reading rests on the unsourced group",
        "Report the unsourced material as atmosphere rather than fact",
      ],
    },
  },
  '13': {
    explanation: "Free indirect discourse blends third-person narration with a character's idiom or evaluations without an explicit phrase attributing the thought. The narration keeps its third-person grammar and lets a character's vocabulary, judgments or exclamations enter it. Attribution can remain productively ambiguous, and the ambiguity is the technique rather than a flaw to be resolved. A passage may report a character's reaction in words that sound like the character's own, so that the reader cannot confidently decide where the narrator stops and the character begins. This matters because a judgment delivered inside narration carries the narrator's authority while possibly expressing only a character's view. Jane Austen's novels are the standard English examples: her third-person narration frequently adopts the phrasing and valuations of the character it is describing, which lets a narrator's sentence carry a character's irritation. Nothing in the grammar announces the shift. The reader detects it from diction, from the pressure of an opinion where neutral description would be possible, and from the existence of an evaluating adjective that the narrator has not earned.",
    example: "The invented example in the lesson is worth working through carefully. She shut the letter. What an intolerable man! The first sentence is neutral narration with a reported action. The second is an exclamation that names a judgment, and the exclamation has no explicit frame such as she thought or he said. A reader must decide whether the outburst belongs to the character, to the narrator, or to both at once. The evidence is contextual: whether the narration has been close to this character's perceptions, whether the exclamation uses vocabulary that has appeared in her speech, and whether the surrounding sentences treat her judgment as sound. If the following paragraph shows the man behaving generously, the exclamation becomes ironic as well as free indirect, and the reader's sense that someone is being judged shifts from the narrator to the character.",
    depth: {
      definitions: "Free indirect discourse is third-person narration that carries a character's voice, idiom or evaluation without an explicit attribution. Direct discourse quotes speech or thought in the character's own words with quotation marks or a reporting verb. Indirect discourse reports it in the narrator's grammar. Attribution is the assigning of a word or judgment to a speaker, and it can be explicit or inferred.",
      mechanism: "The technique works because the narrator's grammar and the character's vocabulary can occupy the same sentence. Third person supplies distance and authority; the character's diction supplies intimacy and partiality. Because no reporting verb fixes the boundary, the sentence can be read as narration, as interiority, or as a fusion, and the reading shifts as more context arrives. Novelists exploit this to grant interiority while retaining irony, since a judgment expressed in free indirect form can later be shown to be mistaken without the narrator ever having endorsed it in its own voice.",
      secondExample: "Suppose a passage describes a village as dull, its inhabitants as tedious, and the evening as interminable, in a third-person sentence about a young woman who has just arrived. If her earlier dialogue used similar complaints, the description is plausibly her view in free indirect form. If a later chapter shows the same village to be lively and kind, the earlier sentence looks like an adopted judgment rather than the narrator's assessment. The reader who noticed the technique can explain the discrepancy; the reader who took the adjectives as narration simply finds the book inconsistent.",
      mistake: "The common error is to assume that the author personally dislikes every man criticised in an exclamation, which converts a technique inside narration into a confession. A second error is to insist that every ambiguous sentence must be resolved one way, when the blurring is often the point. A third is to treat free indirect discourse as identical to interior monologue, which is usually more sustained and more clearly marked.",
      application: "Find a third-person passage containing an evaluative adjective or exclamation. Underline the words that could belong to a character's vocabulary. Check whether the same idiom appears in that character's dialogue elsewhere. Then write two sentences: one reading the passage as the narrator's judgment, one reading it as the character's, and state which context supports. Leave the ambiguity in your notes if the evidence does not settle it.",
      summary: "Free indirect discourse lets a character's language colour third-person narration without an explicit attribution, so investigate whose vocabulary the sentence is using rather than assuming the author speaks.",
    },
    readings: [
      {
        title: "Standard Ebooks, Jane Austen, Pride and Prejudice",
        url: "https://standardebooks.org/ebooks/jane-austen/pride-and-prejudice",
        note: "Open the full text and read a chapter in which the narration evaluates a situation. Compare the evaluative words with the idiom the characters use in their own dialogue.",
      },
      {
        title: "Purdue OWL, Writing in Literature: Writing About Literature",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_about_literature/index.html",
        note: "Read the index for guidance on discussing technique in a text rather than the writer's personality. It supports the move from a narratological observation to an argument.",
      },
    ],
    visual: {
      title: "Test whose words a sentence is using",
      description: "A short comparison exercise for detecting a character's idiom inside third-person narration.",
      steps: [
        "Choose a third-person sentence containing an evaluation",
        "Underline the words that could belong to a character",
        "Search the character's dialogue for the same idiom",
        "Write the sentence once as narration and once as character thought",
        "Name the context that makes one reading stronger",
        "Record the ambiguity if the evidence does not settle it",
      ],
    },
  },
  '14': {
    explanation: "A symbol gathers associations across scenes. That definition is deliberately dynamic, because a symbol is not a fixed unit with a dictionary entry attached. It accumulates meaning as it recurs, and a strong reading updates its claim when the image changes rather than forcing every appearance into the same code. The green light in The Great Gatsby is the usual classroom example, and it is usually taught badly. Taught well, it begins from action and spatial detail: a man stands at night and reaches toward a light on a distant shore. Distance and gesture support a reading of desire, specifically desire directed at something that is visible and unreachable. Colour may matter, and the reading should not start there, because beginning with a colour dictionary produces a claim about money or envy that the gesture does not support. Later scenes complicate the reading, since nearness and fulfilment alter the light's force. The evidence is the sequence of appearances and what changes between them, not a single colour assignment.",
    example: "In The Great Gatsby, a character stands outside at night and reaches toward a light across the water. The observation is checkable: distance, darkness, an outstretched arm, a light that does not move. Those details support a claim about longing aimed at something held at a distance. If a reader begins instead with the colour of the light and asserts that green means money, the assertion is imported rather than derived, and it cannot explain the gesture. Later in the novel the same light appears in a context where the distance has been reduced, and the change is the strongest evidence available about what the symbol has been doing. A reading that tracks that change can argue that the light marks the gap between anticipation and possession. A reading that treats every appearance as the same signal has to ignore the change, and it therefore explains less of the novel than the version that revises itself.",
    depth: {
      definitions: "A symbol is an element that carries meaning beyond its literal role, built by recurrence and context. An association is a meaning a symbol has gathered from earlier appearances. A gesture is a described action of the body. Distance is a spatial relation the text makes meaningful. Symbolic development is change in a symbol's associations over the course of a work.",
      mechanism: "Symbols gain force by accumulating context. The first appearance establishes a literal object; later appearances arrive already loaded with earlier scenes, so a brief mention can carry weight without explanation. Because each appearance occurs in new circumstances, the symbol can shift: the same object can move from promise to disenchantment as the story tests what it stood for. This is why symbolic readings require sequencing. A claim about a symbol is a claim about how its meanings change, and a reader who collects appearances out of order will produce a static code in place of a developing pattern.",
      secondExample: "Consider a window in a novel about a marriage. The first appearance shows a wife looking out at a street she cannot join. The second shows her opening it and calling to a neighbour, and the third shows it painted shut. The literal object is the same throughout. Read in sequence, the appearances trace a narrowing of possibility, and the final detail is legible because the earlier ones established what access looked like. A reader who assigned one meaning to windows on the first page would have nothing to say about the painting.",
      mistake: "The common error is to decode by colour, assigning green a single meaning such as money and then reading every appearance as that meaning. A second error is to treat the gesture as decoration, which leaves the reaching unexplained. A third is to assume the symbol means at the end of the novel what it meant at its first appearance, when the point of a developing symbol is that its associations change.",
      application: "Choose a recurring image and list its appearances in order with page numbers. For each, write what is literally happening and how it differs from the previous appearance. Then write a one-sentence claim about the development, and check it against the earliest and latest appearance. Begin from action and spatial detail before considering any conventional association of colour or object.",
      summary: "A symbol accumulates meaning across scenes, so track its appearances in order and revise the claim when the image changes, beginning from action and spatial detail.",
    },
    readings: [
      {
        title: "Standard Ebooks, F. Scott Fitzgerald, The Great Gatsby",
        url: "https://standardebooks.org/ebooks/f-scott-fitzgerald/the-great-gatsby",
        note: "Open the full text and find the night scene in which a character reaches toward a light across the water. Note the spatial details before you consider colour, then follow later references to the same light.",
      },
      {
        title: "OpenStax, Writing Guide with Handbook, 16.1 An Author's Choices: What Text Says and How It Says It",
        url: "https://openstax.org/books/writing-guide/pages/16-1-an-authors-choices-what-text-says-and-how-it-says-it",
        note: "Read for the account of how particular word choices and details produce meaning. Use it to justify building a symbolic claim from described action rather than from conventional colour associations.",
      },
    ],
    visual: {
      title: "Follow a symbol in order",
      description: "A chronological collection that turns a recurring image into a claim about development.",
      steps: [
        "Choose one recurring image",
        "List its appearances in reading order with page numbers",
        "Record the literal action and spatial detail at each appearance",
        "Note how each appearance differs from the previous one",
        "Write a one-sentence claim about the development",
        "Test the claim against the earliest and the latest appearance",
      ],
    },
  },
  '15': {
    explanation: "Revisions can change emphasis, wording and implied causality. Frankenstein exists in an 1818 version and a substantially revised 1831 version, and the differences are not cosmetic. Sentences were altered, material was added, and the framing of the story changed, so an argument that depends on exact wording can be sound in one edition and unsupported in the other. The practical requirement follows directly: identify the edition whenever an argument rests on language that differs across versions. This means recording the edition with any quotation, naming the passage location, and checking which version another reader used before treating a disagreement as substantive. It also means resisting the temptation to cite a memorable sentence as though it were the novel's settled wording. Edition awareness is not pedantry. It is the difference between an argument about a text and an argument about a memory of a text, and it becomes essential when the claim concerns fatalism, responsibility or the causes the novel seems to assign to its own events.",
    example: "Suppose you want to argue that Frankenstein frames Victor's catastrophe as fated rather than chosen. In one edition the relevant sentences may emphasize destiny, and in the other the same episode may emphasize his decisions. If you quote from a modern reprint without knowing its copy text, you cannot say which claim the quoted words support, and a reader working from the other version will reasonably object. The remedy is procedural. Find the passage in a specific edition, record the edition and location, and compare the corresponding passage in the other version before making the claim about emphasis. When the two differ, the argument improves, because the difference itself becomes evidence: a revision that increases the weight of fate is a fact about the text's history and about what a later writer wanted the story to say.",
    depth: {
      definitions: "An edition is a published version of a text, produced at a particular time from a particular source. A copy text is the version a reprint follows. A revision is a deliberate change made by an author or editor. Wording is the exact language of a passage, and emphasis is the relative weight a version gives to a theme or cause. A passage location identifies where a claim can be checked.",
      mechanism: "Textual differences matter because interpretation is sensitive to small changes. A substituted verb can alter agency, and an added paragraph can supply a motive that the earlier version left open. Reprints multiply editions, and a reader may never see the one a critic used, so unattributed quotation becomes untraceable. Recording edition and location keeps an argument checkable, and comparing versions turns instability into evidence, since a pattern of changes across a revision shows what the later text was trying to establish.",
      secondExample: "Imagine comparing two printings of a nineteenth-century novel in which the final chapter was expanded. A claim that the ending resolves a family dispute may hold in the printing with the extra scene and fail in the earlier one, where the resolution is left implicit. If your paragraph says only that the novel resolves the dispute, a reader with the other printing cannot verify or refute you. If the paragraph names the printing and notes the added scene, the disagreement becomes discussable, and the expansion itself may support an argument about the novel's increasing interest in closure.",
      mistake: "The common error is to quote a sentence with confidence while ignoring which version produced it, especially when the sentence circulates widely online. A related error is to treat an audiobook timestamp or a page number from an unspecified printing as an identification of textual evidence, when in fact neither locates the words in a stable source.",
      application: "Choose a claim that depends on wording. Locate the passage in a named edition and record the edition, chapter and page or section. Find the corresponding passage in a different version if one exists, and write one sentence describing the difference if there is one. Add the edition to every quotation in the paragraph before submitting it.",
      summary: "Revisions change wording, emphasis and implied causality, so record the edition and passage location with any quotation and compare versions before arguing from exact language.",
    },
    readings: [
      {
        title: "Standard Ebooks, Mary Wollstonecraft Shelley, Frankenstein",
        url: "https://standardebooks.org/ebooks/mary-shelley/frankenstein",
        note: "Open the 1818 full text and note the chapter structure and the framing of Victor's account. Record chapter numbers so the passage can be compared with the later version.",
      },
      {
        title: "Standard Ebooks, Mary Wollstonecraft Shelley, Frankenstein",
        url: "https://standardebooks.org/ebooks/mary-shelley/frankenstein",
        note: "The textual history section sets out how the 1818 and 1831 editions differ in wording, framing and emphasis. Use it to explain why an edition-aware reading has to name the text it is quoting.",
      },
    ],
    visual: {
      title: "Compare one passage across two editions",
      description: "A side-by-side check that records where each version's words come from before an argument uses them.",
      steps: [
        "Choose a claim that depends on exact wording",
        "Locate the passage in a named edition and record chapter and page",
        "Open the other version and find the corresponding passage",
        "Write down the differences in wording or emphasis",
        "Decide whether your claim survives in both versions",
        "Attach edition and location to every quotation in the paragraph",
      ],
    },
  },
  '16': {
    explanation: "Historical context explains constraints and available meanings; it neither excuses harm nor determines a single interpretation. The wording matters. Context supplies the conditions under which characters act, including laws, customs, incomes and expectations that a modern reader may not notice, and it supplies the meanings that certain words or gestures had for their first readers. What context does not do is dictate a verdict. In Pride and Prejudice, the inheritance arrangement that keeps an estate from passing to a daughter helps explain why the Bennet family's anxiety about marriage has an economic edge. That explanation is useful and it is not an excuse: it does not require a reader to endorse the gender arrangements that produced the anxiety, and it does not reduce every character to an economic unit. The discipline is to move between context and particular wording, so that the general condition explains something specific in a sentence, and the sentence in turn shows how a condition was lived rather than merely suffered.",
    example: "In Pride and Prejudice, the family's situation is shaped by an inheritance that cannot go to the daughters, which means the household's security depends on marriages. A reader who knows nothing of the arrangement can still enjoy the novel and will still feel the pressure in the opening conversation about the new neighbour. A reader who knows the arrangement can explain why a mother's urgency is not mere foolishness and why a refusal of a proposal is a serious act rather than a romantic gesture. The explanation has limits, and the limits are where the best arguments are made. The economic condition does not make every character behave predictably, because Elizabeth's decisions repeatedly cut against the advantage the arrangement recommends, and the novel is interested in exactly that friction. Context explains the pressure; the particular wording and choices show how a person responded to it, which is the space in which character and argument live.",
    depth: {
      definitions: "Historical context is the set of social, legal, economic and cultural conditions surrounding a work's composition and setting. A constraint is a condition that limits available action. An available meaning is an interpretation a contemporary reader could plausibly have given to a word or act. Anachronism is the importing of a later assumption into an earlier text. Context does not by itself produce a verdict on characters.",
      mechanism: "Context works by making a choice intelligible rather than predictable. Knowing the legal and economic conditions of a period tells you what options existed and what each option cost, and that knowledge converts an apparently eccentric action into a decision among constrained alternatives. Context also supplies the range of meanings available for a gesture, which prevents a modern assumption from being mistaken for a period one. Because conditions press on characters unevenly, the same constraint can produce compliance in one character and resistance in another, and the difference between them is evidence about the work's interests rather than noise around its setting.",
      secondExample: "Consider a novel in which a young man accepts a dull clerkship instead of pursuing a profession he prefers. Without context, this reads as timidity. With context about the cost of training, family obligations and the absence of credit, the acceptance becomes a decision with a price attached, and the reader can then notice that the narration lingers on the price. Context has not excused the choice or vindicated the system that constrained it. It has made the choice visible as a choice.",
      mistake: "The standard error is to use context as an excuse, so that a harmful action is treated as unavoidable because the period permitted it. The opposite error is to use context as a verdict, so that every character becomes a representative of an economic position and no sentence is read closely. A third error is anachronism, judging a period gesture by present expectations without asking what it meant to its first readers.",
      application: "Take one sentence in which a character acts under pressure. Write two notes: one listing the conditions that made the action costly or attractive, and one listing the words in the sentence that show how the character responded. Keep the two notes separate, then write a single sentence that uses the conditions to explain the wording without declaring the action justified.",
      summary: "Historical context explains the pressures and available meanings a text assumes, so use it to make choices intelligible without treating it as an excuse or as a single verdict.",
    },
    readings: [
      {
        title: "Standard Ebooks, Jane Austen, Pride and Prejudice",
        url: "https://standardebooks.org/ebooks/jane-austen/pride-and-prejudice",
        note: "Open the full text and read the opening chapter and the discussions of the estate, noting how often money and inheritance shape what characters say and dare to say.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Karl Marx",
        url: "https://plato.stanford.edu/entries/marx/",
        note: "This article sets out the economic and class analysis a Marxist reading borrows, including the vocabulary of base, superstructure and ideology. Read it for where those terms come from, then treat them as questions to put to a passage rather than as conclusions it must already support.",
      },
    ],
    visual: {
      title: "Separate the pressure from the response",
      description: "Two columns that keep historical conditions from being used as a verdict on a character.",
      steps: [
        "Choose one sentence where a character acts under pressure",
        "List the conditions that made the action costly or attractive",
        "List the words in the sentence that show how the character responded",
        "Note one option the conditions ruled out",
        "Write a sentence explaining the wording through the conditions",
        "Check that the sentence does not declare the action justified",
      ],
    },
  },
  '17': {
    explanation: "A counterreading is a plausible competing account of the same evidence. It is not an objection to be dodged and not a concession that ends an argument. The point of constructing one is to test whether your claim explains the details better than an alternative does. Address the strongest version of the counterreading, not a version weakened for easy defeat, and revise your claim if the alternative accounts for something your reading cannot. In The Great Gatsby, the parties are the obvious testing ground. A reading that treats them as pure spectacle of longing has to explain why guests evidently enjoy themselves. A counterreading that takes the enjoyment seriously does not destroy the longing reading; it forces the longing reading to become more precise, perhaps by distinguishing public festivity from solitary reaching, and by asking which scenes show each. The discipline is symmetrical. A reader who can state the alternative in its best form and then say what evidence tips the balance has produced an argument that another reader can evaluate, rather than an assertion that survives only because nothing was allowed to challenge it.",
    example: "Suppose your claim is that the parties in The Great Gatsby express longing rather than pleasure. A strong counterreading would say that the parties are described as enjoyable and crowded, that music and drink and laughter are reported, and that turning all of this into longing requires treating the guests as deluded about their own experience. That is a serious objection, and it should be met rather than ignored. The next step is to examine the details. If the narration lingers on a host who stands apart while others dance, then the longing reading explains a specific detail the pleasure reading passes over. If other scenes show genuine delight that no one in the novel regrets, the pleasure reading explains something the longing reading must soften. A qualified claim, that public festivity and private reaching coexist and the narration marks the difference, is stronger than either original sentence.",
    depth: {
      definitions: "A counterreading is a competing interpretation of the same evidence. The strongest version is the most defensible form of that competitor. A straw position is a weakened version constructed for easy refutation. Qualification is a narrowing or complicating of a claim in response to evidence. Tipping evidence is the detail that discriminates between two readings.",
      mechanism: "Counterreadings improve arguments by locating the discriminating detail. When two readings account for the same passage differently, the argument advances by finding a detail that one explains better. That search also converts vague disagreement into a specific question, since the readings now differ about something checkable. Because a strong alternative forces the writer to state the claim precisely enough to be contested, the process commonly produces a narrower claim with better support, which is a gain rather than a retreat.",
      secondExample: "Imagine arguing that a novel is critical of its protagonist. A counterreading says the novel is sympathetic and the apparent criticism belongs to other characters. The discriminating detail might be a passage where narration adopts the protagonist's idiom without irony, or one where it does not. Finding two such passages and comparing them decides more than repeating the general claim, and it may show that the novel's attitude changes over time, which is a more interesting finding than either uniform verdict.",
      mistake: "The common error is to attack a weakened version of the alternative, which produces a victory that proves nothing. A second is to list alternatives at the end of a paragraph and leave the claim untouched, which is decoration rather than engagement. A third is to abandon a defensible claim as soon as any rival exists, when most texts support qualified accounts rather than single verdicts.",
      application: "Write your claim in one sentence. Write the strongest counterreading in one sentence, in language a supporter would accept. List two details each reading explains well, and find one detail that distinguishes them. Then rewrite your claim so that it accounts for the distinguishing detail, and note in a sentence what remains unresolved.",
      summary: "A counterreading is a serious competing account of the same evidence, so state its strongest form, look for the detail that discriminates, and qualify the claim if the alternative explains more.",
    },
    readings: [
      {
        title: "Purdue OWL, Writing in Literature: Building an Argument",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_in_literature_detailed_discussion/building_an_argument.html",
        note: "Read for how an argument is structured so that rival accounts can be addressed. The guidance is useful for placing a counterreading inside a paragraph rather than after it.",
      },
      {
        title: "Standard Ebooks, F. Scott Fitzgerald, The Great Gatsby",
        url: "https://standardebooks.org/ebooks/f-scott-fitzgerald/the-great-gatsby",
        note: "Open the full text and read two party scenes, noting details that support a reading of enjoyment and details that support a reading of longing. The comparison is the exercise this lesson asks for.",
      },
    ],
    visual: {
      title: "State the rival reading at full strength",
      description: "A procedure for testing a claim against the best competing account of the same evidence.",
      steps: [
        "Write your claim in one sentence",
        "Write the strongest counterreading a supporter would accept",
        "List two details your claim explains well",
        "List two details the counterreading explains well",
        "Find one detail that discriminates between them",
        "Rewrite your claim to account for that detail and note what remains open",
      ],
    },
  },
  '18': {
    explanation: "Comparison needs a shared question and meaningful differences. A list of similarities is not yet an argument about how two works answer that question. Both books have narrators, both have weather, both have chapters; none of that is analysis. The shared question supplies the purpose, and the differences supply the argument. Jane Eyre and The Great Gatsby both use retrospective narration, and the useful comparison is not that both narrators look back but how retrospective selection shapes moral judgment in each. Jane tells her own life and must decide how to present her younger self, which affects how blame is distributed. Nick tells another man's story and must decide what he is entitled to claim about motives he cannot see. The question, how does retrospection shape judgment, is answerable in both, and each answer constrains the other. The comparison must also preserve differences in position, knowledge and social vulnerability, because a narrator with nothing to lose and a narrator with everything to lose are not doing the same thing when they look back.",
    example: "A weak comparison says that Jane Eyre and The Great Gatsby are both retrospective, both use first-person narrators, and both are concerned with class. That paragraph could be written without reading either novel carefully. A comparative argument instead fixes a question: what does retrospection allow a narrator to do to the reader's judgment. In Jane Eyre, the narrator is judging her own conduct as well as other people's, and she can present a child's grievance together with an adult's understanding of it. In The Great Gatsby, the narrator is judging a friend, and the judgement must be made from a position of limited access, since much of the story reaches him as report. The shared question then yields a difference with consequences: self-retrospection can admit fault in a way that observing another person cannot, and the credibility of the account depends on that difference.",
    depth: {
      definitions: "A comparative argument is a claim about two or more works organized around a shared question. The shared question is what makes the works commensurable. A meaningful difference is a contrast that affects the answer to that question. A similarity is a resemblance, which becomes evidence only when its consequences are described. Position is the narrator's social and narrative location.",
      mechanism: "Comparison works by holding a question constant while letting the texts vary, so that differences become explanatory rather than decorative. The question provides the control, and the differences provide the variation. This structure prevents the drift into admiration of one text at the expense of another and prevents the survey of shared features that advances nothing. Meaningful differences usually involve position, access or circumstance, since those determine what a narrator, character or form can do. Similarity can also be meaningful, but only when the argument states what follows from it, which is why a similarity claim needs a consequence sentence.",
      secondExample: "Suppose two novels both end with a marriage. The shared question might be what a marriage resolves in each. In one, the marriage closes a plot about property, and in the other it certifies a moral change. The difference matters because it tells you what each novel treats as a solution, and that difference can then be checked against earlier chapters. Saying only that both novels end in marriage would be a fact; saying what the ending settles in each is an argument.",
      mistake: "The usual error is to list similarities and call the list a comparison. A second is to compare a strong reading of one text with a weak reading of the other, which guarantees the conclusion. A third is to erase differences in position, treating two narrators as equivalent because both use the first person, when one has wealth and immunity and the other has neither.",
      application: "Write the shared question as a question both texts can answer. For each text, write a two-sentence answer with page references. Then identify one difference in position, access or circumstance that explains the divergence. Finally test the comparison: could the same paragraph be written about a different pair of books? If so, the claim is too general to be an argument.",
      summary: "Comparison becomes argument when a shared question holds the two works together and differences in position, access and circumstance explain divergent answers to it.",
    },
    readings: [
      {
        title: "Standard Ebooks, Charlotte Bronte, Jane Eyre",
        url: "https://standardebooks.org/ebooks/charlotte-bronte/jane-eyre",
        note: "Open the full text and read the opening chapter and the final chapter of narration. Note how the adult narrator presents her childhood self and what she admits about her own conduct.",
      },
      {
        title: "Standard Ebooks, F. Scott Fitzgerald, The Great Gatsby",
        url: "https://standardebooks.org/ebooks/f-scott-fitzgerald/the-great-gatsby",
        note: "Open the full text and read the opening pages, where the narrator describes his own position and his father's advice. Compare what he is entitled to judge with what the later account requires him to report.",
      },
    ],
    visual: {
      title: "Hold a shared question across two texts",
      description: "A comparison frame that keeps the question constant so differences do the arguing.",
      steps: [
        "Write the shared question as a question both texts can answer",
        "Write a two-sentence answer for the first text with references",
        "Write a two-sentence answer for the second text with references",
        "Name one difference in position, access or circumstance",
        "Explain how that difference produces the divergent answers",
        "Test whether the paragraph would survive being written about a different pair",
      ],
    },
  },
  '19': {
    explanation: "A critical lens foregrounds some relations: class, gender, form or colonial power. It is a tool for questions, not permission to ignore disconfirming passages. A lens works by directing attention, so a class reading of Austen looks at property, income and marriage as economic arrangements, while a formal reading looks at irony, free indirect discourse and narrative structure. The two can cooperate, and neither replaces attention to actual sentences. The temptation a lens creates is confirmation: once you know what you expect to find, every passage can be read as more of it. The countermeasure is procedural. State the questions the lens asks before you read, then collect passages that answer yes and passages that answer no, and keep both. A lens that has never been surprised by a text has not been tested by it. The strongest readings acknowledge where the framework runs into difficulty, because those difficulties are usually where the text is doing something the framework was not designed to see.",
    example: "A class reading of Pride and Prejudice might ask who owns what, who must marry for money, and which characters can afford to be indifferent to income. Those questions produce findings: an inheritance that excludes daughters, a household whose security is contingent, and a clergyman whose living is in another man's gift. A formal reading of the same novel asks how irony and free indirect discourse distribute judgment, and it notices how the narration adopts a character's idiom. Neither reading is complete. The class reading can miss the tone of a sentence, and the formal reading can miss what the tone assumes about money. A reader who runs both questions over the same passage, and reports where each one struggles, produces something stronger than either framework alone, because the difficulty of one is often the evidence the other needs.",
    depth: {
      definitions: "A critical lens is a framework that foregrounds particular relations in a text, such as class, gender, form or colonial power. A school of criticism is a tradition of such frameworks with shared assumptions. A question is what a lens asks of a passage. A framework limit is the kind of evidence a lens tends not to notice. Disconfirming evidence is a passage that a reading cannot easily accommodate.",
      mechanism: "Lenses operate by selection. Attending to economic relations makes some details salient and others invisible, and that trade-off is the price of any framework. Because the selection is systematic, lenses generate comparable readings across texts. The risk is that systematic attention becomes circular, with the framework finding only what it asks after. Collecting both confirming and disconfirming passages interrupts the circle, and reporting framework limits converts a lens from an authority into a tool whose usefulness can be assessed.",
      secondExample: "Imagine a gender reading of a novel that asks how marriage plots distribute agency. The reading finds passages where women negotiate within constraint, and it may struggle with a scene in which a male character is powerless before an inheritance rule. Reporting that struggle is not a failure; it may show that the novel treats constraint as a structural condition rather than a gendered one in that scene. A reader who simply omitted the scene would have produced a smoother argument and a weaker one.",
      mistake: "The first error is to determine the answer before reading, so that the text becomes an illustration of the framework. The second is to use jargon as evidence, where naming a concept is treated as demonstrating its presence. The third is to treat one lens as exhaustive, which usually means never encountering a passage the framework cannot handle.",
      application: "Write three questions your chosen lens asks. Read one chapter and note every passage that answers yes and every passage that answers no or is unclear. Then write a paragraph in which the lens does its work and a second sentence naming one place the framework meets resistance. If there is no such place, choose a harder chapter.",
      summary: "A lens generates questions that must still answer to textual evidence, so state its questions in advance, keep the disconfirming passages and report where the framework meets resistance.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Critical Theory",
        url: "https://plato.stanford.edu/entries/critical-theory/",
        note: "This article explains what a critical theory is and why such theories treat ordinary explanations as something to be examined rather than accepted. Read the opening sections for the questions a critical approach asks of any text, and note that the article describes the family of approaches rather than arguing for one of them.",
      },
      {
        title: "Purdue OWL, Reading Criticism",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_in_literature_detailed_discussion/reading_criticism.html",
        note: "Read for how a specific lens formulates its questions about a text and what kinds of evidence it treats as central. Note the difference between asking its questions and assuming its answers.",
      },
    ],
    visual: {
      title: "Run a lens over one chapter",
      description: "An exercise that keeps a framework answerable by collecting confirming and disconfirming evidence together.",
      steps: [
        "Name the lens you are using",
        "Write three questions that lens asks of any passage",
        "Read one chapter and mark passages answering yes",
        "Mark passages answering no or not clearly",
        "Write a paragraph in which the lens does its work",
        "Add one sentence naming where the framework meets resistance",
      ],
    },
  },
  '20': {
    explanation: "Revision improves the fit between claims and evidence. That is the whole purpose, and it is worth stating plainly because revision is often taught as polishing. Polishing makes sentences smoother; revision makes them answerable. Three moves do most of the work. Replace unsupported universals with precise scope, so that a claim about one narrator's handling of rumour stops being a claim about every sentence he utters. Address a counterexample directly, naming the passage that resists your reading and saying what follows from it. Explain what remains unresolved, since a reading that claims total explanation is usually hiding its costs. The example from the lesson shows the improvement in miniature: an absolute claim about a narrator becomes a claim about a specific practice, and the narrower sentence is both more accurate and more testable. Qualification is not hedging when the evidence supports a narrower conclusion. Hedging weakens a claim that the evidence could support; qualification strengthens a claim by matching it to what the passages actually establish.",
    example: "Consider the sentence that a narrator always lies, and its revision into a claim that his presentation of party rumour requires readers to distinguish reporting from verification. The first sentence is unfalsifiable in practice, because a single accurate sentence would refute it and the reader has no reason to trust the person making the absolute claim. The revision names a practice, locates it in a kind of material, and states a consequence for readers. It can be tested against the chapter, extended to other passages, and qualified further if some rumours turn out to be verified inside the novel. A reader can disagree with it productively, by arguing that the narration marks rumour clearly enough that no confusion arises. That is what a testable claim looks like, and it is what revision is for.",
    depth: {
      definitions: "Revision is substantive change to a claim or its support, as distinct from surface editing. Scope is how much a claim covers. An unsupported universal is a claim using always or never without evidence covering all cases. A counterexample is a passage that resists the claim. An unresolved remainder is what a reading acknowledges it has not explained.",
      mechanism: "Revision works by comparison against evidence. A universal claim fails when any passage contradicts it, so widening evidence makes such claims expensive. A scoped claim survives contradiction by limiting itself to the passages it can account for. Naming a counterexample also reveals the shape of the real finding, since the exceptions usually indicate that the text is doing something more specific than the original sentence allowed. Explaining a remainder prevents a reading from overstating its reach and gives the next reader something to build on.",
      secondExample: "Imagine a paragraph claiming that a novel never allows its heroine to speak directly about money. A counterexample appears in a later chapter where she names a sum in conversation. The revision might say that the narration rarely reports her discussing money with her family, and that the one direct instance is marked as a breach of decorum. The new sentence is narrower, supported, and it explains the exception rather than ignoring it, which is a better outcome than either the original claim or a retreat to the topic word.",
      mistake: "The usual error is to answer a counterexample by deleting the claim, which loses a finding that may have been nearly right. The related error is polishing prose while leaving an absolute claim untouched, so that a fluent paragraph still asserts more than the evidence supports. A third is defensive vagueness, adding words such as somewhat and arguably until the claim no longer says anything.",
      application: "Take your most confident sentence and underline every universal word. Find one passage that resists it. Rewrite the sentence with a scope that survives that passage, then add a sentence naming what your revised claim does not explain. Read both versions aloud and keep the one a reader could argue with.",
      summary: "Revision matches claims to evidence by replacing universals with precise scope, addressing a counterexample directly and stating plainly what the reading leaves unresolved.",
    },
    readings: [
      {
        title: "University of North Carolina Writing Center, Evidence",
        url: "https://writingcenter.unc.edu/tips-and-tools/evidence/",
        note: "Read the page for how evidence must be interpreted and how much support a claim needs. It is the practical companion to matching a claim's scope to the passages behind it.",
      },
      {
        title: "Purdue OWL, Writing in Literature: Building an Argument",
        url: "https://owl.purdue.edu/owl/subject_specific_writing/writing_in_literature/writing_in_literature_detailed_discussion/building_an_argument.html",
        note: "Read for how a textual argument is built from claims and support. Use it to test whether a qualified sentence still makes an argument rather than dissolving into hesitation.",
      },
    ],
    visual: {
      title: "Revise a universal into a testable claim",
      description: "A short sequence that narrows an overreaching sentence without emptying it of content.",
      steps: [
        "Underline every universal word in your most confident sentence",
        "Find one passage that resists the sentence",
        "Rewrite with a scope that survives that passage",
        "Name what the revised claim does not explain",
        "Check that a reader could still disagree with it",
        "Keep the version that stays arguable rather than the one that merely sounds smooth",
      ],
    },
  },
};
