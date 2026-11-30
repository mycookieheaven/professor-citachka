import type {ProfessorTip} from '../lesson-extras';

/**
 * Professor Citachka notes for Literature, second half of the course.
 *
 * Keyed by lesson id alone, because the subject is the file. Each note is written
 * against the lesson's own rule, worked example, distractor or correction, so a
 * note can only be true of the lesson it sits in.
 */
export const subject = 'literature';

export const tips: Record<string, ProfessorTip[]> = {
  '41': [
    {
      kind: 'key',
      text: 'Lettering the line-endings of Milton\'s sonnet XVI gives A B B A A B B A for the octave and C D E C D E for the sestet, so the rhyme announces the turn at line nine before anyone has paraphrased the argument.',
    },
    {
      kind: 'fun',
      text: 'In this sonnet the reply to the blind speaker\'s complaint comes from a virtue: \'patience\' is capitalised and given the verbs, which is why \'They also serve who only stand and waite\' reads as an answer rather than as resignation.',
    },
    {
      kind: 'relevance',
      text: 'Every fixed form you meet later, a villanelle, a sestina, a ghazal, works the same way: the constraint forces a choice, and the choice can be read. Describe the scheme before you decide what the poem means.',
    },
    {
      kind: 'warning',
      text: 'Watch for the summary that adds, as an afterthought, that the poem happens to be a sonnet, as though the two facts lived in different rooms. Rewrite both halves as one continuous voice, and see whether question and answer collapse together.',
    },
  ],
  '42': [
    {
      kind: 'key',
      text: 'Responsibility needs a rival path. Banquo hears the same prophecy, reads it as a warning and is not moved to murder, so the witches\' words are shown inside the play to be resistible.',
    },
    {
      kind: 'fun',
      text: 'Macbeth\'s first response to the prophecy is patience: \'If chance will have me king, why, chance may crown me, / Without my stir.\' Duncan\'s naming of Malcolm as Prince of Cumberland is the plot\'s move that makes waiting impossible.',
    },
    {
      kind: 'relevance',
      text: 'Separating suggestion, pressure and choice is the same analysis a tribunal performs, and the question it asks is always this one: what alternative was visible to the person at the moment of acting?',
    },
    {
      kind: 'warning',
      text: 'Calling Macbeth \'too ambitious\' and stopping there turns the prophecy into a trap and the character into a type. Ask instead what he could have done otherwise, at which moment, and on what evidence in the scene.',
    },
  ],
  '43': [
    {
      kind: 'key',
      text: 'Comedy runs a sequence: a confusion is manufactured, an obstruction is exposed, a community is corrected and then renewed. Twelfth Night shows the bill, since Olivia says of Malvolio, \'He hath been most notoriously abus\'d.\'',
    },
    {
      kind: 'fun',
      text: 'Malvolio reads one line as addressed to himself, \'Some are born great, some achieve greatness, and some have greatness thrust upon \'em\', and he supplies the whole conclusion before he has any evidence at all.',
    },
    {
      kind: 'warning',
      text: 'Misreading the letter is the trick\'s mechanism, and it is not evidence that the punishment was deserved. What exceeds the joke is the change of scale, from a letter to confinement in a dark room and a mock exorcism.',
    },
    {
      kind: 'relevance',
      text: 'When a group prank escalates past what the joke required, the test is the one this play stages: distinguish the device\'s purpose from what the device became, and notice who is still on stage at the end.',
    },
  ],
  '44': [
    {
      kind: 'key',
      text: 'Familiarity is the point of the uncanny. That sinister building stands on an ordinary shopping street with \'an air of invitation\', so the horror comes from what the description withholds rather than from anything supernatural.',
    },
    {
      kind: 'fun',
      text: 'Enfield cannot say what is wrong with Hyde: \'He must be deformed somewhere; he gives a strong feeling of deformity, although I couldn\'t specify the point.\' The failure of the description is the effect, not a flaw in it.',
    },
    {
      kind: 'warning',
      text: 'Do not convert a character\'s judgement into a fact about the fictional world. \'Down-right detestable\' is Enfield\'s reaction, and a witness in this novella could report a fog and a door but not the meaning he attaches to them.',
    },
  ],
  '45': [
    {
      kind: 'key',
      text: 'Unreliability is a diagnosis with criteria, and the strongest here is inference outrunning evidence: the governess moves from Mrs Grose\'s remark that Quint was \'much too free\' to a claim about what a dead woman wished.',
    },
    {
      kind: 'fun',
      text: 'Douglas warns the company that \'the story won\'t tell ... not in any literal, vulgar way\', and nobody can supply the governess\'s name. The frame installs the doubt before a single figure has been seen.',
    },
    {
      kind: 'warning',
      text: 'Heightened vocabulary shows intensity of feeling; it does not show that a conclusion has outrun its grounds. A refusal to corroborate, \'I won\'t tell tales\', neither confirms nor refutes the account either.',
    },
    {
      kind: 'relevance',
      text: 'Testimony in a hearing or a news report is sifted the same way: statements checked against one another, inferences checked against what they rest on, and the strength of each check stated honestly.',
    },
  ],
  '46': [
    {
      kind: 'key',
      text: 'Realism locates moral significance in ordinary particulars. Eliot\'s narrator apologises for a hero who was \'palpably and unmistakably commonplace\' and then argues that attention to such a life is what the form is for.',
    },
    {
      kind: 'fun',
      text: 'An apology turns into a census argument: \'At least eighty out of a hundred of your adult male fellow-Britons returned in the last census are neither extraordinarily silly, nor extraordinarily wicked, nor extraordinarily wise.\'',
    },
    {
      kind: 'warning',
      text: 'Not every object is a symbol. The snow in the burial scene is snow until a contrast or a recurrence earns it meaning, so ask what a detail reveals about a person rather than what mood it manufactures.',
    },
    {
      kind: 'relevance',
      text: 'Eliot\'s claim that the artist\'s greatest benefit is the extension of our sympathies is the argument still made for reading fiction at all, and it explains why the form prefers one life to a statistic.',
    },
  ],
  '47': [
    {
      kind: 'key',
      text: 'An arc claim needs a capacity exercised under pressure. Jane\'s growth shows in her refusing Rochester and later St John Rivers on reasons she states aloud, and each refusal visibly costs her something.',
    },
    {
      kind: 'fun',
      text: 'Jane\'s first question, \'Why could I never please?\', names the problem the novel then spends its length answering, which is one reason its retrospective narrator makes the arc so legible.',
    },
    {
      kind: 'warning',
      text: 'Moving a character from Gateshead to Lowood to Thornfield is sequence, not growth. Settings can change without the self changing, so name the scene in which the capacity is tested.',
    },
    {
      kind: 'relevance',
      text: 'Interviews and personal statements ask for an arc claim, and the checkable version is always this one: a capacity, a test, a cost, and a settlement a reader can point at in the evidence.',
    },
  ],
  '48': [
    {
      kind: 'key',
      text: 'Internal contradiction does the work here: the proposal claims to aim at relieving the poor, yet its arithmetic, \'the mother will have eight shillings neat profit\', multiplies the harm. That incoherence identifies the persona.',
    },
    {
      kind: 'fun',
      text: 'Swift never breaks character. Nothing in the pamphlet announces a joke, so a reader has to reconstruct the norm that makes the proposal outrageous, which is why the piece is still taken at face value.',
    },
    {
      kind: 'warning',
      text: 'Exaggeration alone does not prove irony, since a reformer can exaggerate in earnest. Look for a contradiction between the stated aim and the means, together with the removal of the speaker\'s own interest.',
    },
  ],
  '49': [
    {
      kind: 'key',
      text: 'A comparison becomes an argument when one claim covers both texts. Here it is that a respectable house conceals a life and offers an explanation that is true but useless, such as \'Some of the servants, very likely ... perhaps Grace Poole.\'',
    },
    {
      kind: 'fun',
      text: 'Both thresholds are described by what they lack: Jane finds \'two rows of small black doors all shut\' in a dim corridor, and the Jekyll door has \'neither bell nor knocker\'. The shared detail makes the difference in blame visible.',
    },
    {
      kind: 'warning',
      text: 'Two short essays joined by a connective is juxtaposition, not comparison. Check that every paragraph contains both texts, and that the claim you make could be defeated by something in one of them.',
    },
  ],
  '50': [
    {
      kind: 'key',
      text: 'A thesis predicts something. Naming a claim, a place in the text and a rival reading, as the Macbeth sentence does with Act 1 and the soliloquies, is a position; \'responsibility in Macbeth\' is only a topic.',
    },
    {
      kind: 'warning',
      text: '\'Some might say Macbeth was fated, but I think he chose\' costs nothing and cites nothing. A real counterargument gives the rival its best evidence, says what follows if it is right, answers it, and concedes what it gets right.',
    },
    {
      kind: 'relevance',
      text: 'Memos and reviews improve by the same four moves: state the rival at full strength, locate your evidence, answer it, and concede. An objection nobody could have made is a paragraph spent for nothing.',
    },
    {
      kind: 'fun',
      text: 'Every paragraph needs a warrant, and that is where most essays thin out: a quotation followed by a generalisation leaves the inference unstated, so a reader cannot tell whether the evidence supports the claim.',
    },
  ],
  '51': [
    {
      kind: 'key',
      text: 'Narrative speed is a ratio, not a length. Chapter I of Persuasion covers a baronetcy, a marriage, a death, three daughters and a creeping debt as summary, and its only direct speech arrives late: \'Can we retrench?\'',
    },
    {
      kind: 'fun',
      text: 'Sir Walter\'s only book, taken up \'for his own amusement\', is the Baronetage. A single volume establishes his character, his class, his leisure and the debt that structures the opening of the novel.',
    },
    {
      kind: 'warning',
      text: 'A compressed passage is not a scene the author was too hurried to write. Summary installs the conditions a later scene will test, so ask what the compression makes possible before judging it thin.',
    },
    {
      kind: 'relevance',
      text: 'Film and journalism set the same dial, and a montage of a decade followed by five minutes in one room tells you where the account believes its argument lives.',
    },
  ],
  '52': [
    {
      kind: 'key',
      text: 'An ellipsis is a hole in story time and a pause stops the clock altogether. In \'The Dead\' the goodbyes are scene, the cab ride is ellipsis, and the closing paragraph dwells in a pause.',
    },
    {
      kind: 'fun',
      text: '\'Araby\' ends on a boy standing still rather than on an event: \'Gazing up into the darkness I saw myself as a creature driven and derided by vanity.\' The story\'s turn is a moment in which nothing is done.',
    },
    {
      kind: 'warning',
      text: 'Do not treat a gap as the author failing to write the missing scene, or a pause as decoration to be skipped. Both are choosable, and both carry a judgement about what cannot be told.',
    },
    {
      kind: 'relevance',
      text: 'Editors cut for the same reason. What a report omits, a funeral here, an explanation there, shapes the reader as much as what it chose to include.',
    },
  ],
  '53': [
    {
      kind: 'key',
      text: 'Poe\'s review of Hawthorne argues that unity of effect \'cannot be thoroughly preserved in productions whose perusal cannot be completed at one sitting\', which is a claim about conditions of reading rather than about quality.',
    },
    {
      kind: 'fun',
      text: '\'Wakefield\' compresses twenty years of self exile into a sentence: the husband takes lodgings in the next street and, \'without the shadow of a reason for such self-banishment, dwelt upwards of twenty years\'. Poe singled out this story.',
    },
    {
      kind: 'warning',
      text: 'Poe\'s polemic is a preference argued in a particular marketplace, not a rule that short beats long. Test the theory on the tales he praises instead of repeating his standing.',
    },
  ],
  '54': [
    {
      kind: 'key',
      text: 'Essais means attempts, and the name is the method: Montaigne tries a proposition in public and reports how it went, so the visible route matters as much as the conclusion, \'The soul that has no established aim loses itself.\'',
    },
    {
      kind: 'fun',
      text: 'The evidence in \'Of Idleness\' is a simile about untilled fields and a deliberately strange claim about women who conceive nothing producing formless flesh. Persuasion here works by recognition rather than by proof.',
    },
    {
      kind: 'warning',
      text: 'Treating the essay as a folder for a thesis, three points and a conclusion turns Montaigne\'s self description into padding. The digressions are the form\'s point, not a failure of focus.',
    },
    {
      kind: 'relevance',
      text: 'Personal essays and opinion columns inherit this shape: a mind testing a claim on itself, with the writer\'s own conduct offered as the instance under discussion.',
    },
  ],
  '55': [
    {
      kind: 'key',
      text: 'A dated record knows only its own present. Everything later is invisible and everything elsewhere arrives late, which is why Dracula has to explain in a prefatory note how the papers \'have been placed in sequence\'.',
    },
    {
      kind: 'fun',
      text: 'Defoe\'s Journal of the Plague Year claims to be \'Written by a CITIZEN who continued all the while in London\' and is a retrospective fiction, so its frame is part of the evidence rather than packaging.',
    },
    {
      kind: 'warning',
      text: 'A diary voice is not the author\'s voice. Harker\'s opinions are Stoker\'s construction for the page, and reading Pepys\'s entries as plain autobiography mistakes a literary form for a person.',
    },
    {
      kind: 'relevance',
      text: 'Group chats, email threads and case files produce the same effect: a reader can assemble more than any single writer knew, and knowing who saw what from where is the whole skill.',
    },
  ],
  '56': [
    {
      kind: 'key',
      text: 'Butler renders one Greek epithet as \'ingenious\' while Pope expands it into \'wisdom\'s various arts\'. Each is an interpretation that can be tested against the rest of the poem, not a lapse in either translator.',
    },
    {
      kind: 'fun',
      text: 'Pope opens on the man, \'The man for wisdom\'s various arts renown\'d\', while Butler opens on the verb of address, \'Tell me, O Muse\'. The poem\'s first emphasis is a decision each translator had to make.',
    },
    {
      kind: 'warning',
      text: 'Word count is no measure of fidelity, since languages differ in how much grammar one word carries. Asking whether a version sounds like the original is a judgement nobody without the source can make.',
    },
    {
      kind: 'relevance',
      text: 'Arnold\'s question in On Translating Homer, in what faithfulness consists, is asked of every translation, of a treaty, a contract or a poem, and the answer always involves a stated loss.',
    },
  ],
  '57': [
    {
      kind: 'key',
      text: 'Moving from stage to page costs the enactment. The Lambs convert Macbeth\'s \'Methought I heard a voice cry\' into reported speech, so an audience that heard a man talking to himself becomes a reader who must be told.',
    },
    {
      kind: 'fun',
      text: 'The Lambs state the loss in their own preface: transplanted from its \'natural soil and wild poetic garden\', Shakespeare\'s language \'must want much of its native beauty.\' An adaptation that names its cost is easier to assess.',
    },
    {
      kind: 'warning',
      text: 'Grading an adaptation by counting what it omits cannot separate design from accident. Ask what the new medium had to add, attribution here and explanation there, and whether the stated aim justified it.',
    },
    {
      kind: 'relevance',
      text: 'Every film of a novel and every summary handed to you at work is an adaptation, and the question is the same: what could not travel, and what was supplied in its place.',
    },
  ],
  '58': [
    {
      kind: 'key',
      text: 'Review, scholarship, criticism and appreciation answer to different standards. A review may rest on a single reading because its audience wants a verdict before Thursday; scholarship must show provenance.',
    },
    {
      kind: 'fun',
      text: 'Poe closes his review of Hawthorne by admitting the form\'s limit, that the limits of his Magazine will not permit him to pay Hawthorne the full tribute of commendation. The constraint is printed inside the review.',
    },
    {
      kind: 'warning',
      text: 'Quoting a review as proof of what a novel means moves a timely verdict into the register of evidence. Citing it as a voice in the debate is legitimate; citing it as a demonstration is not.',
    },
    {
      kind: 'relevance',
      text: 'A product review, a peer reviewed paper and a feature article carry different authority, and the commonest public error is treating one of them as though it were another.',
    },
  ],
  '59': [
    {
      kind: 'key',
      text: 'A symbol earns its place by recurrence, acknowledgment and contrast. Ishmael builds the dread of white by accumulation and then refuses to close it, since whiteness is \'the very veil of the Christian\'s Deity\' and also the intensifier of appalling things.',
    },
    {
      kind: 'fun',
      text: 'Ishmael assembles the polar bear, the shark, the albatross and the pallor of death, then states the puzzle instead of the answer: \'not yet have we solved the incantation of this whiteness.\' The chapter models an honest symbol.',
    },
    {
      kind: 'warning',
      text: 'Symbolic over reach assigns meaning to every detail and replaces the text\'s evidence with the reader\'s ingenuity. Ask whether the association returns across separated scenes, and whether any passage resists it.',
    },
    {
      kind: 'relevance',
      text: 'Advertising and political speech trade on built associations, and the test is the same one this chapter performs: is the meaning produced repeatedly by the material, or imported by the viewer?',
    },
  ],
  '60': [
    {
      kind: 'key',
      text: 'The two strongest readings of \'The Yellow Wallpaper\' collide in the same final pages: \'I\'ve got out at last\' sits beside \'I am securely fastened now by my well-hidden rope\'. A reading must answer for its own best quotation\'s neighbours.',
    },
    {
      kind: 'fun',
      text: 'The narrator\'s objection to her treatment is stated early and plainly, \'Personally, I disagree with their ideas\', which is why a reading of the story as simple illness has to explain the cause the text names.',
    },
    {
      kind: 'warning',
      text: 'An objection stated weakly proves nothing. \'Some readers think she is simply mad, but\' costs nothing; give the rival its best quotation and then answer it with evidence a reader can locate.',
    },
    {
      kind: 'relevance',
      text: 'Policy debates take the same shape: state the strongest case against your position, concede what it gets right, and say what evidence would change your mind.',
    },
  ],
  '61': [
    {
      kind: 'key',
      text: 'One word changes the grammar of the stanza. \'And mark in every face I meet\' makes the walker the subject of his own reading, while the later reprint\'s \'A mark\' turns the line into a noun phrase and withdraws him from the act.',
    },
    {
      kind: 'fun',
      text: 'Printed apostrophes in \'charter\'d\', \'thro\'\' and \'mind-forg\'d\' are instructions to elide, holding the first three lines at eight syllables. In this poem punctuation is performance, not decoration.',
    },
    {
      kind: 'warning',
      text: 'Do not settle a variant by age alone. Name both witnesses, show what the difference changes in the sentence, and say what further evidence would reverse your reading.',
    },
    {
      kind: 'relevance',
      text: 'Editing decisions in a newspaper or a contract work the same way: a spelling change that looks cosmetic can alter who is doing what to whom.',
    },
  ],
  '62': [
    {
      kind: 'key',
      text: 'Milton\'s first sentence has no main verb until \'Sing\' in line six. Six line ends tell the ear to stop where the syntax has not finished, and that disagreement between the two units is the enjambment.',
    },
    {
      kind: 'fun',
      text: 'In the note on \'The Verse\' Milton claims his music \'consists only in apt Numbers, fit quantity of Syllables, and the sense variously drawn out from one Verse into another\'. He theorised his own line in print, against rhyme.',
    },
    {
      kind: 'warning',
      text: '\'Milton\'s enjambment imitates natural speech\' fails twice over: he defends his measure as an art recovered from Homer and Virgil, and a suspension of six lines is longer than any unit of speech.',
    },
    {
      kind: 'relevance',
      text: 'Free verse and prose poetry inherit the argument, and so does any writer who breaks a sentence across two slides or two billboards: the break decides where the reader breathes.',
    },
  ],
  '63': [
    {
      kind: 'key',
      text: 'A conceit organises a passage rather than decorating a line. The compasses work because they have exactly two parts with different motions, so the fixed foot is what makes the travelling foot\'s circle close.',
    },
    {
      kind: 'fun',
      text: 'Johnson objected in the Life of Cowley to wit that is \'a kind of discordia concors\', a combination of dissimilar images. The compasses are the standard example of the figure he was describing, which is why the two are set side by side.',
    },
    {
      kind: 'warning',
      text: 'Try substituting the image. Replace the compasses with a lighthouse and ask whether the poem still proves that constancy completes a circle; if it does not, the figure was doing argumentative work rather than ornament.',
    },
  ],
  '64': [
    {
      kind: 'key',
      text: 'Sprung rhythm counts stresses, not syllables. A foot carries one stress and between one and four syllables, so \'shook foil\' sits inside a line whose syllable count tells you almost nothing about its beat.',
    },
    {
      kind: 'fun',
      text: 'Hopkins\'s own Preface claims sprung rhythm \'is the most natural of things\' and calls it the rhythm of common speech, a case few readers would make for \'Generations have trod, have trod, have trod\'.',
    },
    {
      kind: 'warning',
      text: 'Scanning these lines by syllables produces the wrong count and then the false verdict that the metre is free. Count stresses instead, and check whether four or five of them recur.',
    },
    {
      kind: 'relevance',
      text: 'Any performance text, a speech or a song lyric, is built the same way: the beat is carried by stresses, and a syllable count will not tell you where the emphasis lands.',
    },
  ],
  '65': [
    {
      kind: 'key',
      text: 'In both witnesses checked, the closing quotation mark falls after \'truth beauty,\' so \'that is all / Ye know on earth, and all ye need to know\' sits outside the urn\'s reported speech. Who speaks it has to be argued.',
    },
    {
      kind: 'fun',
      text: 'The ode\'s first stanza is almost entirely questions, and its praises of permanence double as complaints: the figures cannot age because they cannot finish anything.',
    },
    {
      kind: 'warning',
      text: 'Inherited summaries say the urn delivers the last two lines as its message, but that cannot be produced from punctuation which does not enclose them. Give the marks their true state first, then argue.',
    },
    {
      kind: 'relevance',
      text: 'Quotation marks carry legal and journalistic weight, and mistaking reported speech for the writer\'s own voice is the same error in a news report as in a poem.',
    },
  ],
  '66': [
    {
      kind: 'key',
      text: 'Ground of comparison here is unusually clean: one occasion, one form, one subject, one length. Shelley encloses the scene in a traveller\'s report, while Smith narrates directly and then turns the moral on London.',
    },
    {
      kind: 'fun',
      text: 'Shelley\'s sonnet was printed in The Examiner and signed \'Glirastes\'. Smith\'s sonnet on the same subject appeared in the same magazine a month later and closes by imagining a hunter among the ruins of London.',
    },
    {
      kind: 'warning',
      text: '\'Both poems are about the transience of power\' names a shared topic and predicts nothing. A ground must state the respect in which the works resemble each other and the respect in which they diverge.',
    },
  ],
  '67': [
    {
      kind: 'key',
      text: 'Johnson\'s objection to \'Lycidas\' rests on a criterion, that elegy must express real passion, and \'Where there is leisure for fiction, there is little grief\' applies it. A criterion can be contested; praise of the poem cannot answer it.',
    },
    {
      kind: 'fun',
      text: 'Peacock, himself a poet, called the modern poet \'a semi-barbarian in a civilized community\' and said the march of his intellect is like that of a crab, backward. The attack came from inside the tradition.',
    },
    {
      kind: 'warning',
      text: 'Answering an adverse case by praising the work harder meets no premise at all. Name the criterion being applied, and then dispute either the standard or its application to this poem.',
    },
    {
      kind: 'relevance',
      text: 'Reviews of your own work use the same three mechanisms: a new standard under which you fail, a re-description of your virtues as vices, or a prediction about your future.',
    },
  ],
  '68': [
    {
      kind: 'key',
      text: 'Shelley changes the terms rather than the verdict: poetry \'may be defined to be the expression of the imagination\', so Peacock\'s evidence about the shrinking audience for verse becomes a fact about one medium.',
    },
    {
      kind: 'fun',
      text: '\'Poets are the unacknowledged legislators of the world\' is the essay\'s most quoted sentence and its least argued. The load bearing claim is the distinction between reason and imagination, with reason as the instrument.',
    },
    {
      kind: 'warning',
      text: 'Treating the Defence as the correct answer to Peacock closes a question of value with one eloquent document. Ask what Shelley conceded, and what his peroration asserts without argument.',
    },
    {
      kind: 'relevance',
      text: 'Redefining a disputed term is a move you meet in policy disputes constantly, and its cost is the same: the argument can turn verbal, so the senses must be fixed before evidence is weighed.',
    },
  ],
  '69': [
    {
      kind: 'key',
      text: 'Coleridge objects first to \'an equivocation in the use of the word real\', because \'real language\' can mean common speech, actual rustic diction, or language true to feeling, and each sense needs different evidence.',
    },
    {
      kind: 'fun',
      text: 'Coleridge\'s own summary argues that the best parts of language are \'the product of philosophers, not of clowns or shepherds\', and that Milton\'s diction is closer to real life than a cottager\'s.',
    },
    {
      kind: 'warning',
      text: 'A dispute about method is not a dispute about quality. Coleridge concedes much of Wordsworth\'s practice while denying his theory of diction, so siding with the objection does not mean thinking less of the poems.',
    },
    {
      kind: 'relevance',
      text: 'Definitional disputes in law, medicine and engineering have this shape: until the sense of the key term is fixed, the same example can confirm one reading and refute another.',
    },
  ],
  '70': [
    {
      kind: 'key',
      text: 'Five components make the rubric: a thesis that names the respect compared, attributed quotations, the strongest objection, a concession, and a falsification clause. Each one closes a route of escape.',
    },
    {
      kind: 'fun',
      text: 'Coleridge supplies both the definition and the warning in chapter XIV: a poem proposes \'pleasure, not truth\' as its immediate object, and controversy arises when disputants attach different meanings to the same word.',
    },
    {
      kind: 'warning',
      text: '\'Both poems explore the transience of earthly power with rich imagery\' cannot be false, and a claim nothing could refute is a description. Rewrite until you can name the evidence that would make you withdraw.',
    },
    {
      kind: 'relevance',
      text: 'A falsification clause is what a good forecast or safety case also supplies: an imaginable finding, and a statement of what would follow from it.',
    },
  ],
  '71': [
    {
      kind: 'key',
      text: '\'Nothing can please many, and please long, but just representations of general nature\' uses \'but\' to mean \'except\', so the sentence sets durability of pleasure as a test that excludes most writing rather than praising generality.',
    },
    {
      kind: 'fun',
      text: '\'Shakespeare is above all writers, at least above all modern writers, the poet of nature\' inserts a concession inside a superlative. Johnson rarely asserts without marking a limit, and the limit is what makes the praise usable.',
    },
    {
      kind: 'warning',
      text: 'Paraphrasing \'there is always an appeal open from criticism to nature\' as \'critics should relax\' keeps the tone and discards the argument, which is a hierarchy in which the rules are provisional and the standard final.',
    },
    {
      kind: 'relevance',
      text: 'Reading the grammar of a judgement is how you tell a measured assessment from a slogan, in a referee report as much as in eighteenth century prose.',
    },
  ],
  '72': [
    {
      kind: 'key',
      text: '\'Candid but rational\' looks like two virtues, and the second governs: Gibbon tells the reader in advance what kind of explanation will count, then supplies one in which the faith has \'insinuated itself\' into the minds of men.',
    },
    {
      kind: 'fun',
      text: 'The chapter\'s long sentence ends a story about humility by saying the faith \'erected the triumphant banner of the Cross on the ruins of the Capitol\'. The vocabulary of military conquest is where the irony lives.',
    },
    {
      kind: 'warning',
      text: 'Read the paragraph, not the sentence. Granting providence as \'an obvious but satisfactory answer\' and then redirecting the enquiry is a withdrawal, and \'obvious\' is the tell.',
    },
    {
      kind: 'relevance',
      text: 'Concessive \'but\' that grants and then quietly removes is standard in political speech, and hearing it there is the same skill applied to a press statement.',
    },
  ],
  '73': [
    {
      kind: 'key',
      text: '\'Summer soldier\' and \'sunshine patriot\' are definitions in miniature: each invents a class of unreliable patriot, and once the category exists a reader can ask whether it fits them and their neighbours.',
    },
    {
      kind: 'fun',
      text: 'The pamphlet puts a theory of value in the middle of a battle report: \'What we obtain too cheap, we esteem too lightly: it is dearness only that gives every thing its value.\' That maxim is the argument the piece needs.',
    },
    {
      kind: 'warning',
      text: 'Calling \'summer soldier\' emotive language names the effect and skips the operation, which is categorisation. The same holds for the price maxim, which looks like feeling about hardship and is an argument about value.',
    },
    {
      kind: 'relevance',
      text: 'Political slogans are built this way: a compound noun invents a category, and categories can be applied by listeners to themselves and to the people around them.',
    },
  ],
  '74': [
    {
      kind: 'key',
      text: '\'On Going a Journey\' is a periodical performance: it appeared as the first number of a magazine series, and its most intimate sentence, \'never less alone than when alone\', is an Englished classical sententia.',
    },
    {
      kind: 'fun',
      text: 'The essay\'s solitude is assembled from other people\'s sentences, with verse from Bloomfield, Cowper and Milton appearing inside a piece that claims to prefer nature to company.',
    },
    {
      kind: 'warning',
      text: 'Neither extreme holds: the voice is not autobiography, and because it is constructed it is not therefore insincere. A persona can be sincere and still be made for a slot in a magazine.',
    },
    {
      kind: 'relevance',
      text: 'Columns, newsletters and social posts all present a constructed \'I\', and the consistency of that voice is an artistic effect rather than a report of the writer\'s habits.',
    },
  ],
  '75': [
    {
      kind: 'key',
      text: 'Manager here is a device, not a man. Third person gives him the authority of a role, first person in \'I take it\' makes him a participant, and second person places the reader in a box looking at the same show.',
    },
    {
      kind: 'fun',
      text: 'The parenthesis \'quacks (OTHER quacks, plague take them!)\' is the first crack in the managerial voice: a manager who says \'other quacks\' has admitted what he is.',
    },
    {
      kind: 'warning',
      text: 'Dropping \'Before the Curtain\' as a delay breaks a device the final chapter closes, since the address to children at the end depends on an audience having been constituted at the start.',
    },
    {
      kind: 'relevance',
      text: 'Frames do this work outside fiction too: the presenter who walks on before the film, the disclaimer at the head of a report, the host who sets the terms of a debate.',
    },
  ],
  '76': [
    {
      kind: 'key',
      text: 'Three fragments open the chapter, London, Michaelmas term, implacable November weather, and no character. \'Implacable\' belongs to an enemy, so the weather is introduced as an adversary before anything happens.',
    },
    {
      kind: 'fun',
      text: 'A Megalosaurus \'forty feet long or so\' might be met waddling up Holborn Hill, and the mud is \'accumulating at compound interest\'. Geological time and financial time are placed in one London street.',
    },
    {
      kind: 'warning',
      text: 'Citing \'Fog everywhere\' as proof that fog stands for Chancery confuses extent with meaning. The anaphora establishes pervasiveness, and the identification needs the paragraph\'s contraction onto Lincoln\'s Inn Hall.',
    },
    {
      kind: 'relevance',
      text: 'Reports and documentaries describe institutions with the same technique, piling detail from different domains until the arrangement itself becomes the argument.',
    },
  ],
  '77': [
    {
      kind: 'key',
      text: 'Events in this chapter are inferences. Isabel forms a hypothesis, tests it against remembered detail and revises it, so summarising the chapter as \'she thinks about her marriage\' drops the sequence that constitutes it.',
    },
    {
      kind: 'fun',
      text: 'James begins after the event it reports, in the past perfect: \'She had answered nothing because his words had put the situation before her and she was absorbed in looking at it.\' The reader enters a mind already occupied.',
    },
    {
      kind: 'warning',
      text: 'Both impatient and credulous readings fail. Nothing happens mistakes incident for event, and treating the sentences as simply Isabel\'s thoughts ignores the narrator who frames and times them.',
    },
    {
      kind: 'relevance',
      text: 'Deliberation in a meeting or a report is also an action, and its quality shows in whether hypotheses get tested and revised or merely stated and kept.',
    },
  ],
  '78': [
    {
      kind: 'key',
      text: 'Four moves drain the final sentence of agency: \'Justice\' in quotation marks, the passive \'was done\', the periphrasis \'President of the Immortals\', and \'sport\', which makes a killing a game. Nobody acts and everything is fated.',
    },
    {
      kind: 'fun',
      text: 'The execution reaches the reader through watchers: \'Their eyes were riveted on it. A few minutes after the hour had struck something moved slowly up the staff ... It was a black flag.\' The death is never shown.',
    },
    {
      kind: 'warning',
      text: 'Lifting \'President of the Immortals\' out of the sentence and calling it Hardy\'s creed turns a novel into a treatise. The tag \'in AEschylean phrase\' tells you what kind of sentence it is.',
    },
    {
      kind: 'relevance',
      text: 'Passive voice and anonymous periphrasis do the same work in official statements today, and asking who is grammatically absent is the fastest way to find what is being avoided.',
    },
  ],
  '79': [
    {
      kind: 'key',
      text: 'Arnold\'s rule names a disposition, not a procedure. \'A free play of the mind on all subjects\' supplies no test for telling a disinterested reading from an interested one that claims to be disinterested.',
    },
    {
      kind: 'fun',
      text: 'Arnold notes that the word curiosity, which names the disinterested love of free enquiry in other languages, has no English sense but a rather bad and disparaging one, and he is defending exactly that appetite.',
    },
    {
      kind: 'warning',
      text: 'Nothing in the rule forbids political subjects, since Arnold praises Burke for saturating politics with thought. What it forbids is assessing a work by its practical consequences.',
    },
    {
      kind: 'relevance',
      text: 'Any institution defending research with no immediate use makes Arnold\'s case, and its weakness is the same: a norm without a procedure cannot settle a dispute between two claimants.',
    },
  ],
  '80': [
    {
      kind: 'key',
      text: 'Count before you interpret. \'Dickens\'s style is dense\' cannot be tested, while \'in the first chapter of Bleak House eleven clauses open with the word Fog\' is a fact that an argument can connect to an effect.',
    },
    {
      kind: 'fun',
      text: 'Prose hides its formal facts in a way verse does not, so the reader has to construct them: sentence length, subordinate clauses, repeated openings, and the domains the metaphors are drawn from.',
    },
    {
      kind: 'warning',
      text: 'Three long quotations prove that long sentences occur, not that length produces entrapment. Rival effects such as dignity, ceremony and inertia are equally available, so a mechanism and a contrast case are required.',
    },
    {
      kind: 'relevance',
      text: 'Style guidance at work, keep it short, make it warmer, becomes arguable only when someone counts the features and states which effect they are supposed to produce.',
    },
  ],
};
