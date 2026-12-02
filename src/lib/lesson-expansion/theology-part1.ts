import type {LessonExpansion} from '../lesson-expansion';

/**
 * Theology lessons 01 to 20, the first level of the subject. Each expansion keeps the
 * claim the short lesson already made and keeps its terminology, so the quiz stub gains
 * the teaching around it rather than becoming a different lesson. Doctrine is set out
 * as reasoned inquiry: contested questions stay contested, and nothing here claims
 * more authority than the argument offered for it.
 */
export const subject = 'theology';

export const expansions: Record<string, LessonExpansion> = {
  '01': {
    explanation:
      "Theology is done in several distinct registers, and almost every confusion in the subject begins when a sentence in one register is graded by the standard of another. A doctrinal claim reports what the community professes and teaches; its support lies in the reasoning of the tradition, the conciliar and magisterial texts that state it, and the Scripture those texts interpret. An exegetical claim reports what a passage means; its support lies in language, literary form, historical setting and the argument of the surrounding text. A historical claim reports what happened, when and by whom; its support lies in documents, testimony, archaeology and the dating of manuscripts. A philosophical claim reports what follows from premises; its support lies in the validity of the inference and the defensibility of each premise. A practical or disciplinary claim concerns what the community does, and its support lies in law, custom and prudence. Naming the register is not a bureaucratic step. It tells you what evidence could count for or against the sentence, and it protects you from two opposite mistakes: dressing a historical conjecture in doctrinal authority, or dismissing a doctrinal claim because it cannot be measured.",
    example:
      "Take the sentence that a particular council met in a given decade. This is a historical claim, and it is investigated the way any ancient event is investigated: contemporary letters and chronicles that mention it, the dating conventions used in the documents it produced, the manuscript history of those documents, cross references in the records of other churches, and the internal sequence of a known reign. Historians may revise such a date when a newly collated manuscript or a firmer synchronism appears, and the revision is a normal result rather than a scandal. Now notice what that investigation does not do. Establishing the date does not establish that the council taught truly, and failing to establish the date does not falsify its teaching. A person who says the date is beyond inquiry because the council was holy has confused the authority of a teaching with the immunity of a calendar entry, which is exactly the error the lesson warns against. The two questions are answered from different sources, and each answer stays answerable to its own evidence.",
    depth: {
      definitions:
        "A doctrinal claim states what is taught and handed on as the faith of the community. An exegetical claim states what a text means. A historical claim states what occurred. A philosophical claim states what follows from premises. A disciplinary claim states what the community is bound or accustomed to do. Reception is the process by which a teaching is received and lived.",
      mechanism:
        "The registers interlock because one sentence can carry several at once. The statement that a council defined a doctrine is historical about the meeting and doctrinal about the content, so it needs two kinds of check. When the registers are run together, evidence migrates to where it does not belong: a manuscript date is treated as a verdict on a creed, or a creed is treated as a finding about the fourth century. Naming the register first forces you to ask a plain question, namely which sources could in principle count against this sentence, and the answer usually reveals whether the sentence has been argued or merely asserted.",
      secondExample:
        "A useful contrast sets three sentences side by side. That Christians profess one God in three persons is doctrinal. That a particular Greek word was used in a particular definition is historical about the text. That the doctrine is consistent with the claim that only one God exists is philosophical, and it is argued by showing that the distinctions do not multiply deities. Each of the three can be true or false independently of the other two, and a person can hold all three while being wrong about one of them.",
      mistake:
        "The recurring error is to treat authority as a substitute for the evidence a claim actually needs, so that an ancient date is defended by appeals to holiness and a metaphysical premise is defended by appeals to manuscripts. A second error runs the other way: because a doctrine cannot be tested in a laboratory, everything said in its vicinity is treated as untestable, including the plainly historical statements about who wrote what and when.",
      application:
        "Take any paragraph of a theological text and mark each sentence as doctrinal, exegetical, historical, philosophical or practical. For each mark, write the kind of source you would consult to check it. Where you cannot name a source type, the sentence is probably your own summary rather than the text, and it should be checked against the page before you repeat it. Doing this for one page a day trains the habit faster than reading about method.",
      summary:
        "A theological sentence should be labelled by the kind of claim it makes, because the label decides what evidence could count for it.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Philosophy of Religion",
        url: "https://plato.stanford.edu/entries/philosophy-religion/",
        note: "Read the opening survey of the field for the way doctrine, text, history and philosophical argument sit side by side as separate enterprises with separate standards of support.",
      },
      {
        title: "John Paul II, Fides et Ratio",
        url: "https://www.vatican.va/content/john-paul-ii/en/encyclicals/documents/hf_jp-ii_enc_14091998_fides-et-ratio.html",
        note: "Read the introduction and the first chapter for an account of what theological and philosophical inquiry each contribute, and note where the document is making a doctrinal claim and where it is making an argument.",
      },
    ],
    visual: {
      title: "Sorting a theological paragraph by claim type",
      description: "A four-step exercise that assigns every sentence a register before any evaluation begins.",
      steps: [
        "Copy one paragraph from a conciliar text or a catechism section, sentence by sentence, onto a single page.",
        "Label each sentence doctrinal, exegetical, historical, philosophical or practical, and write the label in the margin in pencil.",
        "Under each label write the kind of source that would check it: a magisterial text, a lexicon, a chronicle, a premise or a law.",
        "Circle any sentence you could not label, and treat it as a summary of your own until you find the page it comes from.",
      ],
    },
  },
  '02': {
    explanation:
      "Genre is the set of conventions that tell a reader what a text is doing, and those conventions govern the questions a text can answer. A psalm, a genealogy, a law code, a prophetic oracle, a parable, a letter and an apocalyptic vision each invite a different kind of attention. When the psalmist calls God a rock, the line belongs to a hymn of trust in which rock, fortress, shield and stronghold are gathered as images of reliability under threat. The claim being made is about the steadfastness of God, and it is made through comparison. Read the same line as a report about the mineral composition of the deity and you have not been more literal, you have been less accurate, because you have ignored what the line is doing. The same discipline applies in reverse. A legal passage about a boundary marker, a narrative about a journey, and a list of ancestors are not interchangeable either, and treating them all as edifying symbol is as careless as treating all of them as journalism. Deciding genre is an argument, not an intuition: it draws on the text's own signals, on its structure and vocabulary, on comparable literature from the same world, and on how the community has read it.",
    example:
      "Consider the rock image closely. Hebrew poetry works by parallelism, so the second line of a couplet usually restates or sharpens the first, and the neighbours of rock are words for height, shelter and defence. That is why the metaphor carries protection: a rock is where a fugitive stands above the reach of pursuers. The metaphor also carries permanence, because a rock does not move when the ground around it does. Both features are theological claims, and both are falsifiable in the only way a poem can be falsified, namely by asking whether the rest of the text sustains them. Now compare a passage of ritual law that specifies what is to be done with a boundary stone. Whatever else is true of that passage, its point depends on being carried out, and its questions are about obligation and community order rather than about imagery. A reader who spiritualized the law into a lesson about personal boundaries and a reader who geologicalized the psalm have made the same mistake in opposite directions.",
    depth: {
      definitions:
        "Genre is a conventional form that signals what a text is doing and therefore which questions it answers. Metaphor is a comparison that transfers meaning from one domain to another. Parallelism is the pairing of lines so that the second restates, contrasts or completes the first. A parable is a short comparison narrative that turns on a single point of resemblance. The literal sense is the meaning the human author intended, and the spiritual senses are read from it rather than instead of it.",
      mechanism:
        "Genre identification works by triangulation. Internal signals such as metre, refrain, formula and narrative framing are weighed against the vocabulary the text shares with other ancient literature, and against the way the text presents itself to its hearers. No single signal settles the question, which is why genre judgments are argued and revisable. Once a genre is assigned, the text inherits a set of default expectations about reference, exaggeration and purpose, and those defaults decide whether a statement is being offered as report, as instruction, as lament or as comparison.",
      secondExample:
        "A second example is the parable of the mustard seed. Botanically the mustard seed is not the smallest of all seeds, and a reader who insists on that comparison as a botanical ranking has mistaken the point of a comparison narrative, which is the disproportion between a small beginning and a large result. The same reader, confronted with a narrative that names a ruler, a year and a neighbouring kingdom, should not respond that it is all symbolism, because that narrative presents itself as report and can be checked against other records of the same reign.",
      mistake:
        "Two errors stand out. The first is literalism imposed on figurative writing, which produces absurdities and then treats the absurdity as piety. The second is the escape hatch, where a reader who dislikes a text's plain claim announces that the passage is symbolic and thereby avoids the argument. The second error is the more common among educated readers, because it sounds sophisticated and costs nothing, and it can be used to empty any text of content.",
      application:
        "Read a passage three times. On the first pass outline its own structure without interpretation, noting repetition, speakers and shifts of address. On the second pass name the features that indicate genre and write down the comparable texts you would need to consult. On the third pass state in one sentence what claim the passage makes about God and about its hearers, and then ask which of the three passes your conclusion actually rests on.",
      summary:
        "Genre tells you what a text is doing, so the rock image asks for attention to metaphor and context rather than a report about minerals.",
    },
    readings: [
      {
        title: "Second Vatican Council, Dei Verbum",
        url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_en.html",
        note: "Read the chapter on the interpretation of Scripture for the requirement that interpreters attend to literary forms and to the conditions of the writers, which is the doctrinal warrant for the method this lesson practises.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Hermeneutics",
        url: "https://plato.stanford.edu/entries/hermeneutics/",
        note: "Read the sections on interpretation and authorial meaning for the philosophical background to the claim that a text has a sense that readers can get wrong, and note how much of that debate remains contested.",
      },
    ],
    visual: {
      title: "Three passes over one psalm line",
      description: "A repeatable procedure that separates structure, genre and theological claim so that no one of them is mistaken for another.",
      steps: [
        "Write the line and its couplet on a card and mark the parallel terms without deciding what they mean.",
        "Name the genre features you can see, and list two comparable ancient texts you would check.",
        "State the theological claim of the line in one sentence, naming what is compared to what.",
        "Reread the surrounding psalm to see whether your sentence survives the rest of the poem.",
      ],
    },
  },
  '03': {
    explanation:
      "In Catholic theology, Tradition with a capital letter names the living transmission of the apostolic faith, the gospel handed on in the Spirit through preaching, witness, worship and teaching. It is not the sum of everything a community has long happened to do. The distinction matters because the word tradition is used loosely in ordinary speech for any inherited habit, and that looseness then does real damage in argument. Catholic teaching distinguishes several levels. Doctrine is what is taught as revealed or as definitively to be held. Discipline is church law and practice, such as rules of fasting or the shape of a liturgy, which bind for good reasons and can be changed. Liturgical and devotional custom is local and often genuinely old, and it can be precious without being creedal. Theological opinion is the reasoned view of a theologian, which may be excellent and is not thereby the faith of the Church. Longevity does not promote a custom to the level of doctrine, and a doctrine does not become optional because a custom attached to it was dropped. Where exactly the boundary between these levels falls is itself contested among Catholic theologians and historians, and honest study says so rather than settling the question by assertion.",
    example:
      "A parish loves a particular hymn and has sung it at the same point in the liturgy for forty years. That is a custom, and it may be a good one: it carries the memory of the community and it teaches. It is not the creed, and a parish that loses it has lost something real but has not lost the faith. Now set beside it the practice of baptizing with water in the name of the Father and of the Son and of the Holy Spirit. That practice is very old, but its authority does not rest on its age. It rests on the fact that it embodies a doctrinal claim about who God is and about what the Church is doing, so that changing it would change what is being claimed. The hard cases, the ones worth thinking about, sit between these two: a devotion that grew up around a doctrine, a gesture that carries a disputed theology, a calendar custom whose origin nobody remembers. The right question is never how old a thing is but what claim it carries.",
    depth: {
      definitions:
        "Tradition is the transmission of the apostolic faith in the Church. Scripture is the inspired written witness to that faith. Doctrine is what is taught as revealed or definitively held. Discipline is changeable church law and practice. Custom is a locally established usage. Magisterium is the teaching office. Reception is the acceptance of a teaching by the churches.",
      mechanism:
        "The levels differ in what makes them binding and in what could change them. Doctrine is held because it is believed to belong to the faith once handed on, so its revision would mean the faith had changed. Discipline is held because a competent authority judged it useful, so it can be revised without touching the faith. Custom is held because a community maintains it, so it can lapse. Confusing the levels produces two opposite failures: a disciplinary rule treated as unchangeable revelation, and a doctrine treated as a preference that a majority could vote away.",
      secondExample:
        "Consider fasting regulations. They are real obligations for Catholics, they have changed more than once, and the changes were not a reversal of doctrine. A person who argued that the earlier discipline was therefore false has misunderstood what a discipline is. Conversely, consider a proposed revision of the words used in a sacrament. A community cannot simply adopt a new formula because it prefers the sound, because the formula carries a doctrinal claim and the Church has judged that claim to be part of the faith. The two cases look similar from outside and are structurally different, and telling them apart requires naming the level first.",
      mistake:
        "The standard mistake is to argue from age. Ancient usage is evidence of what the community believed, and it is not by itself evidence of doctrinal status, because very old customs and very old errors both exist. A second mistake is to argue that because one discipline changed, any doctrine might change too, which treats the distinction between levels as a rhetorical device rather than a real difference in kind.",
      application:
        "Pick three things your community does and place each on the ladder: custom, discipline, doctrine. For each, write what would have to be true for it to change and who could change it. Then find one item where you are unsure, and read enough history to see why you are unsure. The uncertainty is usually the interesting part, and it is the correct place to say that the question is debated.",
      summary:
        "Tradition transmits the apostolic faith, and because custom, discipline and doctrine differ in kind, age alone never settles which level an item occupies.",
    },
    readings: [
      {
        title: "Second Vatican Council, Dei Verbum",
        url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_en.html",
        note: "Read the chapter on the transmission of divine revelation for the relation between Scripture, Tradition and the teaching office, and notice how carefully the document distinguishes the one gospel from its modes of transmission.",
      },
      {
        title: "Catechism of the Catholic Church, table of contents",
        url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
        note: "Use the contents page to see how the Church organises doctrine, sacraments, morality and prayer, and compare that ordering with the levels of doctrine, discipline and custom discussed in this lesson.",
      },
    ],
    visual: {
      title: "Placing a practice on the ladder of authority",
      description: "An exercise that forces the question of level before any argument about whether a practice should continue.",
      steps: [
        "Choose three inherited practices from one parish: a hymn, a fast, and a sacramental formula.",
        "Write beside each what it carries: memory, usefulness, or a claim about God and the Church.",
        "State who could change each one and what would have to be argued first.",
        "Mark the item you cannot classify and write the historical question that would settle it.",
      ],
    },
  },
  '04': {
    explanation:
      "Catholic thought has generally held that reason and faith are capable of cooperation rather than locked in rivalry. On that account reason can establish some truths that faith also teaches, such as the existence of a first cause or the basic precepts of moral order, and faith proposes truths that reason could not have discovered on its own, such as the Trinity. The two are held to be distinct in kind, so that neither can do the other's work. This position is itself a claim with arguments behind it, and it has been contested from both sides. Some philosophers hold that religious commitment rests on grounds reason cannot assess, which is the family of views called fideism. Others hold that the traditional arguments do not succeed and that the cooperation described is wishful. Catholic teaching has repeatedly insisted on a third thing that matters for this lesson: a philosophical argument must stand on premises defended by reasons open to any inquirer, including one who does not share the faith. A profession of faith is not a proof, and a proof is not a profession of faith. Believing a conclusion does not fill the gap in an argument for it, and no authority can substitute for a missing premise.",
    example:
      "Take an argument from contingency in outline. One premise says that at least one contingent thing exists, meaning something that could have failed to exist. A second says that whatever is contingent depends on something else for its existence. A third says that this dependence cannot run backwards forever in an ordered series. The conclusion is that something non-contingent exists. Each step can be challenged on its own terms. Someone may object that the second premise is too strong if some events at the quantum level are genuinely uncaused, and the reply has to argue that the sense of dependence at issue is not the same as event causation. Someone may object that an infinite past series is possible, and the reply has to distinguish a series in which each member is sustained by another now from a series that merely extends backwards in time. Now compare a person who says the conclusion must be accepted because the Church teaches it. That person may be right about the conclusion and has still not answered the objection, because the objection was to a premise in an argument offered to any inquirer, and the appeal to authority addresses a different audience with a different kind of reason.",
    depth: {
      definitions:
        "Reason is the capacity to draw inferences and assess evidence. Faith is assent to what God reveals, held with the support of grace and of the grounds that make assent reasonable. Fideism is the view that faith is independent of rational assessment. Natural theology is reasoning about God from premises available to any inquirer. A premise is a claim an argument depends on. Validity concerns the form of an inference, soundness adds the truth of the premises.",
      mechanism:
        "The cooperation claimed by Catholic thought requires the two to stay in their own registers. Reason supplies premises, inferences and criticisms of both. Faith supplies the content of what is revealed and a motive for assent. Trouble begins when either is asked to do the other's job: an inference is treated as if it produced the gift of faith, or a revealed claim is inserted as a premise into an argument addressed to someone who does not accept it. The second move often looks like a proof and is really a circle, because it assumes exactly what the argument was supposed to establish.",
      secondExample:
        "A second example is the difference between a claim that can be argued and a claim that can only be confessed. That God exists has been argued by many philosophers, with disputed success, in premises that a non-believer can examine. That God is three persons is not derived from those premises; it is confessed on the basis of revelation and then defended against the charge of incoherence. A reader who loses this distinction either demands a proof of the Trinity, which mistakes the kind of claim, or declines to argue for the existence of God at all, which abandons an argument that has in fact been made.",
      mistake:
        "Two errors dominate. The first is fideism by default, where a believer answers a reasoned objection with the assertion that reasoning is not needed, which leaves the objection standing and teaches others that the position cannot be defended. The second is rationalism by overreach, where a philosopher treats the failure of one version of an argument as the failure of every version and concludes that the whole tradition is empty without examining the best formulations.",
      application:
        "Choose one argument for the existence of God and write it as numbered premises with the conclusion stated separately. For each premise, write the strongest objection you can find and the best reply you can find, then mark whether the reply defends the premise or changes it. If the argument survives, note that it has survived one round and not that it is proved. If it does not, note precisely which premise failed, because a located failure is more useful than a general verdict.",
      summary:
        "Reason and faith can cooperate only while each keeps its own work, so a premise in an argument must be defended by reasons an inquirer can examine.",
    },
    readings: [
      {
        title: "John Paul II, Fides et Ratio",
        url: "https://www.vatican.va/content/john-paul-ii/en/encyclicals/documents/hf_jp-ii_enc_14091998_fides-et-ratio.html",
        note: "Read the opening chapters for the argument that faith and reason need one another, and pay attention to where the document is making a historical survey, a doctrinal claim and a philosophical argument in turn.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Faith",
        url: "https://plato.stanford.edu/entries/faith/",
        note: "Read the entry for the analysis of faith as assent, trust and knowledge, and for the debate over whether faith must be proportioned to evidence, which is the contested ground beneath this lesson.",
      },
    ],
    visual: {
      title: "Premise-by-premise audit of one argument",
      description: "A procedure for separating what an argument gives you from what you have merely decided.",
      steps: [
        "Write the argument as numbered premises with one conclusion, in your own words.",
        "Beside each premise, write the strongest objection you can construct and who has made it.",
        "Mark whether your reply defends that premise or quietly replaces it with a weaker one.",
        "Record the exact premise that remains disputed, and state what evidence would move you.",
      ],
    },
  },
  '05': {
    explanation:
      "Classical theism is the tradition of thinking about God that treats God not as one very powerful item inside the universe but as the unconditioned source on which everything else depends. On this account God is not composed of parts, because composition would require something that put the parts together; God is not located in space; God does not begin or improve or decline; and the divine power is understood as the power to actualise what is possible rather than as a capacity to produce contradictions. These claims are metaphysical, and they are contested. Process theologians argue that a God who is genuinely affected by creatures cannot be simply immutable, and that the classical account purchases transcendence at the price of a God who does not really love. Critics of divine simplicity argue that it makes God indistinguishable from bare existence and undermines the claim that God acts. Defenders reply that these objections assume a creaturely model of action and personhood, and that simplicity is exactly what it means to deny that God is a member of any class. The disagreement is real, it is conducted with arguments, and it is not settled by measurement.",
    example:
      "The contrast that makes the position visible is between the ground of being and a very large creature. Imagine a being elsewhere in the universe, enormous, immensely powerful, very old. That being still has parts, since size requires extension; it still occupies a place; it still had a beginning or at least a history; and its power is one power among others, which can be checked by another power. Every one of those features is something classical theism denies of God, which is why the two pictures are not versions of the same idea. The consequences run in both directions. Some questions become category mistakes on the classical account, such as asking where God is or how much God weighs. Other questions become harder, such as how a being without parts or change can act in a world of changing things and can hear a prayer offered at a particular hour. That difficulty is genuine, and a critic who presses it has found the right place to push rather than merely expressing dislike.",
    depth: {
      definitions:
        "Classical theism is the account of God as simple, eternal, immutable and the source of all being. Divine simplicity denies any composition of essence and existence, substance and accident, or parts. Eternity is having all of life at once without succession. Immutability is the absence of change, not the absence of relationship. Aseity is existence from oneself. Ground of being names the dependence of everything else on God.",
      mechanism:
        "The arguments for these attributes typically run from ultimacy. If God were composed, the components would be prior to God and God would not be ultimate. If God changed, God would gain or lose something, which requires a potentiality, and a potentiality requires something actual to realise it. If God were in time, God would have a past that no longer is and a future that is not yet. Each step turns on a premise about what ultimacy requires, and each premise can be denied. That is why the dispute is philosophical rather than observational: it concerns which description of the ultimate is coherent, and coherence is tested by argument.",
      secondExample:
        "A second contrast is between immutability and responsiveness. Suppose a person prays and reports that God answered. The classical theist does not say that God was indifferent and then changed, but that the change is in the creature's relation to a God who is not changed by it, much as the sun is unchanged when a plant turns toward it. The open theist replies that this is not responsiveness at all and that Scripture describes a God who grieves and relents. Both sides have arguments, and the argument turns on whether the language of Scripture about divine emotion is being read as analogy or as report.",
      mistake:
        "The common mistake is to hear the denial of composition as a denial of personhood or of action, and then to reject the whole account on the grounds that God becomes an abstraction. A second mistake is the reverse: to treat the attributes as obvious and to skip the arguments, so that simplicity is asserted as a slogan rather than defended as a conclusion. Both mistakes end the inquiry at the point where it should begin.",
      application:
        "Take one attribute, write the argument that is supposed to establish it as numbered premises, and write the strongest objection you can find from a named alternative position. Then ask what the classical defender would deny in the objection. If you cannot state the objection in a form its holder would accept, you are not yet in a position to evaluate it, and reading the relevant survey article is the next step rather than repeating a slogan.",
      summary:
        "Classical theism claims that God is the ground of being rather than a powerful being within the world, and its contested arguments turn on what ultimacy requires.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Divine Simplicity",
        url: "https://plato.stanford.edu/entries/divine-simplicity/",
        note: "Read the entry for the arguments for simplicity and for the objections pressed against it, including the charge that it undermines divine action and freedom.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Thomas Aquinas",
        url: "https://plato.stanford.edu/entries/aquinas/",
        note: "Read the sections on God and on the five ways for the worked form of the classical account, and note how the arguments are structured rather than merely asserted.",
      },
    ],
    visual: {
      title: "Two pictures of God, compared feature by feature",
      description: "A table exercise that shows why classical theism and a very large creature are not versions of one another.",
      steps: [
        "List the features of an immensely powerful being elsewhere in the universe: parts, place, history, rivals.",
        "For each feature, write whether classical theism affirms or denies it of God, and why.",
        "Identify one question that becomes illegitimate on the classical account and one that becomes harder.",
        "State the hardest question your table produces, and name which position you would read to see it argued.",
      ],
    },
  },
  '06': {
    explanation:
      "In Catholic theology, creation names the dependence of everything that exists on God, a dependence that holds at every moment and not only at an imagined first instant. On this account God is not one cause competing with natural causes inside the world; God is the reason there are causes at all. That is why the doctrine is not, strictly speaking, a rival to any account of a physical process. A description of how an organ develops and a claim about why there is anything rather than nothing answer different questions, and a good account of the first leaves the second exactly where it was. Two further distinctions matter. Creation from nothing denies that there was any pre-existing material out of which the world was made. Conservation and concurrence say that creatures do not merely start out dependent and then run on their own, but are held in being and enabled in their acting. Whether the world had a beginning in time is a separate question, and some medieval theologians held that a beginning cannot be established by philosophical argument alone, which is one reason the tradition does not treat the age of the universe as a doctrine. How to relate this to evolutionary biology, and how to state a theology of human origins, remain contested among Catholic thinkers.",
    example:
      "Suppose a biologist gives a complete account of how a particular organ forms, naming the genes, the signalling and the developmental sequence. Nothing in that account addresses the question of why there is a living organism at all rather than none, because the account begins with an organism already in existence and traces its internal processes. Suppose a theologian then says that God formed the organ instead of the genes doing it. That statement is not the doctrine of creation but a confusion of it, because it treats God as a substitute cause occupying the place of a natural one, and it makes the scientific account a threat rather than a description. The doctrine says that the genes and their products are real causes whose existence and causal power are held in being by God at each moment. That is why the tradition speaks of secondary causes: created things genuinely act, and their acting is itself enabled. The claim is not verifiable by observing a gap in a mechanism, and it is not falsified when the gap closes.",
    depth: {
      definitions:
        "Creation is the production of all things by God with no pre-existing material, together with their continual dependence on God. Creation from nothing denies any eternal substrate. Conservation is the holding of creatures in being. Concurrence is God enabling creaturely action. A secondary cause is a creature that really produces an effect. Providence is God's ordering of creation toward its end.",
      mechanism:
        "The structure of the claim is relational rather than chronological. To say that the world is created is to say that at any moment at which it exists, its existence is received rather than self-sufficient. That is why the doctrine does not need a first moment in order to be true, and why a demonstration that the universe is very old, or that it may have no first moment, leaves the claim untouched. What the doctrine excludes is the picture of a world that simply is there, owing its existence to nothing, which is a metaphysical picture and not a scientific finding.",
      secondExample:
        "A second example is the difference between two questions about a person. One asks how a human being comes to be, and biology answers with an account of development from a single cell. The other asks what it means that this person exists at all and is loved into being rather than merely assembled. A theology of origin that treats the second question as a rival answer to the first produces the sterile argument in which each side accuses the other of explaining the same fact. A theology that keeps the questions apart can affirm a full biological account and still maintain that existence is received, and it can then turn to the genuinely contested questions about how to state original sin and human uniqueness in the light of evolutionary history.",
      mistake:
        "The characteristic error is the God of the gaps, which locates divine action in whatever a science has not yet explained, so that each advance in knowledge looks like a retreat of God. A second error is deism by inattention, where creation is treated as an initial push after which the world runs itself, which abandons the dependence claim while keeping its vocabulary. Both errors treat creation as a cause among causes rather than as the condition of there being causes.",
      application:
        "Write two columns for one natural phenomenon. In the first, list the mechanisms that explain it, with the evidence for each. In the second, list the metaphysical claims that no mechanism could settle, such as why there is something rather than nothing or why the whole order is intelligible. Keep the columns separate, and mark any sentence you are tempted to put in both. That temptation marks exactly the confusion this lesson is about.",
      summary:
        "Creation names the dependence of all things on God at every moment, which is why it neither competes with nor is confirmed by any account of physical mechanism.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Cosmological Argument",
        url: "https://plato.stanford.edu/entries/cosmological-argument/",
        note: "Read the entry for the arguments that move from the existence of contingent things to a source of existence, and for the objections, which show how contested the metaphysical claim remains.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Religion and Science",
        url: "https://plato.stanford.edu/entries/religion-science/",
        note: "Read the entry for the taxonomy of ways the two enterprises relate, including independence and integration, which is the background to keeping mechanism and dependence in separate registers.",
      },
    ],
    visual: {
      title: "Two columns for one phenomenon",
      description: "A separation exercise that prevents an account of mechanism from being mistaken for an account of existence.",
      steps: [
        "Choose a natural phenomenon whose mechanism is well described, such as the formation of an organ.",
        "In the first column write the mechanisms and the evidence for each, with no theological vocabulary.",
        "In the second column write the questions no mechanism could answer, such as why there is anything at all.",
        "Mark any sentence you would place in both columns and rewrite it so it belongs to one.",
      ],
    },
  },
  '07': {
    explanation:
      "Catholic moral teaching holds that human dignity is intrinsic: it belongs to a person because of what a person is, not because of what a person can do, produces or earns. The theological ground given is that the human person is made in the image of God and is called to communion, and the doctrine insists that this standing survives incapacity, dependence, illness, failure and age. The practical force of the claim appears when an institution has to allocate something scarce. Costs and benefits are legitimate considerations for allocating resources, and they are not legitimate as a measure of whether a person counts. A policy that quietly scores basic worth by economic contribution has not applied the principle with hard numbers; it has replaced the principle with a different one. The claim is also argued outside theology. Philosophical accounts of dignity try to identify what grounds the standing of persons without appeal to God, and those accounts disagree among themselves, which is why the Catholic claim is best understood as one position in a live argument rather than as an uncontested datum. Where the principle is applied to hard boundary cases, such as the earliest stages of life or the end of life, Catholics themselves disagree about application while sharing the principle.",
    example:
      "Consider a man of fifty who has had a severe stroke and cannot work again. He needs help with dressing, cannot follow a long conversation, and will not return to the job that gave him standing in his town. A care budget that ranks patients by likely return to employment will rank him near the bottom, and it will do so with numbers that look objective. The lesson is not that the numbers are false. It is that the numbers are answering a different question from the one they appear to answer. Contribution is a reasonable basis for allocating some kinds of training or equipment; it is not a basis for deciding whether basic care is owed. Set beside it a second case. A parish that celebrates the dignity of work, rightly, can drift into implying that the unemployed have lost something of their standing, and the drift is a doctrinal error rather than a rhetorical slip. In both cases the test is simple to state and hard to apply: does the policy treat the person as owed something because of what they are, or does it make their standing conditional on output?",
    depth: {
      definitions:
        "Human dignity is the intrinsic worth of a person. The image of God is the theological ground of that worth in Catholic teaching. Intrinsic means not conferred by performance and not lost by incapacity. Instrumental value is worth as a means. A common good is a good shared by a community. Solidarity is commitment to the good of others as one's own. Subsidiarity concerns which level of community should act.",
      mechanism:
        "The claim does two kinds of work at once. As a moral premise it rules out certain justifications, because no calculation of aggregate benefit can license treating a person as though their standing were conditional. As a doctrinal claim it locates that standing in a relation to God that no social fact can alter. The second does not entail the first without argument, and that gap is where the interesting discussion happens, because a secular account has to supply an alternative ground and a theological account has to show why its ground supports the specific moral conclusions drawn.",
      secondExample:
        "A second example is the treatment of a person with advanced dementia in a care home. Her memory of her achievements has gone and she cannot reciprocate conversation. An account of dignity that rests on rational autonomy will struggle here and may be forced to extend standing by a kind of fiction. An account that rests on being a person before God has no such difficulty, though it will need to say what counts as a person. The practical difference appears in staffing ratios, in whether the last weeks are treated as worth funding, and in how staff speak about residents when they think no one is listening.",
      mistake:
        "The recurring mistake is to substitute productivity for dignity while keeping the vocabulary, so that a policy is praised for honouring dignity when it is in fact ranking people by usefulness. A second mistake runs the other way: because costs must not measure worth, some conclude that costs may not be considered at all, which is impossible in any institution and licenses waste that harms the people it claims to protect.",
      application:
        "Take an actual policy you know, such as a hiring rule, a care eligibility test or a classroom attendance rule. Write down the criterion it uses and ask what it would do to someone who cannot meet that criterion through no fault of their own. If the answer is that their basic claim is extinguished, the policy has replaced dignity with contribution. Then ask whether a version of the policy could keep the same practical aim without doing so, and note what it would cost.",
      summary:
        "Dignity is intrinsic rather than earned, so a policy that assigns basic worth by productivity has replaced the principle instead of applying it.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Dignity",
        url: "https://plato.stanford.edu/entries/dignity/",
        note: "Read the entry for the competing philosophical grounds of dignity and for the objection that the concept is too vague to guide policy, which is the argument the lesson asks you to answer.",
      },
      {
        title: "Second Vatican Council, Gaudium et Spes",
        url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651207_gaudium-et-spes_en.html",
        note: "Read the opening chapter on the human person for the theological account of dignity and its social consequences, and note which sentences are doctrinal claims and which are applications.",
      },
    ],
    visual: {
      title: "Testing a policy against a person it treats badly",
      description: "A short audit that exposes a contribution-based criterion hidden inside dignity language.",
      steps: [
        "Write one real policy and the criterion it actually uses to decide who gets what.",
        "Describe a person who fails that criterion through no fault of their own.",
        "State what the policy does to that person's basic claim, in plain words.",
        "Propose a version with the same practical aim that does not extinguish the claim, and name its cost.",
      ],
    },
  },
  '08': {
    explanation:
      "In Christian theology, sin names a rupture in relationships rather than only the breaking of a rule with a penalty attached. The rupture runs in three directions at once: toward God, toward other people, and toward the sinner's own integrity, which is why the tradition treats sin as a condition and not merely as a set of transactions. Two distinctions do most of the work in careful discussion. The first is between moral evil and physical evil, so that a disease or an earthquake is a harm without being anybody's fault. The second is between the harm an act does and the culpability of the one who does it. These can vary independently. A driver who causes a death while sober and attentive has done grave harm and may be blameless in the strict sense; a driver who intends harm and fails has culpability with little harm. Catholic teaching holds that grave matter, full knowledge and deliberate consent are all required for the kind of act it calls mortal, which is another way of saying that culpability is a judgement about a person's freedom and knowledge, not about the size of the outcome. How to weigh personal sin against inherited social structures that shape what people can do is contested, and so is the coherence of corporate responsibility.",
    example:
      "Suppose a soldier is ordered at gunpoint to drive a truck to a place where he suspects prisoners are held. He does it. Later it emerges that prisoners were harmed there. The harm is real and should not be minimized; the families are not comforted by a discussion of duress, and the record should say what happened. Culpability is a separate question. To answer it one needs to know what he believed, what alternatives he had reason to think were open, what pressure he was under and what habits had shaped him before that day. A court may properly convict while the moral judgement of his responsibility is contested, and a confessor may properly weigh the same act differently again. Now take the same act done by an officer who chose it freely for advantage. The outcome may be identical and the responsibility is not. Confusing the two produces two failures: excusing real harm because the agent is sympathetic, and condemning a person entirely on the strength of an outcome.",
    depth: {
      definitions:
        "Sin is a moral rupture in relation to God, neighbour and self. Moral evil is a harm for which an agent is responsible. Physical evil is a harm that is nobody's fault. Culpability is the degree to which an act is attributable to a person's freedom and knowledge. Grave matter is the seriousness of what is at stake. Consent is the voluntary choice of the act. Concupiscence is the pull of disordered desire that persists after guilt is forgiven.",
      mechanism:
        "The mechanism by which culpability varies is the mechanism of action itself. A person acts through knowledge and choice, so ignorance that is not the person's fault reduces what can be attributed, coercion restricts the range of available options, and habits formed over years can either narrow or widen what a person is able to see. None of these diminish the reality of the harm, which is why the tradition keeps the two ledgers separate. The distinction also explains why the same external act can be venial in one person and grave in another, and why moral evaluation requires attention to circumstances that a court, working from evidence, may not be able to establish.",
      secondExample:
        "A second example is structural sin. A city's housing rules sort families by income in a way that no single official intended and that no single act can fix. Individuals within it make choices that are more or less culpable. The tradition's language of social sin tries to name the reality without pretending that the structure is an agent, and critics ask whether a collectivity can be responsible in any sense stronger than metaphor. The honest answer is that the question is disputed, and the practical advice is to keep asking who did what, with what knowledge, and what can now be repaired.",
      mistake:
        "The characteristic error is to treat a bad outcome as proof of full responsibility, so that the size of a harm becomes the verdict on a person. The mirror error is to treat an excusing condition as making the harm unreal, so that a discussion of duress ends with nobody owing repair. Repentance requires both that the harm be named and that the person be understood, and the two tasks are performed with different tools.",
      application:
        "Take a case you actually disagree with someone about, and write two columns: harm done and culpability of the agent. Fill each from evidence rather than from sympathy. Then write what would change your mind in each column separately. In most disagreements one side is arguing about the first column and the other about the second, and noticing that dissolves half the dispute before any further evidence arrives.",
      summary:
        "Sin is a rupture in relation to God, neighbour and self, and because harm and culpability are distinct, an outcome alone never settles a person's responsibility.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Sin in Christian Thought",
        url: "https://plato.stanford.edu/entries/sin-christian/",
        note: "Read the entry for the way sin has been analysed as condition, act and relation, and for the disputes over how far responsibility can be inherited or corporate.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Moral Responsibility",
        url: "https://plato.stanford.edu/entries/moral-responsibility/",
        note: "Read the entry for the conditions on attributing an action to a person, especially the discussion of knowledge, control and excuses, which supplies the analysis behind culpability in this lesson.",
      },
    ],
    visual: {
      title: "Two ledgers for one act",
      description: "An exercise that keeps the reality of harm from being used as a verdict on freedom.",
      steps: [
        "Choose one act with a serious outcome and write the harm in as much detail as the evidence allows.",
        "In a separate column write what the agent knew, what options they believed they had, and what pressure they were under.",
        "State the culpability you would assign and note which facts of the second column moved it.",
        "Write what new evidence would change the first column and what would change the second.",
      ],
    },
  },
  '09': {
    explanation:
      "In Catholic teaching grace is the free gift of God's own life, given before any human achievement and not paid out as a wage for good behaviour. The point is not that human response is irrelevant. It is that the response is itself enabled and that the order matters: gift, then response, rather than performance, then payment. That ordering is what distinguishes grace from a transaction. Three consequences follow. First, grace cannot be earned, so no practice can put God under an obligation. Second, human freedom is not cancelled by grace, since Catholic teaching holds that the two are compatible and indeed that grace restores freedom rather than overriding it. Third, the sacraments are understood as means through which grace is given rather than as mechanisms that compel a result, which is why the tradition insists that the rite's efficacy does not depend on the personal worthiness of the minister while reception still requires the disposition of the one who receives. The theological dispute over how exactly to state the relation between grace and free will is ancient and remains live. Catholic and Lutheran dialogue has produced agreed statements on justification, and the remaining differences are real rather than merely verbal.",
    example:
      "Consider a person who prays every morning and who begins to notice that the practice has become a ledger. The thought runs: I have done my part, so the difficult situation should now resolve. The structure of that thought is contractual, and it converts the practice from a response into a claim. The practice itself is not the problem and the lesson is not a warning against discipline. What has gone wrong is the direction of the arrow. A practice of prayer can express receptive commitment, which is to say a placing of oneself before God with no account being kept. The same practice can also express an attempt to control the outcome. The difference is invisible from outside and visible to the person doing it, which is why the tradition treats self-examination as part of prayer rather than an optional extra. Set beside it a person who concludes from the doctrine of grace that nothing is required at all, and treats the whole moral life as unnecessary. That is the opposite error and it is older than the first: the tradition names the two temptations and treats them as a pair.",
    depth: {
      definitions:
        "Grace is the free, unearned gift of God's life and favour. Prevenient grace is grace that precedes and enables response. Justification is being made right with God. Sanctifying grace is the habitual state of union with God. Merit, in Catholic usage, is a reward God has promised to give to graciously enabled good acts, not a wage owed independently. Sacramental efficacy concerns what the rite confers when it is celebrated as the Church intends.",
      mechanism:
        "The structure of the claim is a priority of gift over response, and that priority is stated in a way that leaves both terms real. If grace is prior, no act of mine obliges God, which protects the gift. If response is real, grace is not a fiction that does my acting for me, which protects the person. Most disputes in this area are attempts to state both without collapsing one into the other, and the history of those attempts is a history of technical vocabulary being invented for exactly that purpose.",
      secondExample:
        "A second example is a conversion that follows years of failed effort. A person tries to change a habit alone, fails repeatedly, and then reports that the change came when the trying stopped being the centre of the account. A purely natural reading explains this as a shift in strategy or a change in social support. A theological reading adds that the enabling was given rather than manufactured. Neither explanation refutes the other because they answer different questions, and a person can hold both: the support group was real, and the support group was not the gift itself.",
      mistake:
        "The usual mistake is transactional thinking, where a completed practice is treated as a claim on God, which converts the gift into a wage and makes God a debtor. The opposite mistake is presumption, where the doctrine of free grace is used to make repentance and effort unnecessary. The tradition treats both as errors about the same relation, and they usually appear in the same person at different times.",
      application:
        "Write down the last time you expected something from God because of something you had done. State the expectation as a proposition, then test it by asking whether it would survive the observation that the practice was not performed. If the expectation collapses, it was transactional. Then write what a non-transactional version of the same hope would look like, expressed as trust rather than as a claim on a payment.",
      summary:
        "Grace is a gift that precedes and enables human response, so any account in which a completed practice obliges God to pay has turned the gift into a wage.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Augustine of Hippo",
        url: "https://plato.stanford.edu/entries/augustine/",
        note: "Read the sections on grace, freedom and the will, which set out the analysis that later Catholic and Reformation disputes about justification were arguing over.",
      },
      {
        title: "Catechism of the Catholic Church, table of contents",
        url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
        note: "Use the contents page to locate the treatment of grace and justification in the section on the life in the Spirit, and read the surrounding paragraphs rather than a single quoted sentence.",
      },
    ],
    visual: {
      title: "Testing an expectation for transaction",
      description: "A three-step check on whether a practice has quietly become a claim on God.",
      steps: [
        "Write one thing you do and one thing you expect because of it.",
        "Restate the expectation as a proposition about what God owes.",
        "Ask whether the expectation survives the thought that the practice was not performed.",
        "Rewrite the hope as trust rather than as a claim, and keep both versions side by side.",
      ],
    },
  },
  '10': {
    explanation:
      "A doctrinal text is an argument in a structure, and a sentence lifted out of it is a fragment of an argument. Reading well means locating the sentence in its immediate section, then in the chapter, then in the document, and finally in the kind of document it is. A conciliar constitution, an encyclical, a catechism, a synodal document and a private revelation are not the same sort of source, and they do not carry the same weight or answer the same kind of question. The immediate section usually supplies qualifications that a short quotation leaves behind: conditions, distinctions, exceptions, and the terms defined two paragraphs earlier. The document as a whole supplies the purpose, the audience and the controversy that made the statement worth making. Two habits carry most of the weight. The first is to keep three things visibly separate on the page, namely what the text says, what you take it to mean, and what you infer from it. The second is to check the translation against a second one when a single word is doing the work. When you quote, give the location, because a reader who can find the paragraph can check whether your summary has eaten its qualifications.",
    example:
      "Suppose you meet the claim, quoted with confidence, that some catechism paragraph settles a contested question. The first move is to find the paragraph number and read it in place, along with the paragraphs before and after, because catechism paragraphs are often organised as a definition followed by consequences, and the middle of that sequence is where qualifications live. The second move is to notice what kind of claim the paragraph is making: it may be restating a defined doctrine, or it may be offering a theological explanation of that doctrine, and those are not the same thing. The third move is to check whether a key term was defined earlier in the same section; if it was, the quotation probably uses it in that technical sense and not in the sense a reader would bring from ordinary speech. A worked comparison helps. Take a sentence that sounds absolute on its own and read it with the two sentences that follow. Frequently the absolute is a summary heading and the following sentences state the conditions under which it applies, and the person who quoted the heading has quoted the part of the text that was never meant to stand alone.",
    depth: {
      definitions:
        "A doctrinal source is a text that teaches. Its location is a paragraph, chapter and document, and a citation should let a reader reach the place. A definition states what is to be held. A theological explanation offers reasons for a definition without itself being defined. A qualification is a condition that limits a claim's scope. A translation is one rendering of a text in another language. Reception is how a teaching is received by the churches.",
      mechanism:
        "The mechanism is simple and is mostly about scope. A sentence inherits its scope from what surrounds it, so a claim about what the Church teaches can be narrowed by the paragraph that follows and widened by the chapter heading above it. Documents also have genres, and a genre fixes what a sentence is doing: an exhortation may be urging a practice without defining anything, while a canon may define with legal precision. When scope is stripped away, a text becomes infinitely quotable and correspondingly useless, since a fragment can be made to support a conclusion the whole passage denies.",
      secondExample:
        "A second example is the difference between a quotation that reports a doctrine and a quotation that reports a theologian's explanation. Both may appear in the same document. The first binds, and the second may be replaced by a better explanation without the doctrine changing. A reader who cannot tell them apart will either treat a school opinion as the faith of the Church or treat a defined doctrine as one opinion among several, and both errors are common in popular writing about theology.",
      mistake:
        "The standing mistake is quotation by slogan, where the most memorable clause is detached and used as a weapon. The second mistake is the opposite: refusing to quote at all because context is complicated, which abandons the shared text and leaves each person with private impressions. A citation with a location and a short statement of the surrounding qualification avoids both, and it is the only form of quotation that another reader can check.",
      application:
        "Take one page of any doctrinal document and do four things. Write the paragraph numbers. Write a one-sentence summary of the preceding and following paragraphs. Mark every word the section has defined. Then write your own inference in a separate line labelled as your inference. If you cannot complete the first three steps, you are reading a fragment and should go back for the section before drawing conclusions.",
      summary:
        "Read a doctrinal claim inside its section and structure, keep quotation, summary and inference visibly separate, and cite the location so the qualifications can be checked.",
    },
    readings: [
      {
        title: "Catechism of the Catholic Church, table of contents",
        url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
        note: "Use the contents page as a map: pick one paragraph, then read the paragraphs around it, and note how often the surrounding text supplies the scope that the paragraph alone leaves out.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Hermeneutics",
        url: "https://plato.stanford.edu/entries/hermeneutics/",
        note: "Read the entry for the question of how a part relates to a whole in interpretation, which is the general form of the rule this lesson applies to doctrinal texts.",
      },
    ],
    visual: {
      title: "Reading a paragraph in place",
      description: "A four-layer read that keeps a quotation from escaping its qualifications.",
      steps: [
        "Copy the paragraph with its number and the two paragraphs on either side.",
        "Mark any term the section has already defined, and write the definition in the margin.",
        "Write a one-sentence summary of the preceding and following paragraphs.",
        "Write your own inference on a separate line, labelled as yours, and cite the location.",
      ],
    },
  },
  '11': {
    explanation:
      "Catholic doctrine professes one God in three persons, which it distinguishes carefully from two nearby errors. Tritheism is the claim that there are three gods, however closely related. Modalism is the claim that there is one person who appears under three successive or functional roles. The doctrine denies both, and it does so with a vocabulary that took centuries of controversy to settle. One divine nature or essence is shared wholly and undividedly, while three persons are really distinct. The distinction among the persons is not a difference of parts, of rank or of will, and in the classical Latin account it is stated in terms of relations of origin, so that the persons are distinct precisely as related. That formulation is technical and contested, and its difficulties are genuine. Critics ask whether a distinction of relations without any distinction of content is a real distinction at all. Defenders answer that the alternative accounts collapse into the two errors above. How the word person should be understood is itself disputed, since the modern sense of a psychological individual is not what the technical term was coined to carry, and analogies drawn from modern experience tend to smuggle that sense back in.",
    example:
      "Consider the familiar analogy of one actor playing three roles, or one person wearing three costumes. It has real teaching value at the level of a first question, because it shows that the appearances can differ while the one who appears does not. It fails as a definition, and it fails in a specific direction. If the actor is one person and the roles are temporary adoptions, then the distinctions among Father, Son and Spirit are not real in God but only in how God is encountered, which is modalism. A person who then tries to repair the analogy by making the three roles into three separate actors has moved to tritheism. The same failure appears in the water, ice and steam analogy, where one substance takes successive states in time, and in the three-leaf clover, where the leaves are parts of a whole. Each analogy buys intelligibility at the cost of the claim it was meant to illustrate, which is why the tradition treats analogies as starting points that must be marked with what they get wrong.",
    depth: {
      definitions:
        "One essence or nature is what God is. Three persons are who God is, really distinct and not three instances of the nature. The relations of origin are the processions by which the Son is from the Father and the Spirit proceeds. Modalism denies real distinction among the persons. Tritheism affirms three divine beings. Perichoresis names the mutual indwelling of the persons. An analogy is a comparison that holds in some respects and fails in others.",
      mechanism:
        "The logical pressure that produces the technical vocabulary comes from three commitments held together: there is exactly one God, the Father and the Son and the Spirit are each fully God, and they are not identical to one another. Each pair of commitments is easy and the trio is hard. Any account that resolves the difficulty by denying the first yields tritheism, any that denies the third yields modalism, and any that denies the second yields a subordination of being that the tradition rejects while continuing to affirm an order of origin.",
      secondExample:
        "A second example is the dispute over a single word in the creed, where one church's formulation says that the Spirit proceeds from the Father and the Son and another says from the Father. The disagreement is not about whether the Spirit is God, which both affirm, but about how to state the relations within the one life of God and about the standing of a later addition to a shared text. It is a good test case for the lesson, because it shows that a technical dispute about a preposition can be a real dispute about the doctrine and not a word game.",
      mistake:
        "The usual mistake is to treat an analogy as an explanation and then defend the analogy instead of the doctrine, so that the clover or the water is protected with more energy than the claim. The other mistake is to conclude from the failure of analogies that the doctrine is empty. A failed analogy shows that the comparison is limited, and the doctrine's defenders have always said so; the question of whether the formulation is coherent is answered by argument, not by the fate of illustrations.",
      application:
        "Write down three analogies you have heard for the Trinity. For each, state what it illuminates and name the precise error it slides into when pressed, whether modalism, tritheism or partialism. Then write one sentence of the doctrine that the analogy cannot express. Keep the list; a person who can name the failure of an analogy is usually in a position to read the technical literature without being misled by it.",
      summary:
        "The doctrine affirms one God in three really distinct persons, so any analogy that turns the distinctions into roles collapses into modalism and any that turns them into separate beings collapses into tritheism.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Trinity",
        url: "https://plato.stanford.edu/entries/trinity/",
        note: "Read the entry for the logical problem of one God in three persons, the main families of solution, and the objections each faces, which is the argument the lesson summarises.",
      },
      {
        title: "Catechism of the Catholic Church, table of contents",
        url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
        note: "Use the contents page to find the section on the profession of faith, and read the paragraphs on the Trinity together with the ones that precede them, where the vocabulary is introduced.",
      },
    ],
    visual: {
      title: "Analogy stress test",
      description: "A procedure for extracting what an illustration teaches and where it breaks.",
      steps: [
        "Write three common analogies for the Trinity on separate cards.",
        "For each, state the one thing it illuminates accurately.",
        "Press it one step further and name the error it produces: modalism, tritheism or partialism.",
        "Write one sentence of the doctrine that none of the three can express.",
      ],
    },
  },
  '12': {
    explanation:
      "The classical Christian doctrine of the Incarnation states that the eternal Son is one person in two natures, divine and human, and the formulation that fixed this in the Greek-speaking churches was produced by a council in the fifth century and received in the West. The formula is usually stated with four negations: without confusion, without change, without division, without separation. Those negations are a map of the errors it was written against. Docetism held that Christ only appeared to be human, and the formula excludes it by affirming a genuine human nature. A view that locates the union in a merely moral or indwelling sense excludes itself, because it leaves two subjects rather than one. A view that so absorbs the humanity into the divinity that it ceases to be human is excluded by the denial of confusion and change. A view that divides Christ into two persons, one divine and one human, is excluded by the denial of division. The doctrine also carries a hard problem that it does not solve, namely how a single subject can be said to be both omniscient and limited in knowledge, or both impassible and suffering. The tradition answers with a distinction between what is said of the person and what is said of the nature, and critics ask whether that distinction does real work or merely relabels the difficulty.",
    example:
      "Two failures show the shape of the doctrine better than a definition. The first is the claim that Christ was God walking around in a human appearance, like a costume, so that the hunger and the fear and the death were stage effects. That is docetism, and its cost is that the human life is not real, so the claim that God has shared human suffering is withdrawn at the moment it is most needed. The second is the claim that there were two subjects, a divine one and a human one, cooperating closely, so that the person who wept at a tomb was not the person who upheld the universe. That is a division of the person, and its cost is that the unity of Christ becomes an association rather than an identity, so that what is said of one is not truly said of the other. The doctrine's negations exist precisely to block both moves. It insists that there is one subject and that both natures are entire, and it refuses to explain the union by subtracting from either side.",
    depth: {
      definitions:
        "A nature is what a thing is; a person is who acts and is spoken of. The hypostatic union is the union of the divine and human natures in the one person of the Son. Docetism denies the reality of the humanity. Monophysitism affirms a single fused nature. Nestorianism divides the union into two persons or two subjects. The communication of idioms is the practice of predicating of the one person what belongs to either nature.",
      mechanism:
        "The grammar of the doctrine is what does the work. Statements about Christ are made of one subject, so it is correct to say that the Son of God was born of a woman and also that he sustains the world, because both are said of one who. What differs is the nature in virtue of which each is true. This is why the tradition insists on the distinction while refusing to split the subject, and why arguments about Christology so often turn on whether a sentence is predicated of the person or of the nature. Where that grammar is lost, sentences sound contradictory that are not, and sentences sound pious that in fact deny one of the two natures.",
      secondExample:
        "A second test case is the agony in the garden. A docetic reading has the fear as appearance. A monophysite reading has the fear overwhelmed by divine impassibility. A two-subject reading has the human subject afraid while the divine subject is not, which divides the person. The Chalcedonian reading says that the one person genuinely fears in his human nature and that this fear is truly his, without the divine nature being diminished. That is the kind of sentence the formula exists to make possible, and it is also the kind that critics find hardest to render coherent.",
      mistake:
        "Two mistakes recur. The first is to explain the unity by shrinking one nature, usually the human one, so that Christ has a human body but not a human mind or will, which solves the problem by removing half of it. The second is to preserve both natures by dividing the person, so that the union becomes a close association between two agents, which produces a Christ who is two. Both moves are attractive because each removes an apparent contradiction, and each is rejected because the thing it removes is the claim itself.",
      application:
        "Take three statements about Christ from a creed or a hymn and, for each, write whether it is said of the person or of a nature, and which nature makes it true. Then write one statement that would be heretical under the formula and say which of the four negations it violates. The exercise is not an examination of orthodoxy but a way of seeing how much work a short formula is doing.",
      summary:
        "One person in two natures, without confusion, change, division or separation, is the formulation that blocks both the denial of a real humanity and the division of Christ into two subjects.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Trinity",
        url: "https://plato.stanford.edu/entries/trinity/",
        note: "Read the sections on the incarnation and on the person and nature distinction, which set out the logical problems the Chalcedonian formula was designed to address.",
      },
      {
        title: "Catechism of the Catholic Church, table of contents",
        url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
        note: "Use the contents page to find the articles on the Son of God made man, and read them alongside the earlier paragraphs that introduce the vocabulary of person and nature.",
      },
    ],
    visual: {
      title: "Four negations, four errors",
      description: "A matching exercise that shows the formula as an answer to specific positions rather than as a bare phrase.",
      steps: [
        "Write the four negations of the formula on four separate lines.",
        "Beside each, write the position it was formulated to exclude and what that position denies.",
        "Write one sentence about Christ that violates each negation, to see the shape of the error.",
        "State the doctrine in one sentence without using the word nature, and note what your sentence loses.",
      ],
    },
  },
  '13': {
    explanation:
      "Christian accounts of salvation use several images rather than one, and the tradition has generally treated them as complementary rather than as competing descriptions of a single mechanism. Reconciliation foregrounds a damaged relationship restored. Liberation foregrounds bondage and release. Healing foregrounds restoration of a condition that has gone wrong. Sacrifice foregrounds offering and the cost of sin. Justification foregrounds a standing before God that is given rather than earned. Deification foregrounds participation in the divine life. Each image carries a different emphasis and each has limits. A healing image can suggest that sin is a disease with a pathogen rather than a rupture for which someone is responsible. A courtroom image can suggest that God is a third party owed a payment, which raises the question of whom the payment is made to. A model is a lens that selects features of a relation; it is not a description of the inner workings of an event. How to weigh these images against each other is genuinely contested, both between traditions and inside Catholic theology, and the disputes are not merely about taste.",
    example:
      "Take two images of the same claim. A healing image says that salvation is the restoration of a creature that has been damaged, and it makes sense of the language of sickness, physician and cure. A reconciliation image says that salvation is the repair of a relation that has been broken, and it makes sense of the language of estrangement, enmity and peace. Now press each one. The healing image struggles with the fact that the New Testament also speaks of guilt and forgiveness, which are not medical categories. The reconciliation image struggles with the fact that the offended party in the relation is also the one who acts to repair it, which is why the tradition had to think carefully about what the cross is and to whom it is directed. A reader who treats either image as a description of a mechanism will be forced into absurdities, such as a God who must be paid or a sin that can be cured without repentance. A reader who holds them as images asks instead what each illuminates and what it leaves in darkness, and that question has a determinate answer.",
    depth: {
      definitions:
        "Salvation is being saved from sin and death into communion with God. A model is an image that organises features of that claim. Atonement concerns how the saving event reconciles. Justification is being made right with God. Redemption uses the image of purchase from bondage. Deification is participation in the divine life. Sacrifice names an offering made to God, and its interpretation is disputed.",
      mechanism:
        "Models function by selection. Each one takes some features of a relation and treats them as central, which means each one also pushes other features to the margin. Because the images come from different social worlds, such as the law court, the temple, the household, the clinic and the battlefield, their vocabularies do not translate into each other without loss. That is why the tradition has resisted reducing the whole to one metaphor: the reduction always makes some Scriptural language unintelligible. The right use of a model is to ask what it selects, what it hides, and which other image corrects it.",
      secondExample:
        "A second example is the contrast between an image of victory and an image of satisfaction. The victory image presents the saving event as the defeat of the powers that hold people captive, and it makes sense of the language of ransom and triumph. The satisfaction image presents it as the repair of an order that sin has violated, and it makes sense of the language of merit and offering. Each has been accused of distorting the other: victory without satisfaction can make the cross a display of force, and satisfaction without victory can make it a transaction. The argument between them is a real theological argument, and it is settled, if at all, by showing which reading of Scripture and of God's character is more adequate.",
      mistake:
        "The common mistake is literalism about a model, where the details of one metaphor are treated as the mechanism, producing a God who must be paid, a devil with legitimate rights, or a punishment transferred between persons as though guilt were a quantity. The opposite mistake is to treat the plurality of images as evidence that none of them makes a claim, which converts the doctrine into a mood and leaves nothing to disagree about.",
      application:
        "Choose one image of salvation and write three sentences. The first states what the image illuminates. The second names what it leaves out. The third names the Scriptural language it cannot account for. Then do the same for a second image and write one sentence saying how the two might correct each other. If your two images cannot be related at all, you have probably been treating at least one of them as a mechanism.",
      summary:
        "Salvation is spoken of through several images, and each is a lens that selects some features of the relation, so a model should be judged by what it illuminates and what it leaves out.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Atonement",
        url: "https://plato.stanford.edu/entries/atonement/",
        note: "Read the entry for the main accounts of how the saving event reconciles, and note that the disagreements among them are presented as live philosophical and theological arguments.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Heaven and Hell in Christian Thought",
        url: "https://plato.stanford.edu/entries/heaven-hell/",
        note: "Read the entry for the way the final state is described and disputed, which shows how much of the language of salvation depends on images rather than on a single mechanism.",
      },
    ],
    visual: {
      title: "What an image selects and hides",
      description: "A comparison grid for two salvation images that prevents either from being taken as the mechanism.",
      steps: [
        "Write two images of salvation at the head of two columns.",
        "Under each, list the Scriptural words it makes intelligible.",
        "Under each, list the words it cannot account for.",
        "Write one sentence saying how the second image corrects the first, and check it against a third.",
      ],
    },
  },
  '14': {
    explanation:
      "Catholic ecclesiology describes the Church as both a visible community with institutions, laws, offices and members, and a theological reality, the Body of Christ animated by the Spirit. Both descriptions are meant to be true at once, and the difficulty of holding them together is the substance of the doctrine. The classical marks, that the Church is one, holy, catholic and apostolic, are claims about the Church's identity and mission. They are not statistical reports about the conduct of members, and they are not predictions that every institutional act will be good. Catholic teaching itself says that the Church on earth is a pilgrim community that stands in continual need of reform, which is why the theological claim cannot be used as a shield. Nor does the moral failure of members refute the theological claim without an argument, because the claim is about what the Church is in relation to Christ and not about the virtue of each person in it. Distinguishing the two is the whole task. Where the boundary of authoritative teaching lies, how much deference a particular decision deserves, and how to relate institutional accountability to the theological description are all matters of live and sometimes sharp dispute among Catholics.",
    example:
      "Suppose a diocese is shown to have mishandled allegations of abuse, moving a priest rather than reporting him. Three statements are now in play. The first is moral: serious wrong was done and those responsible are accountable. The second is institutional: procedures failed, and the failure was not an accident but a pattern sustained by a culture. The third is theological: the Church is the Body of Christ, holy and loved by him. A defender who uses the third to blunt the first two has committed the error this lesson names, and the error is not merely rhetorical, since it has been used to protect abusers. A critic who argues that because leaders failed, the theological claim is simply false has made a different error, and it is worth seeing why it is an error rather than merely an unfriendly move. The theological claim is not that the institution's decisions are correct. It is a claim about a relation, and it stands or falls with arguments about that relation, not with the conduct of a chancery. What the conduct does show is that the institutional claim to teach and govern carries obligations that were betrayed.",
    depth: {
      definitions:
        "Ecclesiology is the theology of the Church. The Church as visible society is the organised community with its offices, sacraments and law. The Church as mystical body is the community united to Christ by the Spirit. The four marks are unity, holiness, catholicity and apostolicity. A pilgrim church is one on the way and not yet complete. Accountability is the obligation to answer for decisions to those affected and to legitimate authority.",
      mechanism:
        "The relation between the two descriptions is not a division of labour in which the invisible part is spiritual and the visible part is merely administrative. Sacramental theology supplies the model: a material sign that really carries what it signifies. Applied to the Church, this means the visible assembly is not a container for a hidden spiritual reality but the way that reality is present. The claim is therefore vulnerable to institutional failure in a way that a purely invisible church would not be, because if the sign is to carry the reality, then the conduct of the sign matters. That is exactly why Catholic theology has had to develop accounts of accountability, reform and the distinction between the Church's identity and the sins of its members.",
      secondExample:
        "A second example is a parish closure. The theological description of the parish as a community gathered around the Eucharist is true of a small rural congregation with a part-time priest, and the institutional description of it as unviable by the numbers may also be true. The argument that follows is not a contest between theology and accounting. It is an argument about what the theological description requires of the institution, which is a question about priorities and obligations, and Catholics can and do disagree about the answer while agreeing on the theology.",
      mistake:
        "Two errors dominate. The first is institutionalism, where loyalty to the visible structure substitutes for justice, and criticism is treated as disloyalty. The second is anti-institutionalism, where the failures of structures are taken to show that the theological claim was always a mask for power. The first suppresses evidence; the second skips the argument. Both end inquiry early, and the second often does so while sounding like the more honest position.",
      application:
        "Take one contested institutional decision in a church setting and write three separate paragraphs, one for the moral question, one for the institutional design question and one for the theological question. Do not let a conclusion in one paragraph do work in another. Then write the sentence that connects them, which is usually the sentence about obligations, and check whether you have argued for it or merely assumed it.",
      summary:
        "The Church is described both as a visible community and as a theological reality, and that description obliges the institution to accountability rather than excusing it.",
    },
    readings: [
      {
        title: "Second Vatican Council, Lumen Gentium",
        url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_en.html",
        note: "Read the opening chapters on the Church as mystery and as the people of God, and note how the document holds the visible and theological descriptions together, including its statements about the need for reform.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Authority",
        url: "https://plato.stanford.edu/entries/authority/",
        note: "Read the entry for the analysis of legitimate authority and its limits, which provides the tools for asking when an institutional decision deserves deference and when it does not.",
      },
    ],
    visual: {
      title: "Three questions about one institutional failure",
      description: "A separation exercise that stops a theological claim from being used as a shield.",
      steps: [
        "Describe one documented failure in an institution, with dates and decisions.",
        "Write the moral question, the institutional design question and the theological question on three lines.",
        "Answer each from its own evidence, keeping the vocabularies apart.",
        "Write the obligation that connects them, and state whether it was argued or assumed.",
      ],
    },
  },
  '15': {
    explanation:
      "Catholic theology describes a sacrament as an effective sign: a visible action that not only points to grace but conveys what it signifies. The description is meant to exclude two reductions at once. A sacrament is not a decoration, a piece of ceremony that expresses a feeling already present. Nor is it a technique, a procedure that compels a result by being performed correctly, as though God were a mechanism responding to a lever. The theology that holds the middle position is technical and it turns on several distinctions. The sign has a material element and a word, a minister and a recipient, and it takes place within the assembly rather than in private. Its efficacy is said not to depend on the personal worthiness of the minister, which protects the gift from being hostage to the clergy, while reception still requires the disposition of the one who receives, which protects the person from being acted upon as an object. The settled list of seven sacraments emerged gradually in the Latin West, and the Reformers disputed both the number and the account of efficacy. Those disputes are not settled, and Catholic and Protestant accounts still differ on how to state what happens.",
    example:
      "Take baptism with water. An explanation that says water is a compound of hydrogen and oxygen has said something true and has not touched the rite, because the chemistry is the same whether the water is used in a bath or in a church. An explanation that says the person felt cleansed and relieved has said something that may also be true and has located the whole event in a private psychology, which leaves out the assembly, the words, the minister and the claim about what God has done. The theological description holds these together: the water is really water, the words are really spoken by the community, the person is really there. It then makes a claim that neither the chemistry nor the feeling supports or refutes, namely that this action is the way God gives what it signifies. A reader who wants to test the claim will not find a test of that kind, and a reader who concludes that the claim is therefore empty has mistaken the sort of claim it is. What can be assessed is whether the practice is coherent with the rest of the teaching.",
    depth: {
      definitions:
        "A sacrament is an effective sign of grace. Matter and form are the material element and the determining words. A minister is the one who performs the rite. A recipient is the one who receives it. Ex opere operato states that the rite's effect does not depend on the minister's personal merit. Disposition is the recipient's readiness to receive. Sacramental character is the enduring seal given in some sacraments.",
      mechanism:
        "The logic of the middle position runs through the distinction between sign and cause. A merely significative sign would tell you something without giving it, which is the reduction to decoration. A purely physical cause would produce an effect by physical necessity, which is the reduction to technique. The sacramental claim is that the sign is the instrument through which God acts freely, so that the action is genuinely God's and the sign is genuinely the means. That is why the tradition can say both that the rite confers grace and that it does not oblige God, and the tension between those two statements is where the technical vocabulary does its work.",
      secondExample:
        "A second example is a wedding in a tradition that treats marriage as a sacrament. The exchange of consent is not a report about a feeling, and it is not a spell. It is a public act that constitutes a relation, which is why a wedding differs from a private declaration in a way that most people recognise even without the theology. The sacramental claim adds that this constituted relation is also the means of a grace. Once the structure is visible in the case of marriage, it is easier to see in baptism and the Eucharist, where the constituting act is less familiar but the logic is the same.",
      mistake:
        "The characteristic mistake is magical thinking, where the correct performance of the rite is taken to guarantee a result regardless of disposition or context, which turns the sacrament into a lever. The mirror mistake is purely expressive reading, where the sacrament is treated as a way of expressing a community's feelings, which makes it impossible to say that a sacrament gives anything the community did not already have.",
      application:
        "Attend one celebration with a notebook and record three things separately: the material signs and gestures, the words and who speaks them, and the relations among the people present. Then write, in one sentence, what the rite claims God is doing. Check whether your sentence could be supported or refuted by the first two columns; if it could, it is probably a description of the ritual rather than of the claim.",
      summary:
        "A sacrament is an effective sign, not a decoration and not a technique, so the rite really conveys what it signifies without compelling God by performance.",
    },
    readings: [
      {
        title: "Second Vatican Council, Sacrosanctum Concilium",
        url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_en.html",
        note: "Read the opening chapter on the nature of the liturgy for the account of signs, memorial and presence, and note how the document grounds the claim in the assembly rather than in private devotion.",
      },
      {
        title: "Catechism of the Catholic Church, table of contents",
        url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
        note: "Use the contents page to reach the section on the sacraments, and read the introductory paragraphs on sacramentality before the individual rites, where the vocabulary of sign and efficacy is set out.",
      },
    ],
    visual: {
      title: "Three columns at one celebration",
      description: "An observation exercise that keeps sign, word and claim apart.",
      steps: [
        "Attend one celebration and record the material signs and gestures in the first column.",
        "Record the words and who speaks them in the second column.",
        "Record who is present and how they are related in the third column.",
        "Write one sentence of theological claim, then test whether either column could confirm or refute it.",
      ],
    },
  },
  '16': {
    explanation:
      "Catholic teaching treats conscience as an act of practical judgement rather than as a feeling or an inner oracle. In that account, conscience is the judgement by which a person concludes that a particular act is to be done or avoided here and now, together with the more general judgements on which that conclusion rests. Three consequences follow, and they pull in different directions. Because conscience is a judgement, it can be formed or malformed, and the tradition therefore insists on formation through study of the facts, of the moral teaching available, and of one's own patterns of self-deception. Because it is the person's own judgement, it must be followed when it is sincere, since a person who acts against a sincere judgement acts against what they take to be right. Because sincerity is not the same as correctness, an erroneous judgement can still be culpable if the error was avoidable. Catholic teaching also holds that a person should not be coerced into belief, which is a claim about religious freedom and not a claim that all views are equally true. How to weigh the obligation to follow conscience against the obligation to accept authoritative teaching is contested, and the tension is not a puzzle invented by critics.",
    example:
      "A manager has to decide whether to close a factory, and she feels calm about the decision. The calm is not evidence. Whatever her temperament, she needs the facts about the numbers, the alternatives that were genuinely open, the duties she owes to workers and to the wider community, and the description under which she is choosing the act. That last item is often the decisive one, because people describe what they are doing in the terms that make it easiest to accept, such as restructuring rather than ending livelihoods. A week later the same manager feels uneasy about a decision that was, in fact, right. Unease is not evidence either, though it is worth examining as a signal that some consideration has not been named. The test is not how the decision feels but whether the considerations that should bear on it were actually considered, and whether any of them was excluded by a comfortable redescription. That test is what formation means in practice.",
    depth: {
      definitions:
        "Conscience is the judgement of practical reason about what is to be done here and now. Formation is the process of educating that judgement. A erroneous conscience is one whose judgement is mistaken. Culpable ignorance is ignorance a person could and should have overcome. Invincible ignorance is ignorance that could not reasonably have been overcome. Freedom of conscience is the immunity of belief from coercion, and it is not a claim that every judgement is true.",
      mechanism:
        "The structure of the account explains both its firmness and its flexibility. Since conscience is a judgement about a particular case, it depends on facts that can be wrong, on principles that can be misapplied, and on descriptions that can be self-serving. That is why formation is not an optional extra but part of what it means to have a conscience at all. Since it is the person's own act of reason, it cannot be replaced by an authority's conclusion without ceasing to be the person's judgement, which is why the tradition speaks of a duty to follow it. The two claims are held together by a third: the duty is a duty to judge rightly, so a failure to form the judgement is itself a moral failure.",
      secondExample:
        "A second example is a medical decision at the end of life. A family may feel strongly that a particular treatment should stop, and another family member may feel equally strongly that it should continue. Neither feeling decides the question. What decides it are facts about the patient's condition and stated wishes, the moral distinction between intending a death and accepting it as foreseen, and the duties of the caregivers. A person who has not examined that distinction may reach a conclusion with a clear conscience and still be answerable for the omission, which is exactly what the tradition means by culpable ignorance.",
      mistake:
        "Two mistakes recur. The first is sentimentalism, where a peaceful feeling is treated as the verdict of conscience, which makes the conscience unfalsifiable and lets self-interest through unexamined. The second is authoritarianism, where the person substitutes someone else's conclusion for their own judgement and calls it obedience; this can produce the right act with no formation at all, and it collapses when the authority is absent or wrong.",
      application:
        "Before a significant decision, write four lists: the facts you are relying on, the duties that bear on the case, the alternatives that are genuinely open, and the description you are using for the act. Then write the strongest version of the case against your inclination. If your description changed when you wrote the fourth list, you have found the place where the judgement needs work rather than reassurance.",
      summary:
        "Conscience is a judgement that must be formed and followed, so comfort is not evidence and sincerity does not remove the duty to examine facts, duties and self-deception.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Conscience",
        url: "https://plato.stanford.edu/entries/conscience/",
        note: "Read the entry for the competing analyses of conscience as judgement, feeling and inner voice, and for the debate over whether an erroneous conscience can bind.",
      },
      {
        title: "John Paul II, Veritatis Splendor",
        url: "https://www.vatican.va/content/john-paul-ii/en/encyclicals/documents/hf_jp-ii_enc_06081993_veritatis-splendor.html",
        note: "Read the chapters on conscience and on the fundamental choice for an authoritative statement of the view that conscience is a judgement of reason and not a permission, together with the objections the document is answering.",
      },
    ],
    visual: {
      title: "Four lists before a decision",
      description: "A formation exercise that replaces the comfort test with an examination of reasons.",
      steps: [
        "Write the facts you are relying on, and mark which you have verified.",
        "Write the duties that bear on the case, including those owed to people who cannot object.",
        "Write the alternatives genuinely open, and the description you are using for the act.",
        "Write the strongest case against your inclination, then see whether your description survived it.",
      ],
    },
  },
  '17': {
    explanation:
      "A virtue, in the classical account that Catholic moral theology adopted and revised, is a stable disposition to act well, and the disposition includes judgement rather than standing in for it. The virtuous person does not merely do the right thing; they see the situation accurately, want the right outcome and act without having to force themselves. Habits are how such dispositions are built, since repeated action shapes what a person notices and what they find easy. But the relation between repetition and virtue is not automatic, and the tradition is quite clear about it. Aristotle held that virtue requires choice and that the actions which build a virtue must be done with knowledge and from a settled state, not merely performed. Thomas Aquinas added that the infused virtues are gifts rather than achievements. On any version, an unreflective routine can build a vice as easily as a virtue, because what repetition does is make an action easier and more habitual, and the object of the habit is not fixed by its ease. A person can become steadily more fluent at something wrong. Contemporary psychology has also raised a serious empirical challenge, arguing that behaviour varies more with situation than with trait, which puts pressure on the whole notion of stable character.",
    example:
      "Consider two people who have trained themselves in the same behaviour. The first has practiced listening to an opponent before responding, and after years of practice the pause is automatic. Because the object of the habit is understanding, the habit improves her judgement, and in a difficult argument she hears what is actually said rather than what she expected. The second has practiced the same outward behaviour, the pause and the nod, but for the purpose of appearing fair while conceding nothing. The behaviour is identical and the habits diverge, because what is being reinforced is a performance. Now consider a third case, harder to see. A person raised in an unjust institution becomes extremely good at compliance: punctual, quiet, cooperative, never causing friction. The ease is real and the character it forms is a deformity, since the settled disposition is to avoid the discomfort of dissent. In all three cases the mechanism is the same, which is why repetition alone cannot tell you whether a virtue is being built.",
    depth: {
      definitions:
        "A virtue is a stable disposition toward good action, including appropriate judgement and feeling. A habit is an acquired tendency to act in a certain way. The cardinal virtues are prudence, justice, fortitude and temperance. The theological virtues are faith, hope and charity. Phronesis is practical wisdom, the judgement that directs the other virtues. A vice is a settled disposition toward a defective good. Situationism is the empirical claim that behaviour is driven more by circumstance than by traits.",
      mechanism:
        "The mechanism of habituation works through attention and ease. Repeated action changes what a person notices first, what they find pleasant or painful, and how much effort a choice requires. Because attention is selective, a habit can make a person blind to considerations that once seemed obvious. This is why the tradition treats prudence as the charioteer of the virtues: without judgement about particulars, a trained disposition can serve a bad end with great efficiency. It also explains why moral education cannot be reduced to behavioural drilling, since drilling shapes attention whether or not anyone is checking what it attends to.",
      secondExample:
        "A second example is courage. Courage is not the absence of fear and not the habit of taking risks. A person who has trained himself to ignore fear may be reckless, and a person who has trained herself to comply may be timid, and neither is courageous. The virtue is the disposition to feel fear in proportion to the danger and to act for the right end despite it. The same outward act of standing firm can be courage in one person and vainglory in another, and the difference is in the judgement and the end, which are exactly what repetition cannot supply by itself.",
      mistake:
        "Two mistakes recur. The first is behavioural reduction, where virtue is identified with smooth performance, so that a person who does the right actions easily is assumed to be good and a person who struggles is assumed to be deficient. The second is the opposite overcorrection, where because habits can be bad, the whole idea of habituation is dismissed, which leaves nothing to say about how character is actually formed. Both mistakes skip the question of what the habit is directed toward.",
      application:
        "Choose one habit you have and one you want. For each, write what the repetition is training you to notice and what it trains you to overlook. Then write the end that the habit serves, stated as a description of the good it aims at. If you cannot state the end, you are training a behaviour rather than a virtue, and the honest next step is to decide which end you want before adding repetitions.",
      summary:
        "A virtue is a stable disposition that includes judgement, so repetition builds a habit without guaranteeing its goodness, and a fluent vice is still a vice.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Virtue Ethics",
        url: "https://plato.stanford.edu/entries/ethics-virtue/",
        note: "Read the entry for the analysis of virtue as a disposition involving judgement, and for the situationist challenge to the claim that character traits are stable across situations.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Thomas Aquinas",
        url: "https://plato.stanford.edu/entries/aquinas/",
        note: "Read the sections on the virtues and on practical reason for the medieval synthesis of habituation with judgement, which is the version Catholic moral theology inherited.",
      },
    ],
    visual: {
      title: "What a habit trains you to see",
      description: "An audit of one practice for its object rather than its fluency.",
      steps: [
        "Name one habit you perform easily and one you perform with effort.",
        "For each, write what it trains you to notice first and what it trains you to overlook.",
        "State the good end the habit serves, in a sentence without the word virtue.",
        "Decide whether the repetitions are building the end you actually want, and change one thing.",
      ],
    },
  },
  '18': {
    explanation:
      "Catholic social teaching is a body of reasoning rather than a policy programme, and its main principles are usually listed as four. Human dignity is the foundation. The common good is the sum of the conditions that allow people to flourish together, which is not the same as the aggregate of private preferences. Solidarity is a firm commitment to the good of others treated as one's own, extended beyond the groups one happens to belong to. Subsidiarity concerns which level of society should act: decisions belong with the smaller and more local body where that body can handle them, and larger bodies exist to support, coordinate and supply what local bodies cannot. Two misreadings of subsidiarity are common. One treats it as a rule that higher bodies must never help, which leaves people without necessary capacity and is the opposite of the principle's purpose. The other treats it as a slogan for whichever arrangement the speaker already favours. Catholic teaching also holds that private property carries a social responsibility, so that the right of ownership is not a licence to ignore the needs of others, and it names a preferential concern for the poor. How these principles bear on particular policies, such as welfare design, labour law or markets, is genuinely contested, and Catholics citing the same principles reach opposite conclusions.",
    example:
      "A neighbourhood association knows which families are at risk of eviction, which landlord is unresponsive and which spots are unsafe after dark. It has knowledge that no national agency can have, and on the principle of subsidiarity its initiative should not be displaced by a central office that has never walked those streets. Now suppose a flood destroys forty homes in three days. The association has no excavators, no shelter capacity and no funds of that scale, and a rule that forbids higher-level help would abandon precisely the people the principle exists to protect. The correct application asks two questions in order. What capacity exists at each level? Who is responsible for what? If the local body has the capacity and the responsibility, let it act and supply support rather than direction. If it lacks capacity, a higher body acts and then hands authority back rather than keeping it. That last clause is the one that is usually forgotten, and it is the difference between a principle of local agency and a principle of central control.",
    depth: {
      definitions:
        "Human dignity is the intrinsic worth of the person. The common good is the set of social conditions that allow persons and communities to flourish. Solidarity is commitment to the good of all, especially those least able to insist on it. Subsidiarity allocates action to the level competent to perform it. Participation is the right of persons to take part in decisions that affect them. The universal destination of goods holds that created goods are meant for all, which qualifies private ownership.",
      mechanism:
        "The principles constrain rather than dictate. Dignity rules out justifications that treat persons as mere instruments. The common good rules out accounts of social life that are only sums of private advantage. Solidarity rules out arrangements in which burdens are shifted onto those with the least voice. Subsidiarity rules out both the absorption of local initiative by higher bodies and the abandonment of people who lack local capacity. Because these constraints can conflict in particular cases, such as when local control produces injustice, the principles do not yield a policy without further argument, and that argument is where the real disagreement lies.",
      secondExample:
        "A second example is a school. A group of parents can run a small school well, and a regional authority that takes it over without cause has violated subsidiarity. If the same school is failing to teach children to read, the authority has a legitimate duty to intervene, because the good at stake is the children's education and not the parents' autonomy. The hard question is not whether intervention is ever justified but what threshold of failure triggers it and who decides, and reasonable people differ on both.",
      mistake:
        "Two mistakes recur. The first is to treat subsidiarity as a doctrine of non-interference, so that it becomes an argument against any provision and the weakest people pay for it. The second is to treat solidarity as central administration, so that every local initiative is absorbed and the knowledge that made it work is lost. Each mistake takes one principle and uses it against the other, when the point of the set is that they limit one another.",
      application:
        "Take one policy question you care about and write the four principles as four questions: does this respect dignity, does it serve a shared good, does it place the burden on those with the least voice, and which level has the capacity and responsibility? Then answer each. If your preferred policy fails one of the four, say so and argue that the failure is outweighed. That is more honest than finding a reading of the principle that makes it agree with you.",
      summary:
        "Catholic social principles constrain policy without dictating it, and subsidiarity requires support for local agency while supplying higher-level help when local capacity fails.",
    },
    readings: [
      {
        title: "Leo XIII, Rerum Novarum",
        url: "https://www.vatican.va/content/leo-xiii/en/encyclicals/documents/hf_l-xiii_enc_15051891_rerum-novarum.html",
        note: "Read the document for the founding modern statement on property, wages and association, and note how a text from a specific industrial dispute argues from general principles rather than from a party platform.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, The Common Good",
        url: "https://plato.stanford.edu/entries/common-good/",
        note: "Read the entry for the analysis of the common good and its relation to individual goods, which clarifies why the concept is not a sum of preferences.",
      },
      {
        title: "John Paul II, Sollicitudo Rei Socialis",
        url: "https://www.vatican.va/content/john-paul-ii/en/encyclicals/documents/hf_jp-ii_enc_30121987_sollicitudo-rei-socialis.html",
        note: "Read the chapters on solidarity and on the structures of sin for a later development of the same principles in a global setting, and compare its emphasis with the earlier document.",
      },
    ],
    visual: {
      title: "Four questions for one policy",
      description: "A constraint test that keeps the principles from being used selectively.",
      steps: [
        "State one policy proposal in a single sentence with its level of government or community.",
        "Ask whether it treats persons as owed something intrinsically, and answer with evidence.",
        "Ask what shared good it serves and who bears the burden if it fails.",
        "Ask which level has the capacity, who is responsible, and whether authority returns after the crisis.",
      ],
    },
  },
  '19': {
    explanation:
      "A council is an event in a controversy before it is a text, and its technical vocabulary is a compressed answer to a question that was being fought over. The words usually look arbitrary when the dispute is missing. When a definition specifies that the Son is of the same being as the Father, the phrase is doing work against a position that held him to be the highest creature, and against a looser formula that could be read that way. When a later definition distinguishes person from nature, it is answering a set of proposals that collapsed the distinction in opposite directions. The rule that follows is simple and rarely practised: before summarising a council, identify the claim it rejected and the alternative wording it declined. Then the formula becomes intelligible as a solution rather than a puzzle. A second and harder question follows. If the vocabulary was hammered out in a specific dispute, is the later formulation a discovery of what was always meant, or a genuine addition to the faith? That is the question of the development of doctrine, and it is contested between traditions and inside Catholic theology. It should not be answered by pretending the history of argument did not happen.",
    example:
      "Consider a person who opens a creed and finds the phrase about being begotten and not made. Without the controversy, the phrase looks like a fuss about a preposition. With it, the phrase is a boundary: it excludes a reading in which the Son is the first and greatest of things that were made, and it places him on the other side of the creator and creature line. Now suppose someone reads a later council and finds a phrase that uses a term in a sense the earlier council did not have. The interesting question is not whether the word is the same but whether the meaning developed in continuity or changed. A historian can show the sequence of uses; a theologian must argue that the sequence is a growth rather than a rupture. Two people can agree on every historical fact and disagree about that, and the disagreement is not settled by the documents alone, which is exactly why it belongs in a lesson rather than in a footnote.",
    depth: {
      definitions:
        "A council is an assembly of bishops with authority to teach. A definition is a formulated statement of what is to be held. An anathema is a condemnation attached to a definition. A term of art is a word used in a technical sense fixed by the dispute. Development of doctrine is the claim that later teaching can clarify what was earlier held implicitly. Reception is the acceptance of a council's teaching by the churches.",
      mechanism:
        "The mechanism by which councils produce language is adversarial. A proposal is made, an objection is raised, and the objection shows that a formula can be read in an unacceptable way, so a term is added that blocks that reading. The resulting sentence carries the memory of each blocked reading, which is why it is longer and stranger than a simple statement would be. Removing the blocks to make the language smoother reopens the door the council closed. This is the practical reason technical vocabulary survives even when it is unpopular, and it is why paraphrase is dangerous in exactly this area.",
      secondExample:
        "A second example is the difference between a definition and the surrounding rhetoric. Councils also produced letters, sermons and denunciations, and some of that material is polemical in a way that later readers find harsh. The definition binds; the surrounding rhetoric may be historically interesting without being part of the definition. A reader who treats every sentence of a council's acts as equally authoritative will over-read the insults, and a reader who dismisses the whole because of the insults will miss the definition. Separating levels is the same skill as the one applied to any doctrinal source, and it is more necessary here because the stakes of the dispute were high.",
      mistake:
        "Two mistakes recur. The first is to read a formula without its question, which makes doctrine look like arbitrary word magic and invites the conclusion that it is. The second is to answer the development question by denial, insisting that nothing changed in meaning and that later statements merely repeat earlier ones, which cannot survive a look at the historical record and which makes the tradition brittle.",
      application:
        "Choose one phrase from a creed. Write the question it answers, the position it excludes, and the looser wording it replaced. Then write what a person who held the excluded position would say in reply. If you cannot fill in the third item from evidence, read enough history to do so before you teach the phrase, because a formula taught without its question is memorised rather than understood.",
      summary:
        "A council's formula is intelligible only in relation to the controversy it answered, and whether later formulations develop or depart from earlier faith is a contested question that historical work clarifies but does not by itself settle.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Trinity",
        url: "https://plato.stanford.edu/entries/trinity/",
        note: "Read the sections on the early controversies and on the terminology of essence and person, which reconstruct the disputes that produced the formulations this lesson asks you to read in context.",
      },
      {
        title: "Second Vatican Council, Dei Verbum",
        url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_en.html",
        note: "Read the chapter on the transmission of revelation for the claim that understanding of the faith grows, which is the doctrinal form of the development question, and note what the text does and does not say about how.",
      },
    ],
    visual: {
      title: "Recovering the question behind a formula",
      description: "A three-part reconstruction that turns a technical phrase back into an answer.",
      steps: [
        "Copy one phrase from a creed or council definition exactly, with its location.",
        "Write the position the phrase was formulated against, stated fairly enough that its holder would recognise it.",
        "Write the looser wording that was available and rejected, and why it was judged insufficient.",
        "Write what a defender of the excluded position would say in reply, and mark what remains unresolved.",
      ],
    },
  },
  '20': {
    explanation:
      "Theological disagreement is useful when it is conducted so that a reader can locate the point at issue. Three moves do most of the work. The first is accurate reconstruction: state the position you oppose in a form its holder would accept, which usually requires reading their own account rather than a summary by an opponent. The second is a serious objection, which is to say the strongest version you can construct rather than the version that is easiest to answer. The third is identification of the disputed premise, because most arguments that run for centuries do so because the parties differ on a premise neither has argued for, and naming it is progress even when nobody changes their mind. Disagreements also differ in kind. Some are about facts, some about the meaning of terms, some about which considerations count as evidence, some about the weight of evidence and some about premises that are themselves argued from further premises. Treating a disagreement about weights as though it were a disagreement about facts produces the familiar spectacle of two people citing the same sources and concluding that the other is dishonest. The philosophical literature on disagreement also asks whether finding that an epistemic peer disagrees should reduce your confidence, and that question is itself contested.",
    example:
      "Consider a critic of classical theism who argues that a God without parts cannot act in time, since acting seems to require a before and an after. A bad version of the objection says that anyone who believes such a thing is not thinking clearly. The useful version states the premise explicitly, namely that acting requires a temporal succession in the agent, and then argues for it. A defender may reply that the premise assumes a creaturely model of action and that the effect can be in time while the cause is not, which is a distinction rather than an evasion, though the critic may then argue that the distinction is doing no work. Notice what has happened: the argument has moved to a specific claim about what acting requires, and both parties can now see what would count for and against it. Compare the same dispute conducted by insult. Nothing has been located, nothing can be checked, and an observer learns only which of the two is more confident.",
    depth: {
      definitions:
        "Reconstruction is a statement of a position in a form its holder would accept. The principle of charity is the rule of interpreting an opponent in the strongest available sense. A premise is a claim an argument depends on. An epistemic peer is someone roughly as well informed and as capable of judging as oneself. Conciliationism holds that peer disagreement should reduce confidence. A defeater is a consideration that undermines the support for a belief.",
      mechanism:
        "Practical disagreement proceeds by locating a joint commitment and then showing where the parties diverge. When both sides accept a premise, the argument moves to the inference; when they accept the inference, it moves to a premise; when they accept both, it usually turns out that they attach different weights to considerations, and weights are the hardest thing to argue about. This is why naming the type of disagreement is itself informative, because it tells you what would count as a resolution and whether one is available. A disagreement about weights may have no resolution that either party can demonstrate, and saying so honestly is better than pretending otherwise.",
      secondExample:
        "A second example is a dispute about a moral teaching. One party treats a particular act as intrinsically excluded, and the other treats consequences as decisive. If each states the other's view fairly, they will find that they agree on many facts about consequences and disagree about whether consequences can be decisive at all. That is a disagreement about a premise, and it is more tractable than it first appears, because it can be argued historically, philosophically and from texts. A dispute conducted without reconstruction never reaches this point and instead accumulates examples that each side reads differently.",
      mistake:
        "Two mistakes recur. The first is the straw position, which is refuted with ease and leaves the real view untouched. The second is the move to motive, where an argument is answered by an account of why the person holds it, which may be true and does nothing to the argument. Both mistakes are tempting because they end the exchange quickly, and both make the exchange worthless.",
      application:
        "Take a view you reject and write three paragraphs before writing any objection. In the first, state the view as its best defender would. In the second, state the strongest objection you can construct. In the third, name the premise in dispute and what would count against it. Then read a defence and check whether your first paragraph survives. If it does not, rewrite it before continuing, because the rest of the exercise rests on it.",
      summary:
        "Disagreement is useful when the position is reconstructed accurately, the objection is the strongest available, and the disputed premise is named, since those three moves make the argument checkable by anyone.",
    },
    readings: [
      {
        title: "Stanford Encyclopedia of Philosophy, Disagreement",
        url: "https://plato.stanford.edu/entries/disagreement/",
        note: "Read the entry for the debate over how peer disagreement should affect confidence, which supplies the framework for asking what a disagreement between informed people shows.",
      },
      {
        title: "Stanford Encyclopedia of Philosophy, Toleration",
        url: "https://plato.stanford.edu/entries/toleration/",
        note: "Read the entry for the arguments about how to live with views one thinks false, which is the political counterpart of the intellectual virtues this lesson describes.",
      },
    ],
    visual: {
      title: "Three paragraphs before the objection",
      description: "A protocol that forces reconstruction and premise identification ahead of criticism.",
      steps: [
        "Write the position you reject as its best defender would state it, in their vocabulary.",
        "Write the strongest objection you can construct, not the easiest to answer.",
        "Name the premise in dispute and what evidence would count against it.",
        "Read a defence of the position and rewrite the first paragraph if it did not survive.",
      ],
    },
  },
};
