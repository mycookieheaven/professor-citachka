import type {LessonExpansion} from '../lesson-expansion';

export const subject = 'russian';

/**
 * Lessons 11 to 30, the two conversational levels of the Russian programme plus the
 * intensity-graded rudeness set. The Russian phrase each lesson is built on is
 * displayed in Cyrillic on screen; the text here carries the Latin-script stress guide
 * exactly as published, with capital letters marking stressed vowels, so the prose
 * stays printable ASCII while still naming the sound the lesson teaches. Nothing in
 * this file changes a question, an answer, a distractor or a correction.
 */
export const expansions: Record<string, LessonExpansion> = {
  '11': {
    explanation:
      'A request to repeat is built here from the formal plural imperative followed by the polite marker, and the two parts do work that the English word repeat does not do on its own. An imperative is the verb form that asks someone to act. Russian separates the form used for one person you know well from the form used for several people or for one adult addressed politely, and a single shape covers both polite cases, so learning it once gives you a courteous default with a stranger, an official, a shop assistant or a group, and stops you from sounding either overfamiliar or plural by accident. The marker after the verb is the same word that means please in a request and you are welcome after thanks, so the phrase carries the softness that English please carries at the front of a sentence. What the phrase requests is deliberately narrow: the same message again. It is not an invitation to change the subject, to summarise, or to explain in another language. Holding the topic fixed is what makes the request useful, because the words you half heard are the words you need repeated. Capitals in the guide mark the stressed vowels, and the first stress sits well inside the verb rather than on its opening syllable.',
    example:
      'You are standing on a platform when an announcement runs past you: a train number, a direction and a change of track arrive in one fast stream, and you catch only the first word. You turn to the person beside you and say the phrase, paf-ta-REE-tye pa-ZHA-lu-sta. The person repeats the announcement, and this time the train number lands, because you were listening for a number rather than for everything at once. Notice what you did not do. You did not announce that you fail to understand Russian, which would invite a change of language. You did not ask whether the train was delayed, which would start a new topic. You did not simply say the same word again more loudly. You asked for the same message, and the polite marker kept the request from reading as an order given to a stranger. If the second version is still too fast, the next move is the slower-speech request from the following lesson rather than increased volume. Say the phrase at a comfortable pace, keep the stress on the marked vowels, and let the marker finish the sentence instead of hurrying past it.',
    depth: {
      definitions:
        'An imperative is a verb form that directs someone to act. The formal or plural imperative addresses several people or one adult politely, and Russian uses one shape for both of those cases. The polite marker is the word that softens a request and can also answer thanks. Repair is conversational work that fixes a message rather than replacing it. Register is the choice of form that fits a relationship and a setting. A stress guide is a Latin-script cue in which capital letters mark the stressed vowels of the Russian words shown on screen.',
      mechanism:
        'The phrase has a fixed order and the order carries meaning: verb first, marker second. The verb already contains the direction to act, so the marker shifts the same request from a bare instruction to something a stranger can accept without feeling ordered about. Because the polite imperative is also the plural imperative, one sentence serves whether you address one official or a group at a counter, which is why it is the recommended default until you know which singular form a relationship allows. Stress matters for being understood: the marked vowel inside the verb is the syllable that identifies the word, and unstressed vowels around it are reduced, so a learner who stresses the opening syllable can be heard as saying something else. Intonation supplies the last signal. A rising contour on the marker keeps the request a question in effect, while a flat contour can sound like a demand even when the words are identical.',
      secondExample:
        'Imagine the same request after a phone call rather than an announcement. A colleague gives a room number quickly and you write down four digits, but the third and fourth are indistinguishable. The phrase again asks for the same digits, and the repetition lets you compare the two hearings instead of guessing. Now imagine the request from the other side. A visitor asks you to repeat something in English, and you repeat it in the same words at the same speed. Information changes hands the second time precisely because the message was held constant. Both scenes isolate the one feature this phrase controls: the content stays put and only the delivery is repeated.',
      mistake:
        'Two failures are common and they pull in opposite directions. The first drops the marker and issues the bare imperative, which is grammatically correct and socially abrupt when aimed at a stranger, so the request works while the courtesy the lesson is teaching disappears. The second keeps the marker but switches to the singular form reserved for people you know well, which can sound either intimate or condescending depending on the listener. A third error confuses repetition with comprehension: a learner who understood nothing asks for a repeat, receives the same unintelligible stream and concludes the phrase failed. It did not, and the next step is the slower-speech request rather than a second identical repeat. A fourth error drags the marker to the front of the sentence by copying English word order, when the marker belongs after the verb in this model.',
      application:
        'Run a three-turn drill with a partner or a recording. First, read the phrase from the guide with the marked vowels stressed and the marker unhurried. Second, have the other person read a short factual line twice, once clearly and once deliberately too fast, and use the phrase only for the fast version you half caught. Third, report in English which words the repetition recovered. Self-review checks four things: the imperative is the polite form, the marker follows the verb, the request keeps the original topic, and the marked stress is audible. If you can produce the phrase but cannot explain why the formal form is the safe default, revisit the two address forms before adding speed to the drill.',
      summary:
        'A repeat request holds the message constant and changes only its delivery, and the polite plural imperative with its marker is the safe default with adults you do not know.',
    },
    readings: [
      {
        title: 'Wikipedia, Imperative mood',
        url: 'https://en.wikipedia.org/wiki/Imperative_mood',
        note: 'Read the sections on person and politeness in the imperative, which explain why one verb shape can serve a plural audience and a politely addressed adult at the same time. This lesson adds the fixed verb-then-marker order of the Russian repeat request and the reason the request must not change the topic.',
      },
      {
        title: 'Wikipedia, T-V distinction',
        url: 'https://en.wikipedia.org/wiki/T-V_distinction',
        note: 'Read the opening section on familiar versus polite address forms to see the social contrast this lesson relies on. The lesson supplies the Russian version of that choice inside one imperative and adds the practical rule of starting polite with adults you have just met.',
      },
    ],
    visual: {
      title: 'One message, two deliveries, one polite request',
      description:
        'A reading sequence that turns a half-heard message into a repaired message without changing the subject. Follow the steps in order; nothing depends on colour.',
      steps: [
        'Hear the whole message once and note which part you actually caught',
        'Decide that the problem is delivery, not the topic and not the vocabulary',
        'Address the speaker with the polite plural imperative and its marker',
        'Listen for the same words a second time, aiming at the part you missed',
        'If the second delivery is still too fast, switch to the slower-speech request',
        'If the words are now clear but the meaning is not, treat that as a vocabulary problem',
      ],
    },
  },
  '12': {
    explanation:
      'The request in this lesson names one dimension of delivery and asks the speaker to change only that. Its verb is an imperative in the same polite form used by the repetition request, so it can be addressed to one unfamiliar adult or to several people without any change of shape. What differs is the word after the verb: a comparative adverb meaning more slowly. That word is the entire content of the request. It does not ask for a new topic, a translation, or simpler vocabulary. It asks for the same words at a lower rate. The polite marker closes the phrase and repeats the courtesy the verb already implies. Naming speed rather than announcing a failure to understand is a practical choice. A general request for help can be answered with a paraphrase, a translation, or an offer to switch to English, while a request about pace can only be answered by the same message arriving in segments you can follow. Slower speech also exposes the boundaries between words, which is exactly the information a learner loses at natural tempo. The guide marks stressed vowels in capitals, and the adverb carries the longest run of them, so it should not be swallowed.',
    example:
      'You recognize about half the words a colleague is saying about a schedule, but the stream arrives without seams and you cannot tell where one word ends and the next begins. Volume is not the problem, since you can hear every sound. Use the phrase, ga-va-REE-tye MYED-lyen-nye-ye pa-ZHA-lu-sta, and keep listening for seams rather than for meaning. The colleague slows down and two things change at once: the words become separable, and the stressed syllable of each word becomes audible again, which lets you match the written form to what you hear. Suppose a sentence is still opaque after it has been slowed. Now the problem is vocabulary rather than speed, and asking for slower speech again is the wrong repair; the useful move is to signal non-understanding and ask about the word itself. Telling those two failures apart is the skill this lesson teaches. Say the phrase at a natural pace with the marked stress intact and the marker unhurried, and notice that it is one short sentence rather than an apology for being a learner.',
    depth: {
      definitions:
        'Speed is the rate at which syllables are delivered. A comparative adverb expresses a higher degree of the same quality, in this case the form meaning more slowly. Clarity is the separability of words in connected speech, which is not the same as loudness. A word boundary is the edge where one word ends and the next begins. The polite imperative directs an adult or a group with the courteous shape of the verb. Phrase stress is the pattern of stressed and reduced syllables that lets a listener segment what is heard.',
      mechanism:
        'Natural Russian speech reduces unstressed vowels and runs words together, so a listener who is still learning the sound system loses the stressed syllables that identify words. Slowing the delivery restores those syllables without changing the vocabulary, which is why this request is more informative than a second identical hearing at full speed. The phrase is short for a reason: it has to be produced in the middle of a conversation that is already too fast for you, so two words plus the marker are enough. The polite imperative keeps the request from sounding like a demand made to a stranger, and the marker repeats the courtesy at the end, where the listener hears the sentence close. Treat the repetition request and this one as a sequence rather than as substitutes. Ask for a repeat when you caught nothing, ask for slower speech when you caught fragments, and ask for a specific word only after the sentence is slow and still opaque.',
      secondExample:
        'Consider two voices saying the same list of platform numbers. The first speaks at conversational speed and speeds up near the end, so you catch the platform and lose the direction. The second speaks at half the rate and holds the pitch steady, and platform, direction and change all arrive. The information was identical, and the difference was entirely in delivery. Now reverse the roles. Someone learning English asks you to speak more slowly, and you almost certainly do not repeat the same words louder; you pause between clauses and separate the words. The two moves are the same repair, which is why the phrase transfers without translation.',
      mistake:
        'The predictable error is to raise volume when the problem is speed, which tells a speaker that you are hard of hearing rather than that the message is arriving too quickly. Another is to ask for slower speech and then interrupt with a new question, abandoning the message the speaker was still delivering. A third uses the singular imperative with an adult you have just met, undoing the courtesy the marker supplies. A fourth treats a slowed sentence as proof of comprehension, when a slow sentence is a second chance to segment the stream rather than evidence that the meaning landed. Finally, running the adverb together and dropping its marked stresses makes it hard to recognize, and the listener may hear a different word rather than a request about pace.',
      application:
        'Take a thirty-second recording of speech at natural pace and transcribe what you catch on a first hearing. Then ask for slower speech with the phrase, and transcribe the same passage at reduced speed, marking the syllables you now recognize. Write the difference in words: which stretches moved from a blur to a boundary. Repeat with a second recording and check whether the same kinds of words remain blurred, because a repeated pattern points at vocabulary rather than at speed. Self-review checks the polite form, the marker, the stressed vowels in the adverb, and whether each request was answered by a change of pace rather than a change of subject.',
      summary:
        'Name the dimension that is failing. Slower speech preserves the message, exposes word boundaries, and leaves vocabulary gaps visible for a different repair.',
    },
    readings: [
      {
        title: 'Wikipedia, Russian phonology',
        url: 'https://en.wikipedia.org/wiki/Russian_phonology',
        note: 'Read the sections on vowel reduction and stress, which explain why unstressed syllables blur and why a slower delivery restores the cues a learner needs. This lesson turns that description into the request you make in the middle of a conversation and pairs it with the repeat request.',
      },
      {
        title: 'Wikipedia, Imperative mood',
        url: 'https://en.wikipedia.org/wiki/Imperative_mood',
        note: 'Read the discussion of polite and plural imperatives to see how one verb shape can address an adult courteously. The lesson adds the Russian adverb of pace and the reasoning that separates a speed problem from a vocabulary problem.',
      },
    ],
    visual: {
      title: 'Same sentence, two speeds, two different lessons',
      description:
        'A short diagnostic sequence for deciding whether to ask for slower speech or for something else. Read the steps in order; no step depends on hearing audio.',
      steps: [
        'Hear the sentence once and count how many whole words you can identify',
        'If you caught nothing, ask for a repetition first',
        'If you caught fragments, use the slower-speech request with its polite marker',
        'Listen at the reduced rate and mark where each word now begins and ends',
        'If a word is still unknown after the sentence is slow, ask about that word',
        'Do not repeat the speed request when the problem has become vocabulary',
      ],
    },
  },
  '13': {
    explanation:
      'A simple identity statement in Russian can consist of two pieces: the first-person pronoun and a noun. English inserts a form of be between them and treats the result as one sentence; Russian leaves that slot empty and the statement is complete without it. Nothing has been dropped or abbreviated. A present statement of identity, with a first-person subject and a noun naming what that subject is, is normally spoken in this two-part shape, and inserting an equivalent of am would not make it more correct. What the empty slot would have carried, person and tense, is already recoverable: the pronoun names the person, and the present moment is the default reading of an unmarked statement. Past and future statements do use a form of be, which is why the absence belongs to the present in these sentences rather than to the language as a permanent property. The noun in this example is the feminine form of the word for student, and it fits the speaker rather than the pronoun, because the pronoun carries no gender of its own. The stress guide puts the stress on the noun and leaves the pronoun short and reduced.',
    example:
      'You are at the first session of a language course and the teacher goes round the room asking who each person is. You answer with the two-part statement, ya stu-DYENT-ka, and the answer is complete: I am a student, in the feminine form a woman speaking about herself would use. Now consider what happens when the same meaning is forced into an English-shaped sentence. A learner who inserts an equivalent of am produces a third word the pattern does not need, and the result sounds like a translation of English rather than a statement in Russian. Suppose instead that a man gives the same answer. The pronoun stays and the noun changes to its masculine form, because the speaker changed and the situation did not. That is the useful observation: you are not conjugating a verb here, because there is no verb to conjugate. You are choosing a noun form that fits the person being described. Say the phrase with the stress on the noun and keep the pronoun brief.',
    depth: {
      definitions:
        'The first-person pronoun is the word for I. A zero copula is the absence of a verb in a slot where other languages require one such as be. An identity statement links a person to a category or description. Grammatical gender is the class a noun belongs to and the pattern its endings follow; the student noun here is feminine and a parallel masculine form exists. An unmarked present is a statement whose default reading is the current moment because nothing in its shape points elsewhere.',
      mechanism:
        'An English identity sentence carries three pieces of information: person, tense and category. Russian divides the work differently. Person comes from the pronoun, category comes from the noun, and present tense comes from the absence of any past or future marking. Because the pronoun already says I, a present-tense verb would repeat information rather than add it, and the pattern that omits it is the ordinary one rather than a shortcut. The same analysis shows where the pattern stops. When the statement moves to the past or the future, tense has to be carried by something explicit, so a form of be appears and the two-part shape becomes three-part. The practical habit is not to memorise an omission as an exception but to notice which piece of meaning needs an explicit carrier in a given sentence.',
      secondExample:
        'Change the category and keep the frame. A woman describing herself as a doctor uses the pronoun plus the feminine noun for doctor; a man uses the masculine form of the same noun. The pronoun never changes, because it names the speaker rather than the category. Now move the same statement into the past and the shape changes, since a form of be appears and carries the earlier time. Placing the present and past answers side by side for one person makes the empty slot visible as a slot rather than as a mistake, and it shows that the gap is filled by the verb once tense has to be marked.',
      mistake:
        'The first error is to insert an equivalent of am because the English sentence demands it, which is a translation habit rather than a Russian rule. The second is to choose the noun form by looking at the pronoun, since the pronoun has no gender to copy; the gender of the person described decides. The third is to generalise the present-tense omission and drop the verb from past and future statements as well. A fourth is to stress the pronoun because it comes first, following English intonation, when the stress in this phrase belongs on the noun. A fifth is to add an article-like word in front of the noun, importing a habit from Spanish or English; Russian has no article in this statement.',
      application:
        'Write the same identity statement four times, changing only the category: student, teacher, doctor and engineer, using the forms the course has supplied and flagging any noun whose gender you had to check against a dictionary. Then convert one of them into the past and into the future and mark on paper what appeared. Self-review checks the pronoun, the noun form that fits the speaker, the stress on the noun, and the absence of an invented verb in the present only. Explaining in English why the past needs a verb while the present does not is the strongest evidence that the pattern is understood rather than copied.',
      summary:
        'A present identity statement is pronoun plus noun. The verb is not missing from this pattern; the pattern itself is how present tense is marked.',
    },
    readings: [
      {
        title: 'Wikipedia, Zero copula',
        url: 'https://en.wikipedia.org/wiki/Zero_copula',
        note: 'Read the Russian paragraphs to see the present-tense omission described in general linguistic terms, including the contrast with languages that require a verb. This lesson adds the two-part identity statement, the stress pattern and the reason the past and future do carry a verb.',
      },
      {
        title: 'Wikipedia, Russian grammar',
        url: 'https://en.wikipedia.org/wiki/Russian_grammar',
        note: 'Read the sections on the noun and on the present tense to place this statement inside the wider system. The lesson narrows that material to one ordinary first-person statement and to the gender choice the speaker has to make.',
      },
    ],
    visual: {
      title: 'Two parts now, three parts later',
      description:
        'A comparison sequence for one identity statement across the present, the past and the future. Work through the steps in order and write each form as you go.',
      steps: [
        'Choose a person and a category, and check the grammatical gender of the category noun',
        'Write the present statement as pronoun plus noun with nothing between them',
        'Say it aloud with the stress on the noun and the pronoun reduced',
        'Convert the statement to the past and mark the verb that appears',
        'Convert it to the future and mark where the future marking sits',
        'Compare all three and state in English which piece of meaning needed a carrier each time',
      ],
    },
  },
  '14': {
    explanation:
      'English has a verb meaning to have and uses it for possession. Russian builds the same meaning from a different frame: a phrase that places something in the surroundings of a person, then an existence word, then the thing that exists. Word for word the frame reads as at me there is a book, and the polished English is I have a book. The phrase in front of the existence word is not a nominative subject but a form that marks the person as a location, and the thing possessed keeps its dictionary form because it is the item being asserted to exist. Three consequences follow. First, possession and location share machinery, which is why this statement can be heard as a claim about what is available around a person. Second, the frame is not reversible, because one part is a place and the other is an existing item. Third, negation and quantities are handled by changing the frame rather than by attaching a not to it, which is why this pattern becomes the base for a later lesson. In the guide the stress falls on the second syllable of the person form and on the existence word, not on the opening preposition.',
    example:
      'You are packing for a study session and someone asks whether you are ready. The assigned book is in your bag, so you answer with the frame, u mee-NYA YEST KNEE-ga, which is at me there is a book and is rendered as I have a book. Now move the same frame to another thing and another person. The person form changes with who possesses, the existence word stays, and the item named changes. Suppose instead the book is on a shelf at home and not in the bag. The frame is still available, but an honest answer is a negative one, and the negative version is not made by adding a not in front of the same sentence; the existence word is replaced and the item changes form, which is the next lesson on this level. For now, hear the positive frame as one unit of three parts rather than three words translated separately, and say it with the stress on the marked syllables while the opening phrase stays short.',
    depth: {
      definitions:
        'Possession here means that something is available in the sphere of a person, not that the person owns it as legal property. The existence word asserts that the item is present in that sphere. The possessor phrase marks the person in a form that is not the dictionary form, because the frame treats the person as a location rather than a doer. The possessed noun keeps its dictionary form because it is the item asserted to exist. The order in this model is fixed: possessor phrase, existence word, item.',
      mechanism:
        'The frame answers a question about availability. Its first part establishes whose surroundings are in view, its second part asserts that something is there, and its third part names the thing. Because the person is expressed as a location, the sentence has no grammatical subject of the kind English uses, and nothing agrees with the item beyond its own form. That is why a word-by-word translation produces an English sentence that sounds like a stage direction rather than a statement. The practical test is to ask what is being asserted: not that a person owns an abstract category, but that this item is present in the surroundings of that person now. The frame therefore suits a bag, a desk, a room or a schedule, and it describes temporary availability as naturally as ownership.',
      secondExample:
        'Two flatmates are getting ready to cook. The first says the frame with the item flour; the second says the same frame with salt, then with time, and all three sentences have the same three-part shape even though time is not a physical object. The frame treats an abstract resource exactly as it treats a book, which is what makes it productive rather than a phrase to memorise once. Now suppose the first flatmate owns flour but keeps it at another flat. The frame can still be used in the right setting, because what it reports is availability in the current sphere rather than a legal inventory.',
      mistake:
        'The commonest error is to translate word by word, conclude that a verb is missing and insert one, when the existence word already does that work. The second is to change the item into an object form as though the frame contained a verb of taking or giving; the item is asserted to exist and keeps the form the course supplied. The third is to reverse the frame and put the item first because English places the thing had after the verb. The fourth is to read the frame as a statement about ownership in every context, when it often reports only what is available now. A fifth is to stress the opening phrase so heavily that the existence word disappears, which turns an assertion into something closer to a question.',
      application:
        'Write four positive sentences with the frame: one for a physical item in your bag, one for an item on your desk, one for a document you can open now, and one for a resource such as free time. Read each aloud with the marked stress and then say in English what the sentence asserts. Self-review checks the possessor form, the existence word, the dictionary form of the item, and whether the English gloss reports availability rather than ownership. If you can produce all four but cannot explain why the person appears as a location, revisit the frame before moving to the negative version.',
      summary:
        'Russian states having as availability around a person: possessor phrase, existence word, item. The item keeps its dictionary form because it is asserted to exist.',
    },
    readings: [
      {
        title: 'Wikipedia, Possession (linguistics)',
        url: 'https://en.wikipedia.org/wiki/Possession_(linguistics)',
        note: 'Read the sections on predicative possession and on the locational strategy, which is the general pattern this Russian frame belongs to. This lesson adds the fixed three-part order, the stress pattern, and the reason a word-by-word gloss sounds like a stage direction.',
      },
      {
        title: 'Wikipedia, Russian grammar',
        url: 'https://en.wikipedia.org/wiki/Russian_grammar',
        note: 'Read the material on the construction that expresses having and on the case it uses for the possessor. The lesson keeps that material concrete with one frame about a book and explains why the possessed item stays in its dictionary form.',
      },
    ],
    visual: {
      title: 'Build the frame in three moves',
      description:
        'A construction sequence for producing the availability statement from parts instead of from a translation. Follow the steps in order and say each part aloud.',
      steps: [
        'Choose the person whose surroundings are in view and use the marked possessor form',
        'Add the existence word, keeping the stress on its single syllable',
        'Name the item in its dictionary form without changing it to an object form',
        'Say the whole frame once, keeping the opening phrase short and reduced',
        'Gloss the sentence in English as availability, not as ownership',
        'Swap the item for a resource such as time and check that the frame is unchanged',
      ],
    },
  },
  '15': {
    explanation:
      'The price question in this lesson has three parts, and each one contributes a single piece of meaning. The first is a question word meaning how much. The second points at the thing you mean, so you can ask about an object you are holding or nodding toward instead of describing it. The third is a verb meaning costs, in the shape that fits one item. Put together, the question asks for an amount, and the expected answer is a number, spoken alone or with a currency word. The question does not ask whether the item exists, whether it is available, or who made it, and a reply that offers any of those instead of a figure is an answer to a different question. Because the amount is the only missing piece, this is a good place to practise listening for numerals, which are short, run together at speed, and are the first thing a learner loses in background noise. The verb in this model fits a single item; ask about two items and the verb changes shape to fit the plural, which is a later step rather than a different rule. The guide marks the first syllable of the question word and the single syllable of the verb, so both ends of the phrase are stressed while the demonstrative in the middle stays light.',
    example:
      'You are at a stall where bags hang without price labels, and you lift one to ask about it. Hold it where the seller can see it, use the question, SKOL-ka EH-ta STO-eet, and let the demonstrative do the pointing so you never need the noun for bag. The seller answers with a number. Suppose you miss it because a bus went past. The right next move is the repeat request taught earlier in this level, not a guess, and not a nod that pretends to have understood. Suppose instead the seller answers with a word rather than a figure, for example that the item is the last one. That reply is not an answer to your question but a comment about stock, and it tells you the question was not heard as a price question. When you do catch a figure, say it back with a rising contour and watch for a nod, which turns a guess into a confirmed price. Say the phrase with the marked stresses intact and let the end of the question rise.',
    depth: {
      definitions:
        'A question word asks for the missing piece of information. A demonstrative points at a specific thing in the situation rather than naming it. The verb in this model means costs, in the shape that fits one item. A numeral is the word for a number. Currency is the unit a numeral refers to, which may be spoken or left to context. Intonation is the pitch movement that separates a request for information from a statement.',
      mechanism:
        'Each part of the phrase removes a different ambiguity. Without the question word the sentence would be a statement about a known price, without the demonstrative you would be asking about cost in the abstract, and without the verb you would have a quantity unrelated to price. The demonstrative does the work a noun does in English, which is why the question can be asked while pointing at a thing whose name you do not know. The verb agrees with the item, so the same question aimed at a plural set needs a different ending on the verb and nothing else changes. Since the expected answer is a short numeral, the listening target is narrow, and a learner who misses the numeral should treat that as a cue to ask for a repeat rather than to accept a plausible figure.',
      secondExample:
        'Compare two stall visits. In the first you hold one bag and ask with the singular verb, and the answer is one number. In the second you hold up a pair of gloves, and the verb changes to fit the plural while the question word and the demonstrative stay exactly as they were. Now compare a shop that prints its prices on every item. The same question is still possible but no longer necessary, which shows that the phrase is a tool for a specific gap in the situation rather than a formula for shopping in general.',
      mistake:
        'The first error is to add the noun for the object while also pointing at it, which lengthens the question and invites a correction of the noun instead of a price. The second is to accept a guessed figure rather than asking for a repeat, which is a listening failure disguised as comprehension. The third is to keep the singular verb for a plural item, which sounds like a question about one of the objects. A fourth is to treat a comment about stock, size or condition as if it were the price, and leave without the number you asked for. A fifth is to flatten the contour so the question sounds like an assertion that the price is known.',
      application:
        'Set out five objects with hidden price labels and ask the question for each, writing down the answer you hear. Then reveal the labels and mark which figures you recovered exactly. For every miss, decide whether the failure was the numeral, the order of the phrase, or noise in the room, and practise only that piece. Self-review checks the question word, the pointing demonstrative, the verb shape that matches the number of items, and a rising contour at the end. Finish by explaining in English what the question does not ask, since ruling out wrong answers is part of understanding a question.',
      summary:
        'The price question asks for one missing piece, an amount. The question word, a pointing demonstrative and the verb meaning costs are enough when the object is in sight.',
    },
    readings: [
      {
        title: 'Wikipedia, Interrogative word',
        url: 'https://en.wikipedia.org/wiki/Interrogative_word',
        note: 'Read the sections that separate question words asking for an amount from those asking for a choice or an identity. This lesson applies that contrast to the Russian price question and adds the pointing demonstrative that lets you ask without naming the object.',
      },
      {
        title: 'Wikipedia, Russian grammar',
        url: 'https://en.wikipedia.org/wiki/Russian_grammar',
        note: 'Read the material on numerals and on verb agreement to see why the verb in the price question changes with the number of items. The lesson keeps to one stall scenario and to the listening problem of short numerals at speed.',
      },
    ],
    visual: {
      title: 'Ask a price with three parts and one listening target',
      description:
        'A stall sequence that separates forming the price question from hearing its answer. Work through the steps in order.',
      steps: [
        'Hold or point at the single item so the demonstrative can carry the reference',
        'Say the question word, the demonstrative and the verb meaning costs in that order',
        'Keep the marked syllables stressed and let the contour rise at the end',
        'Listen for one numeral rather than for a sentence',
        'If the numeral is lost, ask for a repetition instead of guessing',
        'Say the figure back with a rising contour and wait for confirmation',
      ],
    },
  },
  '16': {
    explanation:
      'This request in a cafe is two words and neither of them is a verb: the item, then the polite marker. The missing verb is not an omission to repair. In a service setting where the whole exchange is already about bringing something, naming the item with the marker is a complete and polite request, and the understood action is supplied by the situation rather than by grammar. What carries the teaching is the form of the noun. The item is not in the shape you would find it in a dictionary; it carries the ending that marks it as the thing directly affected by the understood action, the object being asked for. The dictionary form and the request form differ in their final vowel, and using the dictionary form here sounds like a label being read aloud rather than a request made to a person. The marker after the noun is the same word that means please in a request and you are welcome after thanks, so the phrase is courteous without an added sentence. Order matters in this model: item first, marker second, with no verb between them and no article in front of the noun, since Russian has no article to supply.',
    example:
      'You are sitting at a cafe table and the server stops beside you. You look up and use the phrase, VO-du pa-ZHA-lu-sta, and the server leaves to fetch the item. Nothing in those two words says bring, or I would like. The situation supplies that, and the object ending says that water is what the action should land on, while the marker keeps the request polite rather than a bare item recited at a stranger. Now notice what changes when you want two items. The model is extended by naming the second item as well, and the request stays a list of objects with one marker at the end rather than one marker per item. Finally, compare a request made without the marker. It is still understood, and it sounds like an order, which shows that the marker is doing social work rather than grammatical work. Say the phrase with the stress on the first syllable of the item name and on the marker, and do not clip the ending that marks the request form.',
    depth: {
      definitions:
        'The dictionary form of a noun is the shape used for naming it, in this case the form ending in a full vowel. The object form is the shape a noun takes when it is the thing directly affected by an action, here the thing being asked for. The polite marker is the word that softens a request and can also answer thanks. Ellipsis in a request is the omission of a verb the situation supplies. Articles are words such as a or the, which Russian does not use in this phrase.',
      mechanism:
        'The phrase works because the setting supplies an action that everyone in it already assumes. Given that assumption, the only thing the customer needs to contribute is which item, and the marker that makes the contribution polite. The object ending signals that the item is the target of the understood action rather than its performer, which is the same distinction the course will later use with visible verbs. A noun left in its dictionary form leaves the role of the item to be inferred from the situation alone, and while that is often enough in a cafe it stops working the moment the sentence gains a real verb. So the phrase is not a shortcut for learners; it is an ordinary request whose verb happens to be recoverable.',
      secondExample:
        'Imagine the same two words said in two settings. In a cafe they fetch the item. At the kitchen counter of a friend the same phrase is a request to be handed it, and the friend may simply point at the tap. Now imagine them said in a shop that sells bottled drinks. There the phrase is a purchase request rather than a glass of tap water, and the same object form plus marker works with a different understood action. The words have not changed and the request has not changed in structure; only the action that the situation supplies has changed.',
      mistake:
        'The first error is to use the dictionary form of the item, which reads as a label rather than as a request. The second is to put the marker first, copying English please at the front of a sentence. The third is to insert an English-shaped verb phrase because the request feels incomplete without one, which produces a longer sentence than the setting calls for and often the wrong verb form. A fourth is to add an article in front of the noun, importing a habit from English or Spanish. A fifth is to assume the phrase is universal and use it for requests where no action is understood, such as asking a stranger for directions.',
      application:
        'Write the two-word request for three items the course has supplied, then say each aloud and mark the ending that carries the object role. Next, write the same requests with the marker removed and describe in English how the tone changes. Then write one full sentence request with an explicit verb and compare the two shapes. Self-review checks the object ending, the position of the marker, the absence of an article, and whether each request was said with the stress the guide marks. If the object ending feels arbitrary, revisit the pairing of dictionary form and request form as two shapes of one noun.',
      summary:
        'In a service setting the item plus the polite marker is a complete request. The noun carries the object ending because it is what the understood action should produce.',
    },
    readings: [
      {
        title: 'Wikipedia, Accusative case',
        url: 'https://en.wikipedia.org/wiki/Accusative_case',
        note: 'Read the Russian section to see the ending that marks a noun as the direct object, which is the change this request relies on. The lesson adds the service-setting ellipsis, the position of the marker, and the reason a dictionary form sounds like a label.',
      },
      {
        title: 'Wikipedia, Ellipsis (linguistics)',
        url: 'https://en.wikipedia.org/wiki/Ellipsis_(linguistics)',
        note: 'Read the opening discussion of context supplying omitted material to see why a request can be complete without a verb. This lesson applies that idea to ordering in a cafe and explains which element of the phrase is doing the grammatical work instead.',
      },
    ],
    visual: {
      title: 'From a label to a request in two moves',
      description:
        'A construction sequence for the two-word cafe request. Follow the steps in order and say each phrase aloud.',
      steps: [
        'Name the item and check that it carries the ending for a thing acted on, not the dictionary ending',
        'Add the polite marker after the item, never before it',
        'Leave the understood action unsaid, because the setting supplies it',
        'Say the phrase with the marked stress and an unhurried final marker',
        'Extend to a second item by naming both and keeping one marker at the end',
        'Compare the same words without the marker and describe the change in tone',
      ],
    },
  },
  '17': {
    explanation:
      'The sentence in this lesson is two words: the pronoun and a past-tense verb. The verb carries two pieces of information that English divides between an auxiliary and word order. It says that the action happened before now, and it says that the person acting is grammatically feminine. Russian past-tense singular forms are built from a stem plus an ending that marks gender, so the same verb appears in one shape for a feminine subject, another for a masculine subject, and a third for a plural subject. The pronoun carries no gender at all, which is why the verb has to supply it, and a listener learns from the ending whether the speaker is a woman or a man. None of this measures the person. A grammatical gender is a class a word belongs to, and the feminine ending says only that the subject is feminine, in the same way that a plural ending says only that there is more than one participant. The activity reported is ordinary reading in the past. This sentence does not say what was read, how much of it, or whether the reading finished, because those are separate choices that the course makes later with objects and with aspect.',
    example:
      'A woman is asked at a study group what she did the previous evening, and she answers with the two-word sentence, ya chee-TA-la: I read, or I was reading, reported in the past with the feminine ending. Notice what the answer contains. It places the activity in the past, it identifies the actor as feminine through the verb ending, and it names the activity. It does not name a text, so a listener may ask what she read. It does not claim that the whole text was finished, so a question about the end of the story is still open. Now suppose a man gives the same answer. The pronoun is unchanged and the verb loses the final vowel of the feminine form, which is the entire visible difference between two speakers reporting the same kind of evening. Suppose a group answers instead: the verb takes its plural shape and the gender contrast disappears. In all three versions the ending tracks the subject, never the object and never the activity.',
    depth: {
      definitions:
        'The past tense locates an action before the moment of speaking. Grammatical gender is a noun class that controls the shape of related words; the verb ending here marks a feminine subject. The stem is the part of the verb that carries its meaning. An ending, also called a suffix in this context, is the grammatical piece attached to the stem. Agreement is the matching of such features between related words. Plural marks more than one participant and neutralises the singular gender contrast.',
      mechanism:
        'The past pattern attaches a marker to the verb stem, and that marker varies with the gender and number of the subject rather than with the person. That is why first person and third person look identical in these forms, and why the pronoun does not need to change when the speaker changes. Agreement runs from subject to verb, so nothing about the object can alter the ending. The feminine and the masculine versions of the verb keep the stress on the same syllable, which means the contrast is carried by the ending alone and a listener hears it clearly even at speed. Because the plural form does not encode gender in the singular way, a group report loses that information, and a listener who needs it must get it from context.',
      secondExample:
        'Consider two notes left on a kitchen table after a shared evening of study. The first is written by a woman and reads as the two-word sentence with the feminine ending; the second is written by a man and reads with the masculine ending. Someone arriving later can tell from the notes who was in the flat, because the verb agrees with the writer. Now imagine the same notes reporting an activity performed by two people. The plural verb makes the notes identical, and the identity of the writers has to come from a name or a signature instead of from the verb.',
      mistake:
        'The first error is to read the feminine ending as a comment on the person, when it encodes grammatical gender only. The second is to let the ending follow the object, so that a noun read becomes the controller of agreement. The third is to import an English auxiliary and produce a three-word past statement. A fourth is to use the masculine form for every speaker as a neutral default; it is not neutral, it reports a masculine subject. A fifth is to assume that the same shape reports completion, when past time and finished action are separate questions.',
      application:
        'Write the two-word past statement for a feminine speaker, a masculine speaker and a group, then underline the part of the verb that changes and circle the part that stays. Read each aloud and check that the marked syllable stays stressed in all three. Then explain in English what the sentence leaves unspecified: the object, the amount read, and whether the reading finished. Self-review checks that the ending matches the subject, that the pronoun is brief, and that no unsupported claim about completion has been added to the gloss.',
      summary:
        'A Russian past-tense singular verb agrees with its subject in gender, so the feminine ending reports a feminine actor rather than saying anything about how well the reading went.',
    },
    readings: [
      {
        title: 'Wikipedia, Russian verbs',
        url: 'https://en.wikipedia.org/wiki/Russian_verbs',
        note: 'Read the past-tense section, which lays out the stem plus gender or number marker pattern used here. This lesson keeps to one two-word sentence and explains why the pronoun does not need to carry the gender and why the object cannot control the ending.',
      },
      {
        title: 'Wikipedia, Grammatical gender',
        url: 'https://en.wikipedia.org/wiki/Grammatical_gender',
        note: 'Read the sections that distinguish grammatical gender from social or personal qualities. This lesson applies that distinction to the reading verb and shows where a learner should look to find out which ending a given speaker uses.',
      },
    ],
    visual: {
      title: 'One verb, three subjects, one visible change',
      description:
        'A comparison sequence that isolates the agreement ending in a past reading statement. Work through the steps and write each version as you go.',
      steps: [
        'Write the pronoun, which stays the same for every singular speaker',
        'Attach the past marker and the feminine ending for a feminine subject',
        'Repeat with the masculine ending and note that only the ending changed',
        'Repeat with a plural subject and note that the gender contrast disappears',
        'Say all three versions with the same stressed syllable inside the verb',
        'State in English what the sentence never claims: an object, a quantity, or a finished reading',
      ],
    },
  },
  '18': {
    explanation:
      'This future statement is built from two verbs: a future form of be and an infinitive. The first carries the person and the future time, and the second names the activity without agreeing with anyone. That construction is the ordinary way to put an activity, rather than a result, into the future. English will read conceals this structure, because one word carries both the time and the activity. The Russian model keeps them apart: the auxiliary changes for person, and the infinitive stays in its dictionary shape whoever is reading. What the sentence asserts is that reading will happen. It does not assert that a book will be finished, that a whole chapter will be covered, or that the reading will be easy. That distinction matters in practice. If you are promising to spend an evening with a book, this is the shape that fits. If you are promising that a specific book will be finished, the course has a different construction for a bounded result, and that one uses a single verb rather than an auxiliary plus an infinitive. Choosing between the two is a decision about what you are committing to, not about how confident you want to sound.',
    example:
      'Two learners are arranging a study evening. The first says: tomorrow I will read, using the model, ya BOO-du chee-TAT, which pairs the future form of be with the infinitive of read. The commitment is to an activity, and if the plan is to spend two hours with a book about a subject that will then be discussed, the promise has been met even if the last page is untouched. Suppose the second learner instead undertakes to have finished the book before the session. That is a different promise and it does not use this model. Now suppose the plan changes and only half an hour is available. The first sentence can still be said, because it never claimed an endpoint; the second would have to be withdrawn. Notice too that the auxiliary is the part that changes if a different person makes the promise, while the infinitive does not move at all.',
    depth: {
      definitions:
        'An infinitive is the dictionary form of a verb, which names an activity without agreeing with anyone. An auxiliary is a helping verb that carries grammatical information such as time and person for another verb. Imperfective names the way this construction presents an activity, as ongoing or repeated rather than as a bounded whole. A bounded event is one presented with a limit or endpoint. A promise is a commitment made by a speaker, and its content depends on the verb construction chosen.',
      mechanism:
        'The two parts divide the labour. The auxiliary is finite: it changes for the person who will act and it carries the future time that the infinitive cannot carry on its own. The infinitive stays in one shape, which is why the same future phrase can be rebuilt for another person by changing only the first word. Because the activity is presented rather than a bounded result, this construction suits plans measured in time: an evening of reading, a weekly habit, a period set aside. The construction also leaves the object open. A sentence of this shape does not need a book named at all, and if one is named it does not thereby become the object of a completed action. That is why the model sounds weaker than an English promise to finish, and why the difference is grammatical rather than a matter of enthusiasm.',
      secondExample:
        'Consider two calendar entries for the same evening. The first says simply that reading is planned between seven and nine, and the activity-focused model expresses it exactly. The second says that a chapter will be finished by nine, which is an endpoint claim and needs a different verb construction. On the evening itself the difference becomes visible: the first entry is satisfied by two hours with the book, the second is satisfied only by a reachable endpoint. Both entries refer to the same clock time and the same object, and the difference between them is what each one claims about the boundary of the event.',
      mistake:
        'The first error is to translate the model as though it guaranteed completion, which inflates the promise beyond what the grammar carries. The second is to drop the auxiliary and use the infinitive alone in the future, which leaves an unfinished phrase. The third is to make the infinitive agree with the person, creating a form the construction does not have. A fourth is to treat the future construction as a stylistic upgrade over the result-focused one, when the two make different commitments. A fifth is to assume that a statement about future activity cannot be sincere unless it ends with a finished object, as though time spent were not itself the plan.',
      application:
        'Write two plans in English for the same evening: one that allocates time for reading, one that promises to finish a named book. Decide which one the model in this lesson expresses and why. Then rebuild the sentence for a different person and note which word changed. Self-review checks the auxiliary, the unchanged infinitive, the absence of an endpoint claim, and the stress marked in the guide. Finish by stating in English what a listener still does not know after hearing the sentence, since that list is what the later construction exists to fill.',
      summary:
        'The ordinary future activity is a future form of be plus an infinitive. It places reading in the future without promising that a book will be finished.',
    },
    readings: [
      {
        title: 'Wikipedia, Future tense',
        url: 'https://en.wikipedia.org/wiki/Future_tense',
        note: 'Read the section on compound or periphrastic futures, where an auxiliary carries the grammatical information and a non-finite verb names the activity. This lesson applies that shape to Russian and explains why the infinitive never agrees with the person.',
      },
      {
        title: 'Wikipedia, Grammatical aspect',
        url: 'https://en.wikipedia.org/wiki/Grammatical_aspect',
        note: 'Read the distinction between an activity presented without a boundary and an event presented as bounded. This lesson uses that distinction to explain why the future reading phrase promises activity rather than a finished book.',
      },
    ],
    visual: {
      title: 'Split the future into time and activity',
      description:
        'A two-part construction sequence for the future activity statement. Work through the steps in order and write the sentence at each stage.',
      steps: [
        'Start with the person who will act and choose the future form of be that fits',
        'Add the infinitive and leave it unchanged whoever is reading',
        'Say the whole phrase with the stress on the marked syllable of each part',
        'State in English what the sentence promises: a period of reading, not a finished text',
        'Change only the auxiliary to move the promise to another person',
        'Note that finishing a named book would need a different verb construction',
      ],
    },
  },
  '19': {
    explanation:
      'The verb in this phrase does not mean go in general. Russian motion verbs encode two things that English leaves to other words: how the travel happens, and whether the journey is presented as one directed movement or as a repeated pattern. The verb here is the walking member of such a pair, so the phrase already rules out a bus, a taxi and a train, and a listener never has to ask how you are travelling. It is also the member that presents a single journey in one direction, which suits either what you are doing at this moment or a plan you are about to carry out. The destination is not a preposition plus a noun in this model. Home is named by a special destination word of its own, so the phrase cannot be rebuilt by substituting a different noun without changing the form of the destination as well. Nothing in the sentence says the journey is habitual, and nothing says you have arrived. It reports one walk, in one direction, with a known endpoint, and it leaves the return journey unmentioned.',
    example:
      'You leave a cafe, pull your coat on outside, and say the phrase, ya ee-DOO da-MOY, to the friend still sitting at the table. The friend understands three things at once: you are travelling on foot, you are on your way now, and the destination is home. Nothing in the sentence needed to spell out any of those, because the walking verb carries the mode of travel and the directed form carries the single journey, while the destination word carries home. Suppose you were instead taking a taxi and said the same sentence. That would be a mismatch, and a listener would take it either as a joke or as a mistake, because the verb has already claimed that you are walking. Suppose you were describing a journey home that you make every evening at the same time. This phrase is not that report either, since it presents one directed leg. Say the phrase with the marked stress on the second syllable of the verb and on the destination word, and keep it short, because it is a sentence of two words rather than a description of a route.',
    depth: {
      definitions:
        'A motion verb is a verb of going or travelling. Russian motion pairs separate the way of travelling, here on foot, from patterns of movement. A directed journey is one movement along one route on one occasion. A habitual pattern is repeated or round-trip movement, which uses the other member of the pair. A destination word names an endpoint and may inflect differently from an ordinary noun. Aspect is the presentation of an event with or without a boundary, a separate question from mode of travel.',
      mechanism:
        'English leaves the mode of travel to a phrase such as on foot or by car, so the verb go is compatible with any of them. Russian builds the mode into the verb, which means the choice of verb is a claim about how you are moving before it is a claim about where. The same system carries the directed pattern, so the verb chosen here also asserts a single journey rather than a routine. That double load is why a learner cannot substitute a noun for the destination and keep the sentence, and why a train journey described with this verb sounds wrong rather than merely unusual. The absence of an arrival claim is a third piece of information the sentence declines to provide, and it matters when the sentence is used as an update rather than as a report of a completed trip.',
      secondExample:
        'Two colleagues leave the same building at the same time. One says the model phrase and disappears down the street on foot; the other says a sentence naming a bus route and waits at the stop. Both are going somewhere, and the two sentences are not interchangeable, because each verb has already committed to a way of travelling. Now imagine the walking colleague is stopped by a phone call and turns back. The sentence remains a true report of what he was doing when he said it, since it never claimed that the walk was completed, and a later update is a new sentence rather than a contradiction.',
      mistake:
        'The first error is to treat the phrase as a generic way of saying I am going anywhere, and then use it for a car journey, where the mode of travel contradicts the verb. The second is to attach an ordinary noun for a different destination and expect the sentence to work; the destination in this model has its own form and cannot be swapped mechanically. The third is to use this phrase for a daily routine, which is the other member of the motion pair. A fourth is to read the sentence as a claim that you have arrived home, when it only reports movement toward home. A fifth is to add an English-style preposition for to a destination word that does not take one.',
      application:
        'Write three versions of the same departure in English: walking home now, taking a taxi home now, and going home by train every evening. Decide which one the model phrase expresses, and say what would have to change for the other two. Then say the model aloud with the marked stress and add one sentence in English describing what a listener now knows and what remains unknown. Self-review checks the walking verb, the single directed journey, the special destination form, and the absence of an arrival claim.',
      summary:
        'The directed walking verb claims both the mode of travel and a single journey, so this phrase means going home on foot now, not a routine and not a completed trip.',
    },
    readings: [
      {
        title: 'Wikipedia, Russian verbs',
        url: 'https://en.wikipedia.org/wiki/Russian_verbs',
        note: 'Read the section on verbs of motion, which sets out the walking pairs and the contrast between a single directed journey and repeated movement. This lesson keeps the pair concrete with one departure and explains why the destination word in it is not an ordinary noun phrase.',
      },
      {
        title: 'Wikipedia, Russian grammar',
        url: 'https://en.wikipedia.org/wiki/Russian_grammar',
        note: 'Read the material on how Russian expresses direction and destination, including the forms that behave differently from ordinary nouns. The lesson adds the practical rule that the mode of travel is carried by the verb rather than by a separate phrase.',
      },
    ],
    visual: {
      title: 'Decide the route before the destination',
      description:
        'A decision sequence for choosing the right going verb before saying where you are going. Follow the steps in order.',
      steps: [
        'Decide whether you are travelling on foot or by vehicle, because the verb encodes it',
        'Decide whether this is one directed journey or a repeated routine',
        'Choose the verb that matches both answers before choosing any other word',
        'Name the destination in the form that verb and destination require',
        'Say the phrase and check that nothing in it claims you have arrived',
        'Describe in English what the sentence still leaves open about the trip',
      ],
    },
  },
  '20': {
    explanation:
      'This sentence joins two clauses with a connective meaning because, and the clauses do different jobs. The first expresses a preference: a verb of liking followed by an infinitive naming the activity that is liked. The second gives the reason: a short evaluative statement about the activity, in which a demonstrative pronoun refers back to the activity just named and an adjective supplies the evaluation. The second clause is not a new topic and not a question. It exists to answer the implicit question of why the preference holds. Two features of the construction are worth naming. First, the liking verb takes an infinitive rather than a noun here, so the thing liked is an activity rather than an object. Second, the reason clause has no present-tense verb of the am or is kind, exactly as in the identity statement earlier in this level, so the evaluation is expressed as pronoun plus adjective. Replace the adjective and the whole sentence changes its justification while the frame stays intact. The guide marks three stresses, and the longest word carries the last of them.',
    example:
      'A classmate asks why you keep turning up to a reading group that has no credit attached to it. You answer with the sentence, ya lyub-LYU chee-TAT pa-ta-MOO shta EH-ta een-tee-RYES-na: I like to read, because it is interesting. The first clause names a preference and its object, which is an activity rather than a book. The second clause does not add a fact about the world; it explains the preference, which is what the connective promised. Now suppose the classmate asks about the specific book you are carrying. The same sentence does not answer that question, because the liking is aimed at the activity rather than at one title. Suppose instead you replace the final adjective with a different evaluation, for example that reading is useful. The frame survives untouched and the reason changes, which shows which part of the sentence does which job. Say it as one sentence with the three marked stresses and avoid a pause after the connective.',
    depth: {
      definitions:
        'A preference is a statement of liking or choosing. An infinitive names an activity without agreeing with anyone. A connective is a word that links clauses and states the relation between them, in this case the relation of reason. A demonstrative pronoun points back at something already mentioned. An evaluation is an adjective statement about a quality, and in this clause it appears without a present-tense verb of being.',
      mechanism:
        'The connective is what turns two statements into one argument. Without it, the same two clauses would sit side by side as unrelated remarks, one about liking and one about interest. With it, the second clause becomes the support for the first, and a listener hears the sentence as an explanation rather than a list. The liking verb taking an infinitive narrows the preference to an activity, which is why the sentence can stand without naming a text. The reason clause then evaluates the activity itself, using a pronoun that refers to the whole activity rather than to any noun inside it. Because the reason clause has no verb of being, the evaluation reads as a general quality of reading rather than as a claim about one occasion, which is precisely what a reason for a habit needs to be.',
      secondExample:
        'Two people explain the same weekly habit. The first says that reading is interesting, giving the reason this lesson teaches; the second says that reading is tiring, keeping the frame and only changing the adjective. Both are reasoned preferences, and they predict different behaviour: the first person is likely to keep the appointment, the second may skip it. Now move the same structure to another activity, such as walking or cooking, with the infinitive swapped. The frame holds, which shows that the sentence is a pattern for giving reasons rather than a phrase about books.',
      mistake:
        'The first error is to use a noun after the liking verb when the intent is an activity, which changes what is liked. The second is to drop the connective and leave two sentences side by side, so the reason no longer explains anything. The third is to insert a present-tense verb of being into the reason clause, importing English syntax into a clause that does not need one. A fourth is to add a question mark by mistake, turning a reason into an interrogation. A fifth is to stress every word equally, when the guide marks three syllables and the rest of the clause is reduced.',
      application:
        'Write the sentence once as given, then produce two variations by changing only the final adjective. For each version, add one sentence in English about what the preference predicts, such as what you do when the reading is difficult. Then produce one variation that changes the activity rather than the evaluation, keeping the sentence otherwise identical. Self-review checks the liking verb with its infinitive, the connective, the verbless reason clause, and the marked stresses. Explaining which part of the sentence carries the reason is the check that matters, since the frame can be reproduced without the argument being understood.',
      summary:
        'Two clauses and one connective turn a preference into an argument: the liking verb names the activity and the verbless reason clause evaluates it.',
    },
    readings: [
      {
        title: 'Wikipedia, Conjunction (grammar)',
        url: 'https://en.wikipedia.org/wiki/Conjunction_(grammar)',
        note: 'Read the treatment of subordinating conjunctions, which is the class the connective in this sentence belongs to, and note how they mark one clause as the reason for another. This lesson adds the Russian frame, the verbless evaluative clause and the marked stress pattern.',
      },
      {
        title: 'Wikipedia, Russian grammar',
        url: 'https://en.wikipedia.org/wiki/Russian_grammar',
        note: 'Read the sections on clause structure and on the absence of a present-tense copula, which explain why the reason clause needs no verb of being. The lesson applies both points to one sentence about reading and keeps the reasoning small enough to say aloud.',
      },
    ],
    visual: {
      title: 'Turn a preference into a reason',
      description:
        'A clause-building sequence for the reasoned preference. Work through the steps in order and say the whole sentence at the end.',
      steps: [
        'State the preference with the liking verb and an infinitive naming the activity',
        'Add the connective that marks the next clause as a reason',
        'Point back at the activity with the demonstrative pronoun',
        'Add the evaluative adjective and leave out any present-tense verb of being',
        'Say the sentence with the three marked stresses and no pause after the connective',
        'Swap the adjective once and describe how the argument changes',
      ],
    },
  },
  '21': {
    explanation:
      'The word in this lesson names a thin fried pancake, and it is also a very common mild exclamation. The two uses are one word rather than two words that happen to look alike, and only the situation tells a listener which is meant. The exclamatory use belongs to familiar, informal speech. It is not part of the core obscene vocabulary, and its function there is euphemistic: it stands in for a stronger word that begins with a similar sound, which is why it can be said in front of children, at work, or in a message to a colleague when the stronger word could not. That is what the intensity grade of one out of five records. What the word expresses as an exclamation is mild frustration, mild annoyance, or a small piece of bad luck, and when it is aimed at all it is aimed at the situation rather than at a person. A missed bus, a dropped pen, a queue that closes at the last moment are its natural occasions. Said in a kitchen while a pan is hot, the same word can be a plain reference to food, so context here is not decoration, it is the interpretation.',
    example:
      'Fictional dialogue. A says in English that they missed the bus and will be twenty minutes late. B replies with the single word, BLEEN, and nothing else. The reply is not a request for pancakes and it is not a question about breakfast. It acknowledges that the situation is annoying and it does so mildly, which is exactly why it is the word B chose rather than a stronger one. Now move the same word into a kitchen. Someone is frying pancakes and says the word while pointing at the pan, and the sense is the food, because nothing in the situation is going wrong. Between those two scenes there is a third: a person who drops a full plate and says the word while looking at the floor. The situation is the bad event, so the reading is the exclamation, and a listener who knows the language takes the interpretation from the scene rather than from the word. Say it as one short exclamation with the vowel long and the stress unmissable.',
    depth: {
      definitions:
        'An interjection is a word that expresses a reaction and does not combine with a sentence grammatically. A euphemism is a milder word substituted for a stronger or more offensive one. Intensity grading in this level runs from one, mild but informal vocabulary, to five, extremely obscene. Core obscene vocabulary, called mat, is the layer of Russian profanity that polite speech avoids entirely. Register is the fit between a word and a setting.',
      mechanism:
        'The euphemistic effect depends on sound rather than on meaning. A word that begins like a stronger obscene word can stand in its place without carrying its weight, and a listener hears the reaction without hearing the profanity. That is why the pancake word became available for this use and why it travels so widely in informal Russian. It also explains the limits. The substitution works because the setting is already informal, so using it in a formal document or in a first meeting with an official still reads as slang. The literal sense never disappears, which is why a kitchen can flip the interpretation instantly and why the word is a reliable source of jokes. Both readings are the same lexical item, and the listener resolves them from what is happening.',
      secondExample:
        'Consider a group of colleagues after a presentation file fails to open. One says the word, and everyone understands that the failure is being acknowledged rather than solved. Later at lunch the same word is used while a plate of pancakes is set down, and it names the food. A learner listening to both exchanges hears one sound twice and has to choose between two readings, and the choosing is the skill. A third scene sharpens the point: someone says the word while a colleague is describing a cancelled train, and the reply means the news is annoying, not that the speaker wants breakfast.',
      mistake:
        'The first error is to translate the word as its food sense in every context, which turns an expression of frustration into a menu item. The second is the reverse, hearing an insult or a serious obscenity in a mild word and misjudging both the speaker and the setting. The third is to assume that because it is not core obscene vocabulary it is safe in every situation; it remains informal. A fourth is to look for a person as the target when this exclamation is aimed at events. A fifth is to give the word English length and rhythm, flattening the long stressed vowel that makes it recognizable.',
      application:
        'Collect three short scenes from the course in which the word appears and label each one either food or reaction, writing one line of evidence for the label. Then write two dialogues of your own, one where the word names a pancake and one where a small disaster happens, and read both aloud with the same stress but different intonation. Self-review checks the literal sense, the exclamatory sense, the register, and whether the interpretation was supported by the scene rather than guessed. Finish by stating in English why a milder word can be used where the stronger one would be unacceptable.',
      summary:
        'One informal word names a pancake and also serves as a mild euphemistic exclamation, and the situation decides which reading a listener takes.',
    },
    readings: [
      {
        title: 'Wikipedia, Euphemism',
        url: 'https://en.wikipedia.org/wiki/Euphemism',
        note: 'Read the sections on euphemisms used to avoid profanity and on how context governs whether the substitution is understood. This lesson applies that account to one Russian word that also has an everyday food meaning and grades its force at one out of five.',
      },
      {
        title: 'Wikipedia, Mat (Russian profanity)',
        url: 'https://en.wikipedia.org/wiki/Mat_(Russian_profanity)',
        note: 'Read the opening description of the core obscene layer so that the boundary graded in this lesson is clear, then look at the discussion of milder substitutes. The lesson supplies one concrete mild case and the rule that the scene, not the dictionary, selects the reading.',
      },
    ],
    visual: {
      title: 'One word, two readings, one decision',
      description:
        'A short interpretation sequence for deciding whether the exclamation is food or reaction. Follow the steps in order.',
      steps: [
        'Hear the word and note what is physically happening in the scene',
        'Check whether anyone is naming or handling food',
        'Check whether something has just gone wrong for the speaker',
        'If nothing has gone wrong, take the food reading',
        'If a small disaster just occurred, take the exclamation reading',
        'State the register in English: informal and mild, not core obscene vocabulary',
      ],
    },
  },
  '22': {
    explanation:
      'The word in this lesson is a noun meaning fool or idiot, grammatically masculine, and its force depends entirely on how it is aimed. Described in the third person it is an evaluation of intelligence. Used to address someone directly it is an insult delivered to that person, and the difference between those two acts is the teaching point here. English draws the same line, which is why the lesson contrasts calling a decision mistaken with calling a person the word. The first disagrees with an action and leaves the person standing. The second attacks the person and makes the disagreement secondary. This sits at intensity two of five: it is insulting, it is not part of the core obscene vocabulary, and it is common enough that a learner meets it quickly in films and in arguments. It is still not neutral. In a professional or formal setting the word ends a conversation rather than advancing it, and grammatical accuracy does not change that. The label masculine describes the noun class, and a related feminine form exists, so the choice between them adds a further layer to what is being said about a person.',
    example:
      'Fictional scene. Two flatmates have argued about a bill, and the argument stops being about the bill. One of them says the single word, du-RAK, and walks out. Nothing in that word discusses the bill, the payment, or who was right. It moves the exchange from a disagreement about evidence to a judgement about the other person, and the argument cannot easily return to the bill afterwards. Compare the English alternative: that decision was mistaken. The English sentence evaluates an action and leaves room for the person to answer about the action. The Russian word chooses the person, which is a different social move with a different consequence. Notice the stress on the second syllable and the absence of any article or title before the noun, since Russian has none to add. If the same word arrived as a joke between close friends, the tone would be doing the work that the word itself denies, and a learner should not assume that licence.',
    depth: {
      definitions:
        'An insult is an utterance that attacks or demeans a person. Direct address is speech aimed at a listener, as opposed to talk about someone. A noun class in Russian is grammatical gender, and this noun is masculine, with a related feminine form in use. Intensity grading in this level places the word at two out of five, insulting but outside the core obscene layer. Register is the fit between language and a social setting.',
      mechanism:
        'The move from evaluating an action to evaluating a person works because the noun names a failing in the person rather than in what they did. Once that name is attached, the original disagreement has no object, since the bill is no longer the subject of the sentence. That is why the exchange usually ends rather than continues. The noun is bare, with no article, and its position at the end of an utterance gives it the emphasis of a verdict. The intensity is moderate in the scale used here, which means the word is available in ordinary informal speech and still carries enough force to damage a relationship or a working exchange. Nothing in the word is obscene in the sense of the core vocabulary, so the boundary it crosses is social rather than lexical.',
      secondExample:
        'Compare two replies to the same mistake. In the first, a colleague says that the estimate was wrong, and the conversation continues with the estimate. In the second, the colleague uses this noun, and the conversation becomes about competence. The facts have not changed and the person has not changed; only the target of the evaluation changed, and with it the possibility of continuing. A learner can test the difference by asking, in English, whether the sentence can be answered with a correction. The first can, the second cannot, because it has asked no question that a fact could settle.',
      mistake:
        'The first error is to translate the word as a neutral description of a mistake, which understates what is being done to a person. The second is to use it among colleagues or in a formal exchange on the assumption that mild profanity travels everywhere. The third is to aim it at an action rather than a person, which produces a sentence that does not mean what the speaker intended. A fourth is to assume that a friendly tone makes the word harmless; tone can license it between intimates, and a learner is rarely in a position to test that licence. A fifth is to mix the masculine noun with the wrong referent and lose track of whom the insult is aimed at.',
      application:
        'Write two short English exchanges about a mistake, one that criticizes the action and one that attacks the person, and mark the sentence that could still continue with a correction. Then write the Russian word in its place and describe what the second exchange can no longer do. Self-review checks the target of the evaluation, the register, the intensity grade, and the absence of obscene vocabulary. Finish by naming one setting where the word would be clearly unacceptable, since being able to state the boundary is the practical outcome of the lesson.',
      summary:
        'The noun names a fool, and aimed at a person it attacks that person rather than describing a disagreement, which is why it ends a discussion about evidence.',
    },
    readings: [
      {
        title: 'Wikipedia, Insult',
        url: 'https://en.wikipedia.org/wiki/Insult',
        note: 'Read the discussion of insults as acts directed at a person rather than at a claim, including the difference between criticizing behaviour and attacking identity. This lesson applies that distinction to one Russian noun and grades its force at two out of five.',
      },
      {
        title: 'Wikipedia, Profanity',
        url: 'https://en.wikipedia.org/wiki/Profanity',
        note: 'Read the sections on the social functions of strong language and on how communities grade its severity, which is the scale this level uses. The lesson places one insulting but non-obscene noun on that scale and shows why a friendly tone cannot be assumed by a learner.',
      },
    ],
    visual: {
      title: 'Aim the evaluation at an action or at a person',
      description:
        'A comparison sequence that shows what changes when an insult replaces a criticism. Work through the steps in order.',
      steps: [
        'State the problem as a fact about an action, such as an estimate that was wrong',
        'Check that the sentence can still be answered with a correction',
        'Replace the criticism with the noun aimed at the person',
        'Note that the original disagreement no longer has an object to settle',
        'Name the register of the result and one setting where it is unacceptable',
        'Explain in English which sentence leaves the relationship intact',
      ],
    },
  },
  '23': {
    explanation:
      'The word here is a singular imperative of a verb whose literal sense is to plug or stop something up, and it also carries a reflexive element that belongs to the verb rather than to the meaning of the command in use. The normal translation is shut up, and the picture of plugging something is not what a listener hears; that image sits behind the word rather than inside what it says. Three features of the form matter. It is an imperative, so it directs rather than describes. It is singular and familiar, so it is aimed at one person in the register people use when they already know each other, which is the shape an argument takes between acquaintances rather than between a customer and a stranger. And it is graded three out of five on this level, meaning it is direct and rude while staying outside the core obscene vocabulary. Being outside that layer does not make it polite. The command demands silence, and it does not negotiate a turn in the conversation or explain what was wrong. A neutral request to be allowed to finish carries the same goal without treating the other person as noise to be switched off.',
    example:
      'Fictional dialogue. A interrupts three times while B is answering a question, and the third interruption is not even a disagreement, just the start of the same sentence again. B says the command, zat-KNEES, and the exchange stops. What happened is not that B won the argument. B converted a conversation into a demand, and A has no line to reply to, because the utterance did not offer a claim to answer. That is the useful observation for a learner. The command silences rather than negotiating turns, and silence is not agreement. Compare the neutral alternative, which is a request to be allowed to finish an answer. The neutral version performs the same repair, keeps the disagreement available, and leaves both participants with something to say. Now suppose the same command were aimed at a stranger at a counter. Nothing about the words changes and the social effect does, which is why the singular familiar imperative is worth recognising before it is ever useful to produce.',
    depth: {
      definitions:
        'An imperative is a verb form that directs someone to act. The singular familiar imperative addresses one person you already know, in contrast with the polite plural form used for adults you do not. A reflexive element is the part of a verb that refers the action back toward the subject, and here it belongs to the verb rather than to the command in translation. Intensity grading in this level runs from one to five, and this word is graded three. The core obscene vocabulary, called mat, is the layer polite speech avoids, and this word is outside it.',
      mechanism:
        'The command works by closing the other person out of the conversation rather than by contradicting them. Nothing in it names a topic or a claim, so there is no sentence for the other person to disagree with, and the exchange ends because one participant has removed the conditions for continuing. The literal sense explains why the word has this force: stopping something up is what the command asks for, applied to speech instead of to a leak. The reflexive element is part of the verb shape and not a separate piece of meaning, which is why a word-by-word gloss produces something no speaker would say. The intensity grade reflects the fact that the word is not obscene and is nevertheless harsh, and harshness here comes from the demand for silence rather than from vocabulary.',
      secondExample:
        'Consider two ways of dealing with a meeting that keeps being interrupted. In the first, the chair says that one person has the floor until the current point is finished, which names a process and invites everyone to follow it. In the second, someone uses this command, which names no process and requires no cooperation. The first can be repeated and still works. The second works once and leaves a rupture that the meeting has to repair before it can continue. Both stop the interruption, and only one keeps the group able to talk afterwards, which is the practical difference the lesson is after.',
      mistake:
        'The first error is to treat the word as a strong but acceptable way of asking for quiet, when it is a rude command rather than a request. The second is to use the singular familiar form with someone you do not know, which adds insolence to rudeness. The third is to translate the literal image of plugging as though it were the meaning, producing a gloss that no listener would recognize. A fourth is to assume that leaving the core obscene layer makes a word safe for professional use. A fifth is to mistake the silence that follows for agreement or for a settled argument, when the conversation has simply been closed.',
      application:
        'Write two responses to the same interruption, one using this command and one using a neutral request to allow an answer to finish. Then describe in English what each response makes possible in the next thirty seconds of the conversation. Self-review checks that the command is identified as an imperative, as singular and familiar, and as graded three out of five, and that the neutral alternative keeps the disagreement available. Finish by naming the settings where the command would be unacceptable, since knowing the boundary is the outcome that matters here.',
      summary:
        'The command demands silence in the singular familiar register, so it stops an exchange instead of repairing it, and its literal plugging image is not its translation.',
    },
    readings: [
      {
        title: 'Wikipedia, Imperative mood',
        url: 'https://en.wikipedia.org/wiki/Imperative_mood',
        note: 'Read the discussion of singular and plural imperative forms and of the difference between a command and a request. This lesson applies that distinction to one Russian command, notes the reflexive element in its verb, and grades its rudeness at three out of five.',
      },
      {
        title: 'Wikipedia, Profanity',
        url: 'https://en.wikipedia.org/wiki/Profanity',
        note: 'Read the sections on the difference between offensive and merely rude language, which is the distinction this level uses to keep the word outside the core obscene layer. The lesson adds the conversational effect of a demand for silence and the neutral alternative to it.',
      },
    ],
    visual: {
      title: 'Silence is not a repair',
      description:
        'A comparison sequence showing what a rude command does to a conversation compared with a neutral request. Work through the steps in order.',
      steps: [
        'Identify the interruption and what a participant would need in order to finish an answer',
        'Say the command and note that it names no topic and offers nothing to answer',
        'Observe that the exchange stops rather than continuing',
        'Replace the command with a neutral request to be allowed to finish',
        'Note that the disagreement remains available in the second version',
        'State in English which version leaves the conversation repairable',
      ],
    },
  },
  '24': {
    explanation:
      'The word in this lesson is a singular imperative, and in colloquial use it means get lost or leave me alone. The familiar register is not optional here: this is not a verb a learner can safely aim at an official, and it is the singular form rather than the polite plural, so it belongs to speech between people who already know each other. Its literal verb sense concerns something moving away from a base or being pushed off from it, and that picture is not a useful word-for-word gloss of the dismissal. What the word asks for is distance. That demand has a stronger social effect than a request, and it can escalate an argument rather than end it, because it treats the other participant as something to be removed instead of somebody to be answered. It is not a farewell, and it carries no warmth at all. The level grades it three out of five: dismissive and rude, outside the core obscene vocabulary, and widely understood by speakers who would not use it themselves in a calm exchange.',
    example:
      'Fictional dialogue. A has already been refused once. A asks again, then adds a comment about the refusal. B says the single word, at-va-LEE, and turns away. The word demands distance rather than announcing a departure, which is why it is not a farewell and why B does not need to go anywhere for it to work. It also changes the level of the exchange. A refusal that was a decision has become a rejection of A as a participant, and A now has to decide whether to press the point, which risks a bigger rupture, or to stop. Notice that nothing in the word is obscene, so the strength comes from the dismissal rather than from vocabulary. Notice also that the same word in a friendly tone between close friends can be a joke about being busy, and that a learner should not claim that licence without knowing the relationship. Say it with stress on the final syllable and no added politeness.',
    depth: {
      definitions:
        'A colloquial word is one used in ordinary familiar speech rather than in formal writing. An imperative is a verb form that directs someone to act. The singular familiar imperative addresses one person you know. A dismissal is an utterance that rejects further contact rather than answering a point. Intensity grading in this level runs from one to five, and this word sits at three. Register is the fit between a word and a social setting.',
      mechanism:
        'The word works by redefining the situation rather than by answering anything in it. Before it is spoken the exchange is a disagreement with two participants; afterwards it is a demand for separation with one, and the move is available because the imperative asks for a change of physical and social distance rather than for agreement. That is also why it escalates: it gives the other person no claim to answer, so the only remaining moves are to withdraw or to increase the pressure. The literal sense of something pushed away from a base supplies the image, and the colloquial use generalises it from objects to people. The strength is social rather than lexical, which is why the same word can be warm in one relationship and hostile in another.',
      secondExample:
        'Compare two ways of ending an unwanted conversation. In the first, a person says that they have to go and starts walking, which announces a departure and leaves the other free to say goodbye. In the second, a person uses this word, which demands that the other move away and offers no departure of their own. The first ends the conversation, the second ends the other person being present in it, and the difference shows up immediately in what happens next. A witness would describe the first as leaving and the second as a rejection.',
      mistake:
        'The first error is to hear a friendly goodbye, when the word rejects contact rather than announcing a departure. The second is to use it with a stranger or an official, where the familiar singular imperative adds insolence to dismissal. The third is to translate the literal verb history and produce a sentence about an object moving away from a base, which is not what anyone means. A fourth is to produce it as a joke without knowing the relationship well enough to carry the tone. A fifth is to use it as a way of winning an argument, when it more often invites escalation.',
      application:
        'Write two English versions of the same confrontation: one where a participant leaves, and one where a participant demands that the other leave. Then say the Russian word in the second scene and note the difference in what the other person can do next. Self-review checks the singular familiar imperative, the colloquial register, the intensity grade, and the fact that the dismissal is not a farewell. Finish by writing one sentence in English that would end the exchange without it, since having a safe alternative is the practical point of recognising a rude one.',
      summary:
        'The word is a colloquial singular imperative demanding distance, so it rejects the person rather than the argument, and its literal verb history does not translate the dismissal.',
    },
    readings: [
      {
        title: 'Wikipedia, Register (sociolinguistics)',
        url: 'https://en.wikipedia.org/wiki/Register_(sociolinguistics)',
        note: 'Read the opening sections on familiar and formal registers and on how the same meaning changes force across them. This lesson applies that framework to one colloquial imperative and explains why a warm tone between friends does not licence its use elsewhere.',
      },
      {
        title: 'Wikipedia, Mat (Russian profanity)',
        url: 'https://en.wikipedia.org/wiki/Mat_(Russian_profanity)',
        note: 'Read the description of the core obscene layer so that the boundary this word sits outside of is clear. The lesson shows that a dismissal can be forceful without obscenity and that strength here comes from the social act rather than from the vocabulary.',
      },
    ],
    visual: {
      title: 'Leaving versus being told to leave',
      description:
        'A comparison sequence separating a farewell from a dismissal. Follow the steps in order.',
      steps: [
        'State the scene: a refusal has been given and the other person keeps pressing',
        'Write what the first person would say to announce their own departure',
        'Write the dismissal instead and note that it demands the other person move',
        'Check that no adverb of politeness has been added to the dismissal',
        'Describe what the other person can do next in each version',
        'Name the register and the intensity grade in English',
      ],
    },
  },
  '25': {
    explanation:
      'The phrase in this lesson looks like a report about a past movement, because it contains a past-tense verb in its masculine form and a pronoun meaning you. The literal reading is that you went, and that reading is not what a speaker means. The two words work as an idiom: an elliptical hostile send-off, roughly get lost, in which the phrase performs the social act of rejecting the other person in the present interaction instead of describing anything that happened earlier. Two details organize the form. The past-tense verb carries gender, and here the gender follows the person being addressed, so a female addressee takes a different ending; the phrase is aimed rather than merely uttered. The pronoun inside the phrase is what the past form agrees with, which is why removing either piece breaks the idiom rather than shortening it. The level grades the phrase three out of five: hostile and dismissive, outside the core obscene vocabulary. A learner should be able to recognise what is being done when it is used, and should read the past-tense shape as a warning against literal translation.',
    example:
      'Fictional dialogue. A makes a remark that is meant to provoke, something about B family, and B answers with the phrase, pa-SHOL TY, and nothing else. The literal reading would be a statement about A having gone somewhere, which is not a reply to the remark and not what B meant. The phrase rejects A, and it does so in the present exchange, which is why the argument is now at a different level and why B does not need to add any explanation. Notice how the two words depend on each other. The pronoun makes the past form point at the person being addressed, and the past form makes the pronoun part of a fixed idiom rather than an ordinary subject. Say it as one unit with the stress on the verb and the pronoun equally clear, and do not insert a verb of being to make it look like an English sentence, since the shape is the point.',
    depth: {
      definitions:
        'An elliptical construction is one that leaves material unstated because the situation and the established idiom supply it. An idiom is a fixed expression whose meaning is not built from its parts. A past-tense form locates an action before the moment of speaking, though here the time reference is not the point of the utterance. A send-off is a phrase used when ending contact with someone. Intensity grading places this phrase at three out of five, hostile without core obscene vocabulary.',
      mechanism:
        'The idiom works because its shape is recognized as a unit rather than assembled. A listener who hears the past-tense verb and the pronoun together retrieves the dismissive meaning directly, and the literal temporal reading is not generated at all. That is the definition of an idiom in practise: the parts stop being separately meaningful. The grammatical machinery still does visible work, because the past form has to agree with the person addressed, so the same expression aimed at a woman takes a different ending. This is why the phrase is a good warning case: the past-tense shape is real, the agreement is real, and the meaning is nevertheless not a report about the past. A learner who applies a tense rule without checking whether the phrase is idiomatic will mistranslate it.',
      secondExample:
        'Compare the same past-tense verb form used in an ordinary report. Someone asks what happened to a friend at the party and the answer describes leaving early, and there the past form really does locate an event in the past. Now put the same verb form into this idiom and the time reference vanishes. One shape, two uses, and the difference is carried by the presence of the pronoun and by the interaction. This pair is the cleanest evidence in the level that tense marking and meaningful time reference are not the same thing, and it is worth keeping both sentences side by side on a study card.',
      mistake:
        'The first error is to translate the phrase literally as a statement about someone having gone somewhere, which abandons the meaning entirely. The second is to conclude from this idiom that Russian past forms generally mean commands, which is a false generalisation about the tense. The third is to use the masculine ending when addressing a woman, breaking the agreement the idiom depends on. The fourth is to soften the phrase with a politeness marker, which produces something no speaker would say. A fifth is to treat the phrase as a mild farewell, when it is hostile and final in tone.',
      application:
        'Write the ordinary past-tense report and the idiomatic phrase side by side, and mark what distinguishes them: the pronoun, the absence of any other sentence, and the interaction. Then write the version aimed at a female addressee and note the ending that changes. Self-review checks the elliptical reading, the agreement with the addressee, the intensity grade, and the statement that this use of the past form is idiomatic rather than a general rule. Explain in English why a literal translation would mislead a listener, since that explanation is the lesson.',
      summary:
        'The past-tense verb plus pronoun is a fixed hostile send-off, so the tense is real while the meaning is a present dismissal rather than a report about walking.',
    },
    readings: [
      {
        title: 'Wikipedia, Ellipsis (linguistics)',
        url: 'https://en.wikipedia.org/wiki/Ellipsis_(linguistics)',
        note: 'Read the discussion of constructions that omit material the situation and the idiom supply, and of fixed expressions whose parts stop being independently meaningful. This lesson applies that account to one Russian send-off built from a past form and a pronoun.',
      },
      {
        title: 'Wikipedia, Russian verbs',
        url: 'https://en.wikipedia.org/wiki/Russian_verbs',
        note: 'Read the past-tense section to see how the gender ending is formed, which is the machinery this idiom keeps while abandoning its usual time reference. The lesson shows why the ending still follows the person addressed and why the idiom cannot be used as evidence about past tense in general.',
      },
    ],
    visual: {
      title: 'Same shape, two uses, one difference',
      description:
        'A contrast sequence that keeps the verb form constant and varies only the use. Work through the steps in order.',
      steps: [
        'Write an ordinary report in the past with the same verb form and note the past event it names',
        'Write the idiom with the pronoun and note that no past event is being reported',
        'Check the gender ending against the person being addressed',
        'Remove the politeness vocabulary and confirm the phrase is used bare',
        'State the intensity grade and the social act performed',
        'Explain in English why the literal reading would mislead a listener',
      ],
    },
  },
  '26': {
    explanation:
      'This phrase sits at the top of the scale used in this level, graded five out of five. It is built from an imperative meaning go, a preposition, and an obscene noun, and the literal reading concerns what the noun refers to in relation to the person being told to go. That image is emphatically not the action the speaker describes. What the phrase does is dismiss, with maximum aggression, and end contact. The obscene noun is what carries the strength. The same imperative without it is an ordinary and only mildly rude instruction to leave, which is precisely the contrast this lesson draws against the non-obscene boundary phrase in lesson thirty. Two consequences follow for a learner. Recognition matters, because interpreting an exchange requires knowing how severe the language in it is, and a learner who misjudges severity misreads both the speaker and the situation. Production does not follow. The phrase is unacceptable in polite company, in professional settings, and with anyone whose relationship with you is less intimate than a serious fight. That is a statement about the word rather than about proficiency, and it does not soften as fluency improves.',
    example:
      'Fictional dialogue. A and B have been arguing in a car park and the argument has stopped being about anything either of them could name. A uses the phrase, ee-DEE NA KHUY, and walks away. What the phrase accomplishes is the ending of contact, and it does so at the highest intensity the level grades. A learner reading the scene needs to register three things: the imperative is a singular familiar form, so the phrase treats the other person as somebody whose relationship licenses the familiar register; the obscene noun makes the dismissal far stronger than the same imperative alone; and the escalation is what makes the scene end, not any resolution of the argument. If a learner needed to end the same exchange without obscenity, the boundary phrase taught in lesson thirty does the social work and keeps the possibility of talking again. Say the phrase only if you are recognising it, not if you are practising it.',
    depth: {
      definitions:
        'An imperative is a verb form that directs someone to act, here the singular familiar command to go. Obscenity is vocabulary that a speech community treats as taboo. The core obscene layer in Russian, called mat, includes the noun used here. Intensity grading in this level runs from one to five, and this phrase is graded five. Register is the fit between an expression and a social setting, and this one fits almost none.',
      mechanism:
        'The phrase combines two mechanisms. The imperative supplies the direction to move away, which is an ordinary and mildly rude move available in many languages. The obscene noun supplies the taboo, and because the noun is attached to the direction rather than standing alone, the taboo intensifies the dismissal instead of replacing it. That is why removing the noun leaves an ordinary instruction and why the presence of the noun changes the severity by several steps rather than by one. Because the taboo is social rather than grammatical, no amount of correct grammar reduces it, and no relationship other than a serious fight supplies a licence. A learner can hear and interpret the phrase without ever producing it, and that asymmetry is the honest outcome of the lesson.',
      secondExample:
        'Compare three ways of ending the same confrontation. The first is the imperative alone, which is an ordinary instruction to leave and can be said in a shop without a scandal. The second adds the obscene noun and becomes the phrase in this lesson, which ends contact and any goodwill with it. The third is the non-obscene boundary phrase taught later, which requests distance firmly and stays usable in a workplace. The information conveyed about the speaker intent is similar in all three; the social cost differs enormously, which is what the level grades measure.',
      mistake:
        'The first error is to translate the literal imagery as though the action were being described, which turns a dismissal into an absurd statement. The second is to assume that the imperative alone carries the same severity, when the noun is doing most of the work. The third is to treat the phrase as available for joking with strangers or in a professional setting. A fourth is to believe that fluency earns the right to use it, when the restriction is social rather than grammatical. A fifth is to misjudge a scene by failing to recognise the phrase, which leads a learner to underestimate how hostile an exchange has become.',
      application:
        'Take the three endings described in the second example and rank them by social cost, writing one line of evidence for each ranking. Then write the boundary phrase next to this one and state in English what the non-obscene version gives up and what it keeps. Self-review checks the imperative, the singular familiar register, the role of the obscene noun, the intensity grade, and the settings where the phrase is unacceptable. Finish by writing one sentence about how you would handle the same confrontation yourself, since producing a safe alternative is the point of the exercise.',
      summary:
        'An imperative plus an obscene noun makes this a maximum-intensity dismissal, so it ends contact rather than persuading anyone, and recognising it is a different skill from using it.',
    },
    readings: [
      {
        title: 'Wikipedia, Mat (Russian profanity)',
        url: 'https://en.wikipedia.org/wiki/Mat_(Russian_profanity)',
        note: 'Read the description of the obscene layer, including the vocabulary families and the social restrictions on their use. This lesson applies that description to one dismissal, explains what the obscene noun contributes to severity, and keeps the focus on recognition rather than use.',
      },
      {
        title: 'Wikipedia, Profanity',
        url: 'https://en.wikipedia.org/wiki/Profanity',
        note: 'Read the sections on taboos and on the social consequences of taboo vocabulary, which explain why correct grammar does not reduce the offence. The lesson adds the comparison between the bare imperative, the obscene dismissal and a firm non-obscene boundary.',
      },
    ],
    visual: {
      title: 'Three ways to end the same argument',
      description:
        'A severity comparison for three ways of closing a confrontation. Work through the steps in order and rank each ending.',
      steps: [
        'Write the bare imperative and note that it only instructs someone to leave',
        'Add the obscene noun and note how far the severity moves',
        'Write the non-obscene boundary phrase and note that it still requests distance',
        'Rank the three by social cost and give one line of evidence for the ranking',
        'Name the settings where only the third is acceptable',
        'State in English what recognition of the obscene phrase is for',
      ],
    },
  },
  '27': {
    explanation:
      'The word in this lesson is an obscene item belonging to the core layer and graded five out of five, and it has two grammatical lives that a learner has to keep apart. As an interjection it is a reaction: it can be rendered as a strong exclamation of frustration or anger, and it is aimed at the situation rather than at a person. As a noun it names a person in a degrading way, and aimed at a person it is an insult. The same letters, doing a different job. What distinguishes the two is the target and the grammar. An interjection stands alone or attaches to nothing, while the noun occupies a slot in a sentence and refers to somebody. The lesson warns against translating every exclamation as the noun, which is the mistake a dictionary entry invites by listing the noun sense prominently. Both uses are obscene. Nothing in the exclamatory use softens the word for a setting that forbids the taboo layer, so the interjection is not a mild alternative to the noun sense. Recognising the exclamation matters anyway, because it tells you that a scene has gone badly even when nothing else in the sentence says so.',
    example:
      'Fictional scene. A character fumbles a phone on a staircase, watches it bounce twice, and says the single word, BLYAT, while looking at the floor. Nobody has been accused of anything. There is no addressee in the utterance and no noun slot for a person, so the word is doing the work of an interjection: the reaction to a broken screen is being voiced at maximum intensity. Now move the same word into a different scene. Two people are shouting, and one of them puts the word where a noun would go while looking straight at the other, and the same collection of sounds becomes a degrading name aimed at a person. The grammar changed the job, and the job changes the meaning. For a learner the useful habit is to ask what the word is attached to before translating it. Say it only when reading it aloud in class discussion, and note how the stress sits on the single syllable of the interjection.',
    depth: {
      definitions:
        'An interjection is a word expressing a reaction that does not combine grammatically with a sentence. A noun is a word that can occupy argument positions and refer to a person, thing or situation. Obscenity is vocabulary a speech community treats as taboo, and the core layer in Russian is called mat. Intensity grading in this level runs from one to five, and this word is graded five in both of its uses. Target is the person or situation a word is aimed at.',
      mechanism:
        'The same form can carry two jobs because grammar, not spelling, decides what a word is doing in a sentence. When the word stands alone after an accident it has no syntactic neighbours, so a listener parses it as a reaction and attaches it to the event. When it fills a slot that refers to somebody and agrees or fails to agree with the surrounding words, a listener parses it as a name for that person. Because the taboo is attached to the form itself rather than to the parse, the obscenity survives either way, which is why the interjection cannot be used in a formal setting even though it insults nobody. The parse is recoverable from the scene, and that is exactly the skill the lesson trains.',
      secondExample:
        'Consider a group watching a laptop die in the middle of a presentation. One person says the word at the screen, and everyone understands that the situation is being condemned. Later the same day, someone in a traffic argument uses the word while facing the other driver, and now it names a person. A learner who has met only one of these uses will misread the other. A third scene settles it: the word appears inside a longer sentence with an ending that marks it as referring to a person, and no scene is needed to see that it is the noun, because the grammar says so.',
      mistake:
        'The first error is to translate every occurrence as the degrading noun, which turns an expression of frustration into an accusation and misreads the scene. The second is the reverse, assuming that a standalone use is harmless because nobody is being insulted; the word remains obscene. The third is to look up a single gloss and stop, when the entry lists more than one grammatical use. A fourth is to assume that the intensity grade describes politeness, when it describes obscenity, and this word is at the maximum in every use. A fifth is to imitate the sound without the grammar and produce a sentence that is neither the interjection nor the noun.',
      application:
        'Take three short scenes in which the word appears, and for each one write what the word is attached to and whether a person is being named. Then write one sentence in English describing the reaction in each scene without the obscenity, and note what the plain description loses. Self-review checks the interjection parse, the noun parse, the target, and the intensity grade. Finish by explaining why the dictionary listing alone is not enough to interpret the word, since that explanation is the practical outcome of the lesson.',
      summary:
        'One obscene form works as an interjection aimed at events and as a degrading noun aimed at a person, and the grammar and the target decide which is being used.',
    },
    readings: [
      {
        title: 'Wikipedia, Interjection',
        url: 'https://en.wikipedia.org/wiki/Interjection',
        note: 'Read the sections on interjections as syntactically independent reactions rather than sentence parts. This lesson uses that definition to separate the exclamatory use of the Russian word from its noun use and explains why both remain obscene.',
      },
      {
        title: 'Wikipedia, Mat (Russian profanity)',
        url: 'https://en.wikipedia.org/wiki/Mat_(Russian_profanity)',
        note: 'Read the description of the core obscene layer and the vocabulary families within it. The lesson takes one item from that layer, shows its two grammatical uses, and warns against the single-gloss translation a dictionary encourages.',
      },
    ],
    visual: {
      title: 'Attached to nothing, attached to someone',
      description:
        'A parsing sequence for deciding which use of the word a scene contains. Work through the steps in order.',
      steps: [
        'Locate the word in the utterance and check whether it stands alone',
        'Check whether anything in the sentence refers to a person through it',
        'If it stands alone after an accident, take the interjection reading',
        'If it fills a slot naming somebody, take the noun reading',
        'Name the target in each case: the situation or the person',
        'State the intensity grade and confirm the word remains obscene either way',
      ],
    },
  },
  '28': {
    explanation:
      'The word in this lesson is an obscene noun used to label a situation, and in the colloquial use taught here it works as a verdict rather than as a description. Said after a loss, a failure, or a piece of news that ruins a plan, it evaluates the situation as a disaster. It is graded five out of five and belongs to the core obscene layer, so no setting that forbids that layer can admit it, however fitting the evaluation feels. Three features of its behaviour are worth separating. It evaluates rather than explains, so it names no cause and proposes no remedy. It can carry shocked disbelief as well as anger, which is why the same word follows an accident and a joke that went too far. And it is not a clinical term: calling a situation a disaster in neutral language and calling it this are different speech acts rather than different intensities of one description. The word tells the listener where the speaker stands, not what happened.',
    example:
      'Fictional dialogue. A says in English that the project files were lost and that the last two days of work are gone. B replies with the single word, peez-DYETS, and adds nothing. B is not explaining the failure, predicting the consequences or proposing a recovery. B is placing the situation in a category, and the category is the worst one the language offers. A learner interpreting the exchange should notice what the reply does not contain. No cause, no timeline, no plan. If A needs any of those, the conversation has to continue in ordinary vocabulary, because the obscene verdict cannot supply them. Notice too that the same word would be odd as a comment on a small inconvenience and reasonable after a genuine disaster, so the grade of five describes the word, while the situation decides whether the word is being used proportionately.',
    depth: {
      definitions:
        'A verdict is an evaluation rather than a description of mechanism. An obscene item is one a speech community treats as taboo, and the core layer in Russian is called mat. Stance is the speaker attitude toward what is being talked about. Intensity grading in this level runs from one to five, and this word is graded five. A clinical description is one that names conditions and causes without evaluating them.',
      mechanism:
        'The word replaces a description with a stance. Instead of saying what broke and how, the speaker classifies the whole situation as being at the bottom of a scale, and that classification carries emotion the rest of the sentence does not have to. That is why it works so well as a reply: it acknowledges severity instantly and requires no analysis. It also explains the limit. Because it carries stance rather than content, it cannot be used to reason about the situation, and a listener who needs to act on the news cannot act on the word itself. The disbelief reading arises from the same mechanism, since a verdict can register that the news exceeds expectation rather than simply condemning it, and intonation decides which of those two is being signalled.',
      secondExample:
        'Compare two replies to identical news. In the first, a person says that the files are gone and that a backup was never made, which names a cause and implies a corrective step for next time. In the second, a person says the single obscene word, which classifies the situation and stops. The facts are the same in both exchanges, and only one reply can be argued with. A third case sharpens the contrast: someone says the word while laughing, and the reaction is disbelief at the scale of the mishap rather than anger at the person who caused it, which shows that the stance can shift without the vocabulary changing.',
      mistake:
        'The first error is to hear a technical explanation, when the word contains no cause and no mechanism. The second is to use it in a setting that forbids the core obscene layer, on the grounds that the situation really is that bad. The third is to translate it as a neutral label for a problem, which strips the stance out of a word that is almost entirely stance. A fourth is to aim it at a person, when its usual target is the situation. A fifth is to assume that the laughing delivery makes the word mild, when it changes the emotion rather than the register.',
      application:
        'Write two English replies to the same bad news: one that explains the cause, one that evaluates the situation. Then identify which one the Russian word parallels, and say what a listener would still need afterwards in order to act. Self-review checks the evaluative function, the absence of explanation, the target, the intensity grade and the register. Finish with one sentence describing a setting where the word would be unacceptable even if the news were genuinely catastrophic, since separating severity from permission is the point.',
      summary:
        'The word is an obscene verdict on a situation: it expresses stance and severity without naming a cause, so it acknowledges a disaster rather than explaining one.',
    },
    readings: [
      {
        title: 'Wikipedia, Profanity',
        url: 'https://en.wikipedia.org/wiki/Profanity',
        note: 'Read the sections on emotional release and on evaluating rather than describing with taboo vocabulary. This lesson applies that account to one Russian noun, separates the verdict from a technical description, and keeps the register restriction intact.',
      },
      {
        title: 'Wikipedia, Interjection',
        url: 'https://en.wikipedia.org/wiki/Interjection',
        note: 'Read the discussion of exclamations that stand outside sentence structure to see why a single word can reply to a whole piece of news. The lesson uses that analysis to explain how one obscene noun can carry stance, disbelief and severity at once.',
      },
    ],
    visual: {
      title: 'Explain the failure or judge it',
      description:
        'A comparison sequence separating an explanation of bad news from an evaluation of it. Follow the steps in order.',
      steps: [
        'State the bad news as a fact the group already knows',
        'Write an explanation that names a cause and a possible next step',
        'Write the obscene verdict and note that it names neither',
        'Identify what the verdict does supply: stance and severity',
        'Note the settings where the verdict is unavailable however bad the news',
        'State in English what a listener still needs in order to act',
      ],
    },
  },
  '29': {
    explanation:
      'The sentence in this lesson is obscene, graded five out of five, and its meaning is idiomatic. Literally it is built from a pronoun meaning you, a form referring to me, and a past-tense verb whose root history is sexual. What the sentence communicates in ordinary use is exasperation: you have really annoyed me, or I am fed up with you. The distance between the literal root and the everyday sense is the whole lesson. The past-tense form agrees in gender with the person being addressed, which is why this version addresses a male and a female addressee would take a different ending. The earlier words mark the person being annoyed as the one on the receiving end of the feeling, so the sentence is aimed rather than general. Because the verb is obscene, the expression is unavailable in polite or professional settings. Because the sense is exasperation, a literal translation about sex is not merely indelicate but wrong. The sentence reports accumulated irritation at repeated behaviour.',
    example:
      'Fictional dialogue. A has made the same joke about B for the third time in an evening, and B answers with the sentence, ty mee-NYA za-ye-BAL, and leaves the room. The sentence is not about anything sexual, and it is not a general statement about how B feels. It is aimed at A, it reports that the irritation has accumulated, and it explains why B is leaving. Notice the order of the words: the pronoun naming A comes first, then the form referring to B, then the verb that carries the feeling. Notice also that the verb is past tense, which suits a complaint about something that has already happened several times rather than a warning about what might happen next. If A were a woman, the sentence would change its ending while everything else stayed put, and a learner producing the wrong ending would be aiming the complaint at the wrong addressee. Say it as one sentence with the second stress on the first syllable of the verb.',
    depth: {
      definitions:
        'An idiom is an expression whose meaning is not composed from its parts. Exasperation is irritation built up by repetition. A past-tense verb here carries gender agreement with the person addressed rather than with the speaker. Obscenity is taboo vocabulary, and the core layer in Russian is called mat. Intensity grading in this level runs from one to five, and this sentence is graded five.',
      mechanism:
        'The idiom works by directing an obscene verb at an addressee while using it to express the speaker state. That combination is what makes the sentence strong and what makes it hard to translate: the verb root suggests one kind of event, the tense and the pronouns describe a history of annoyance, and the obscenity supplies the force. Agreement is doing real grammatical work, because the past form follows the gender of the person being addressed, so the same complaint is reshaped for a different addressee. Because the meaning is accumulated irritation, the sentence implies repetition. One instance is annoying and many instances produce this sentence, which is why it usually arrives after a pattern rather than after a single event.',
      secondExample:
        'Compare two complaints about the same behaviour. The first says that the joke is not funny, which addresses one instance and invites an apology. The second uses this sentence, which addresses a history, escalates, and names no specific instance at all. The second is more aggressive and less informative: it tells the listener that patience has run out without saying which behaviour did it. Now change one fact and keep everything else: use the same sentence with a female addressee, and only the verb ending moves. The pattern is fixed, the agreement is not, and a learner who changes nothing else has understood the construction.',
      mistake:
        'The first error is to translate the sexual root literally, which misreports the speech act entirely. The second is to use the masculine ending with a female addressee, which breaks the agreement the idiom depends on. The third is to use the sentence in a professional or unfamiliar setting, where the obscenity is unacceptable regardless of how justified the irritation is. A fourth is to hear the sentence as a threat or a description of an event rather than as a complaint about repetition. A fifth is to drop the pronoun that refers to the speaker, which removes the person the feeling belongs to and leaves a sentence no speaker would say.',
      application:
        'Write two complaints about repeated behaviour, one without obscenity and one using this sentence, and mark which one names the specific behaviour and which one reports accumulated irritation. Then write the version aimed at a female addressee and note the single change. Self-review checks the addressee agreement, the exasperation sense, the intensity grade, and the settings where the sentence is unusable. Finish by explaining in English why a literal translation of the verb root would mislead a listener, since that explanation is the lesson.',
      summary:
        'The sentence is an obscene idiom of exasperation aimed at an addressee, so its past ending follows the person addressed and its sexual root is not its meaning.',
    },
    readings: [
      {
        title: 'Wikipedia, Mat (Russian profanity)',
        url: 'https://en.wikipedia.org/wiki/Mat_(Russian_profanity)',
        note: 'Read the account of the core obscene layer and of how its verbs and nouns are used in everyday complaints. This lesson takes one such sentence and shows the gap between the root of the verb and the exasperation it expresses.',
      },
      {
        title: 'Wikipedia, Russian verbs',
        url: 'https://en.wikipedia.org/wiki/Russian_verbs',
        note: 'Read the past-tense material to see how the gender ending is selected, which is the piece that changes when the addressee changes. The lesson explains why the ending follows the person being addressed here and why the rest of the sentence stays fixed.',
      },
    ],
    visual: {
      title: 'Aim an obscene complaint at an addressee',
      description:
        'A construction sequence for the exasperation sentence, including the agreement check. Work through the steps in order.',
      steps: [
        'Identify the addressee and decide which gender ending the past verb needs',
        'Put the pronoun naming the addressee first',
        'Add the form referring to the speaker, which marks who the feeling belongs to',
        'Add the past-tense verb and check the stress marked in the guide',
        'State in English that the sentence reports accumulated irritation, not an event',
        'Name one setting where the sentence would be unacceptable',
      ],
    },
  },
  '30': {
    explanation:
      'The phrase in this lesson is graded one out of five for obscenity, the lowest grade on this level, and that grade is the point of the lesson. It means leave me alone, and it asks for distance without insulting anyone and without any of the core obscene vocabulary. Being non-obscene is not the same as being gentle. Spoken with flat or sharp intonation the phrase is a firm boundary, and it can end an argument as decisively as a rude one. The reason the lesson insists on the distinction is that learners often conflate directness with profanity, and then either reach for an obscene phrase when they need a boundary or sound so indirect that the boundary is missed. Russian offers the two dimensions separately, and this phrase is the demonstration. Comparing it with the harsh dismissals from the previous lessons shows what differs in the aftermath: insults close the relationship, while this phrase closes the conversation and leaves both participants able to speak again. The verb here is a singular familiar imperative, so it belongs to a relationship that already permits directness.',
    example:
      'Fictional dialogue. A keeps arguing about a decision that has already been made and will not accept an answer. B says the phrase, as-TAF mee-NYA f pa-KO-ye, and stops replying. Nothing in it insults A. Nothing in it is profane. It nevertheless ends the exchange, because it is a boundary stated in the imperative rather than a request, and B has made the boundary the last thing said. Compare what a harsher phrase would have left behind. After an insult the relationship needs repair before normal conversation resumes, and sometimes it does not resume. After this phrase the conversation has stopped and the people are still intact, so tomorrow can be ordinary. That is the practical value of a non-obscene boundary, and it is available to a learner early, which matters because the situations that call for it come up before the vocabulary for negotiation does. Say it with stress on the verb and the final word.',
    depth: {
      definitions:
        'A boundary is a stated limit on what a speaker will accept in an exchange. The imperative is the verb form that states a demand. A singular familiar imperative addresses one person you already know. Directness is the clarity with which a limit is stated, and it is independent of obscenity. Intensity grading for obscenity in this level runs from one to five, and this phrase sits at one. Register is the fit between a phrase and a setting.',
      mechanism:
        'The phrase works because it states a demand without evaluating the other person. Where the rude dismissals from earlier lessons attached a judgement to the listener, this one attaches a condition to the situation: leave the space around me. That single difference explains the aftermath. A judgement has to be withdrawn or answered before the relationship can continue, while a condition can simply be respected, and respecting it requires no apology. Intonation does the rest of the work. The same words can sound patient or sharp, and the sharp version is not obscene, which is how directness and profanity come apart in practice. Because the verb is in the familiar singular, the phrase assumes a relationship where such a boundary can be stated at all.',
      secondExample:
        'Compare two endings to the same argument, one with an obscene dismissal and one with this phrase. In the first, the relationship is damaged and the next meeting is awkward. In the second, the argument stops, both people go about their day, and the next meeting starts from the same place as before. Now imagine the phrase said to a stranger who has been talking at a bus stop. It works there too, which a rude equivalent would not, and it works because the boundary is about distance rather than about the person worth. The contrast between those two scenes is the whole argument for learning this phrase before the stronger ones.',
      mistake:
        'The first error is to assume that a firm boundary needs profanity, and to reach for an obscene phrase when this one would do. The second is the opposite, believing that a non-obscene phrase cannot be firm, and softening it until the boundary disappears. The third is to use the familiar singular imperative with someone you do not know well enough to address that way, which can itself cause offence. A fourth is to state the boundary and then keep arguing, which withdraws it. A fifth is to add an insult or a judgement to the sentence, which converts a boundary into an attack and gains the aftermath of the attack.',
      application:
        'Write two endings to the same argument, one using this phrase and one using an obscene dismissal, and describe what each leaves behind for the next meeting. Then say the phrase twice, once with a level tone and once with a sharp one, and note that both are firm and neither is profane. Self-review checks the imperative, the familiar singular register, the intensity grade of one, and the absence of any insult. Finish with one sentence about a situation of your own where this phrase would be the right size of response.',
      summary:
        'This boundary requests distance in the familiar imperative with no insult and no obscenity, so it ends the exchange while leaving the relationship usable.',
    },
    readings: [
      {
        title: 'Wikipedia, Imperative mood',
        url: 'https://en.wikipedia.org/wiki/Imperative_mood',
        note: 'Read the discussion of imperatives used for boundaries and demands rather than for instructions, including the effect of tone. This lesson applies that to one non-obscene Russian phrase and separates its firmness from the obscenity grades used elsewhere on the level.',
      },
      {
        title: 'Wikipedia, Politeness',
        url: 'https://en.wikipedia.org/wiki/Politeness',
        note: 'Read the sections on directness and on how speakers signal distance without hostility. The lesson uses those ideas to explain why a phrase with no profanity can still end an argument and why it leaves less damage than an insult.',
      },
    ],
    visual: {
      title: 'Two dimensions: how firm, how obscene',
      description:
        'A comparison sequence that separates firmness from obscenity. Work through the steps in order.',
      steps: [
        'Write an argument that has already been answered twice',
        'End it with a firm non-obscene boundary and note that nothing insults the other person',
        'End it with an obscene dismissal and list what now needs repair',
        'Compare the two by firmness and by obscenity as separate scales',
        'Say the boundary phrase with a level tone and with a sharp tone',
        'State in English which version leaves the relationship usable tomorrow',
      ],
    },
  },
};
