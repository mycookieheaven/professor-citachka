import type {LessonExpansion} from '../lesson-expansion';

export const subject = 'music';

/**
 * Music lessons 01 to 20: the pulse and counting block, the first keyboard and
 * guitar contact block, and the first sequencer block. Each expansion builds on the
 * claim the published stub already makes, in the stub's own terms, and keeps the
 * practice physical: an even tap, a foot that does not move, a fingertip placed
 * behind a fret, a hand that releases, a routing check before a volume change.
 * Nothing here changes a question, an answer, a distractor or a correction, and no
 * expansion teaches a technique the stub does not carry.
 */
export const expansions: Record<string, LessonExpansion> = {
  '01': {
    explanation:
      'The lesson makes one claim and holds to it: a pulse is the regular underlying beat, and rhythm is a pattern of durations laid against that beat. These are two different things, and the order in which you learn them matters. A pulse is a repetition of equal spans of time, so equal spacing is the whole definition and nothing else qualifies. Rhythm is what you do inside those spans: a long sound here, a short one there, a silence in a place where the previous group had a sound. Because rhythm is measured against the pulse, a listener can hear rhythm as rhythm only while the pulse keeps going underneath it. A pattern of long and short taps with no steady background is not rhythm against a pulse; it is just an uneven series of noises. The practice is therefore deliberately narrow. Establish an even pulse first, by tapping, by walking, or by counting out loud, until the gaps between your taps are the same size without your checking them. Only then vary the taps. If you add uneven lengths before the even background is stable, the unevenness replaces the pulse instead of playing against it, and you lose the thing you were trying to hear.',
    example:
      'Tap four even taps on your leg and say the numbers quietly as you tap: one, two, three, four. Do not count for its own sake; listen to the gaps. If the gaps are equal, you have a pulse. Now keep tapping those same four evenly spaced taps with your hand and change only the lengths of your voice: say one as a long held sound and two as a short clipped one, then three long and four short. The taps under your hand have not moved. What has changed is a pattern of durations sitting on top of them. That layered result is the point of the lesson, because two things are happening at once and you can hear both. Repeat with a different pattern, short on one and long on three, and notice that the hand still keeps the same even spacing. If your hand starts to follow your voice, so that the taps themselves become uneven, you have merged the two layers, which is exactly the error this lesson exists to prevent. Slow the whole exercise down, drop the voice for four taps, then add it back.',
    depth: {
      definitions:
        'A pulse is the regular underlying beat, a repetition of equal spans of time. A rhythm is a pattern of durations heard against that pulse. A duration is how long a sound lasts. Even spacing means the gap from one attack to the next stays the same. An attack is the moment a sound begins. A layer is one of two things happening at once that remain separately audible; here the even taps and the varied lengths are the layers.',
      mechanism:
        'Your ear follows two streams at once when they differ in kind. Equal spacing is easy to track because each gap predicts the next, and the mind starts to supply the expected moment even when no tap arrives. Durations are easy to track because each sound length is a local shape you can compare with the one before it. Put the two together and the constant background becomes a reference, so a short sound is heard as short relative to something rather than short in the abstract. That is why the order cannot be swapped. If the spacing wobbles while the lengths vary, the listener has no fixed reference and hears one unstable stream. What the practice trains is an internal clock: you are not memorising a tempo, you are learning to produce equal intervals with the hand and to notice when they stop being equal. The noticing matters more than precision at first, because a learner who cannot detect drift cannot correct it.',
      secondExample:
        'Walk across a room at a normal pace. Your footsteps give you a pulse with no counting at all. Now clap on every second step, then clap on one step, skip a step, and clap twice between two steps. The walking speed stays where it was while the clapping pattern changes, and that is the relation between rhythm and pulse. If instead you speed up the walking to fit the claps, the pulse has moved and the comparison collapses. A second scene: read a sentence aloud with even stresses, then read it again with one word drawn out. The even stresses were the pulse; the drawn-out word is a change of duration against it, and the sentence is still recognisable because the background held.',
      mistake:
        'The usual error is treating the pulse as something you only need once and then abandoning it, so a learner taps four even taps, starts varying lengths, and lets the tap spacing drift without noticing. Another error is counting instead of listening, which hides drift because the spoken numbers sound the same whether or not the gaps are equal; count only after the gaps are steady. A third is raising the speed to make even taps feel easier, which trains a fast and unsteady pulse. A fourth is judging the result by how musical it sounds rather than by whether the taps stayed equal.',
      application:
        'Set a timer for one minute. Tap a comfortable even pulse on your leg and speak the count quietly. At about thirty seconds, keep the tapping hand identical and change only the lengths of your voice, long on one and short on two, then repeat. At the end, tap four taps in silence and ask whether the gaps are still equal. If they are, repeat with a different speech pattern. If they are not, drop the voice entirely and rebuild the even taps before adding anything back. Stop if your hand or shoulder tightens, because the exercise is about evenness and not about force.',
      summary:
        'Pulse is equal spacing; rhythm is a pattern of durations against it. Build the even background first, then vary only the lengths, and check that the taps did not follow the voice.',
    },
    readings: [
      {
        title: 'Wikipedia, Beat (music)',
        url: 'https://en.wikipedia.org/wiki/Beat_(music)',
        note: 'Read the opening sections that define the beat and separate it from rhythm and from metre. This lesson keeps the practice to even spacing before any pattern of durations, and the page supplies the vocabulary the counting lessons build on.',
      },
      {
        title: 'Wikipedia, Pulse (music)',
        url: 'https://en.wikipedia.org/wiki/Pulse_(music)',
        note: 'Read the short sections on how a pulse is maintained through a performance. The lesson adds the drill that goes with it: speak a duration pattern over an unchanged tap and keep the two layers separately audible.',
      },
    ],
    visual: {
      title: 'Even gaps first, lengths second',
      description:
        'A listening and tapping sequence that keeps the pulse and the duration pattern apart. Work through the steps in order; no step depends on hearing a particular pitch.',
      steps: [
        'Tap four taps on your leg and say the numbers quietly as you tap',
        'Listen to the gaps between taps and check that they are equal',
        'If they are not equal, slow down and tap four more without speaking',
        'Keep the taps identical and change only the length of each spoken number',
        'Listen for the two layers: unchanged taps, varied lengths',
        'If the taps started following the voice, drop the voice and rebuild the even taps',
      ],
    },
  },
  '02': {
    explanation:
      'A bar groups beats according to the meter, and counting four repeating beats gives a beginner a usable frame for that grouping without claiming that every piece is in four. The important part is what the count does at the boundary. Counting one, two, three, four and then returning to one is not a sequence of five numbers; the second one marks the start of a new group and the underlying pulse has continued through the join without a break. The group is a container for beats, and the bar line is the seam in the container. Because the count restarts, the first beat of the group feels different from the three that follow, and that small difference is the beginning of hearing meter rather than just hearing a regular tap. Keeping the frame to four is a practical choice and the lesson says so openly: it gives you a repeatable structure to count in while you are still building an even pulse, and it does not need to describe the meter of any particular piece you may later play. What you are practising is the habit of counting in groups with a clean restart, so that the pulse never stops even at the moment the count starts over.',
    example:
      'Tap a comfortable even pulse on your leg and speak one, two, three, four as you tap, then go straight back to one on the next tap. If you can, record yourself for thirty seconds and listen back. What you should hear is an even series of taps with a spoken number on each and a slight lift on the ones. What you should not hear is a fifth number in the same breath or a gap while you decide to restart. Count the numbers on the recording and check that they arrive in groups of four with no extra space between the four and the following one. Then try the same exercise without speaking the numbers aloud: tap four, say one silently, tap four more. The silent restart is harder and it is where most of the value is, because the pulse has to carry the grouping on its own rather than being handed to you by your voice. If the count skips or the pulse hesitates at the join, slow the whole thing down and speak the numbers again.',
    depth: {
      definitions:
        'A bar is a group of beats, marked at its start by a bar line. Meter is the recurring pattern of strong and weak beats that the grouping implies. A beat is one pulse. The downbeat is the first beat of a bar. A group is a set of beats counted as one unit. Restarting the count means speaking one again where the previous group ended, while the pulse itself continues without a pause.',
      mechanism:
        'Grouping beats does work that a bare pulse cannot. Human memory holds small sets well and long undifferentiated runs badly, so four beats with a boundary is easier to keep track of than an endless stream. The boundary also creates emphasis: the beat that follows a seam attracts a little more weight, which is why a count of four starts to imply a shape rather than merely marking time. The catch is that the seam is a visual and verbal convenience, not a break in the pulse. Time does not stop while you restart the number. Practising the restart with the pulse intact trains you to hold a grouping and a continuous clock at the same time, and that skill is what later lets you enter a piece after a rest or after an introduction without losing your place in the count.',
      secondExample:
        'Count a row of objects in groups of four and notice how the groups read differently from the total. Twelve objects counted as three groups of four is easier to track and to report than the same twelve counted straight through, even though the objects never moved. A second scene: walk a corridor and count your steps in fours, saying one quietly as you start each group. The walking does not pause at the four, and you can still tell someone how many groups you walked. Third: count four beats and then deliberately count a fifth to feel the difference. The fifth lands outside the container, and the oddness you feel is the grouping doing its work.',
      mistake:
        'The common error is counting five, either because the restart feels like an extra event or because the learner is watching a screen where the fifth position exists. A second error is assuming that because the practice uses four, every piece is in four, which the lesson explicitly does not claim. A third is a hesitation at the join: the learner stops the pulse for a moment to renumber, and the resulting gap is heard as a stutter rather than as a bar line. A fourth is accenting the one so hard that the other three beats become inaudible.',
      application:
        'Run a one minute drill. Tap four even taps and speak the count aloud for eight bars. Then repeat with the numbers spoken only on one, tapping the rest. Then repeat with the numbers entirely silent, marking one with a slightly raised tap. After each version, check two things: the taps stayed evenly spaced across the join, and the count reached four before restarting. If a bar of five appears, slow down and return to the spoken version for another eight bars before trying the silent one again.',
      summary:
        'A bar groups beats and the count restarts at the bar line while the pulse runs straight through. Count four as a workable frame, not as a claim about every piece.',
    },
    readings: [
      {
        title: 'Wikipedia, Bar (music)',
        url: 'https://en.wikipedia.org/wiki/Bar_(music)',
        note: 'Read the opening sections on the bar line and on how bars group beats. The lesson takes from this only the beginner frame of four repeating counts and adds the rule that the pulse does not pause at the seam.',
      },
      {
        title: 'Wikipedia, Metre (music)',
        url: 'https://en.wikipedia.org/wiki/Metre_(music)',
        note: 'Read the sections that describe how beats are grouped into recurring units. This page shows the wider range of metrical groupings; the lesson deliberately limits its practice to four so that the count itself stays the only new thing.',
      },
    ],
    visual: {
      title: 'Count four, restart at one',
      description:
        'A short counting sequence for keeping a grouping and a continuous pulse at the same time. Do the versions in order, since each removes support the previous one supplied.',
      steps: [
        'Tap an even pulse and speak one, two, three, four on successive taps',
        'On the next tap speak one again, without a gap in the tapping',
        'Listen back and check that no bar of five appeared',
        'Repeat with numbers only on one and silent taps on the other three',
        'Repeat with no numbers at all, marking one with a slightly raised tap',
        'If the join hesitates, return to the spoken count for eight more bars',
      ],
    },
  },
  '03': {
    explanation:
      'Subdivision divides a beat into smaller equal parts, and saying one-and, two-and organises two equal attacks inside each beat without speeding the beat up. The distinction is the whole lesson. If your foot is tapping one beat per second and your hands tap twice per second, you have not changed the tempo; you have added a second level of detail inside a frame that stayed where it was. Learners routinely confuse the two, because faster hand movement sounds like faster music until you check the foot. Because the foot pulse is the reference, it is the thing to protect: the hand can add attacks, and the beat should not follow the hand. Speaking the syllables is a scheduling device rather than a musical claim. One-and is two sounds of roughly equal length that arrive at two equal points within the beat, and the spoken word makes the spacing predictable before the hands have to produce it. Once the syllables are reliable, the hands copy them. Keep the movement small, keep the syllable even, and return to plain numbers afterwards so the subdivision does not become the default pulse.',
    example:
      'Tap your foot at a slow, comfortable rate and say one-and, two-and, three-nd, four-and with one syllable on each foot tap and one exactly halfway between. Then add the hands: tap once on each syllable. There are now eight hand attacks to four foot taps, and the foot has not moved. Listen to the middle of the beat rather than the edges. The and should sit halfway, not late and not crowded against the following number. A useful check is to stop the hands and leave only the foot: if the foot rate is unchanged from where you started, the subdivision was real; if the foot crept faster, the hands were driving it. Then reverse the check by stopping the foot and tapping only the syllables with your hand, which is much harder, because the reference has gone and you are relying on a remembered spacing rather than a heard one. Finish by returning to plain numbers on each foot tap for four beats, so you end on the pulse you started from.',
    depth: {
      definitions:
        'A subdivision is a division of one beat into smaller equal parts. The beat is the pulse you are dividing. A syllable in this context is one spoken unit used to place an attack in time. An offbeat here means the point halfway between two beats. Even means the two parts of the divided beat are the same length. The reference is whatever you are listening to in order to judge the spacing, which in this lesson is the foot.',
      mechanism:
        'Subdividing works because the ear can hold two rates at once when one divides the other exactly. Two attacks per beat is the simplest case: every second hand attack coincides with a foot tap, so the coincidence keeps checking the alignment for you. Speech helps because syllables arrive at predictable intervals once you are used to speaking them, and the mouth is faster to correct than the hands. The failure mode follows from the same mechanism: if the hands become the fastest reliable thing you are tracking, your attention shifts onto them and the foot drifts toward the hand rate. That is why the check is to remove the hands and listen to the foot alone. Rebuilding from the foot, then adding syllables, then adding hands, keeps the reference in charge of the detail rather than the reverse.',
      secondExample:
        'Say a two syllable word over and over at the speed of your foot taps, then fit one word into each beat so that the first syllable lands with the foot and the second lands halfway. The word has not changed speed; the beat has not changed speed; the fit is what you are practising. A second scene: clap once per count for four counts, then clap twice per count for four counts, and check your foot after each block. The clapping doubled and the foot should not have. A third: clap twice per count and then deliberately clap three times per count. The feel changes and the foot can still stay put, which shows that the beat tolerates detail of more than one shape.',
      mistake:
        'The commonest error is letting the foot speed up so that the subdivision becomes the new pulse, which doubles the tempo without anyone deciding to. A second is unequal halves: the and lands late, so the division is really long-short rather than two equal parts, and the result limps. A third is speaking the syllables while the hands do something else, so mouth and hands disagree and you cannot tell which one you should trust. A fourth is staying on subdivided counting forever, which makes the pulse itself inaudible to you and leaves you unable to feel a plain beat when you need one.',
      application:
        'Thirty seconds at a time makes this easy to check. Tap the foot slowly and speak one-and, two-and for four beats. Add the hand taps for four beats. Remove the hands and listen to the foot for four beats. Repeat the cycle three times. On each cycle ask one question: did the foot rate change at any point? If it did, stop, tap four plain foot taps, and start the cycle again from the spoken syllables. Keep the hand movement small, since a large clap takes longer to return from and pushes the next attack late.',
      summary:
        'Subdivision adds equal attacks inside a beat while the beat stays put. Protect the foot as the reference, and check it after every round of hand taps.',
    },
    readings: [
      {
        title: 'Wikipedia, Metre (music)',
        url: 'https://en.wikipedia.org/wiki/Metre_(music)',
        note: 'Read the sections on how beats are divided into equal parts and how those divisions are counted. The lesson keeps to the two part division spoken as one-and and uses the foot as the reference the hands must not move.',
      },
      {
        title: 'Wikipedia, Note value',
        url: 'https://en.wikipedia.org/wiki/Note_value',
        note: 'Read the opening sections that show how one duration can be divided into two of half its length. This is the written counterpart of the spoken syllable drill, where the beat is unchanged and only the number of attacks inside it grows.',
      },
    ],
    visual: {
      title: 'Add attacks, not speed',
      description:
        'A foot and hand sequence that adds a second attack inside each beat and then checks whether the beat held still. Follow the order so the reference always comes back.',
      steps: [
        'Tap your foot slowly and speak one-and, two-and for four beats',
        'Add hand taps on every syllable, keeping the movement small',
        'Stop the hands and listen to the foot alone for four beats',
        'Ask whether the foot rate changed at any point',
        'If it did, tap four plain foot taps and restart the cycle',
        'Finish with plain numbers on each foot tap to return to the pulse',
      ],
    },
  },
  '04': {
    explanation:
      'A rest is measured silence, not permission to lose the pulse. That sentence is the lesson, and the physical version of it is simple: keep counting through the silence so that the next sound arrives because you placed it there rather than because you guessed. A rest occupies a quantity of musical time in the same way a note does. The clock does not stop while nothing is sounding, and the ear of a listener does not stop either, which is why an entry after a rest that is even slightly late sounds like an accident. The silence is an event with a length, so the skill being trained is holding an internal count with no external sound to confirm it. Counting aloud through a rest defeats the purpose, because the voice supplies the confirmation the exercise is meant to remove. What you want is a silent count, a small physical marker such as a foot or a finger, and an entry that lands where the count said it would. Rushed entries and late entries come from the same cause, which is a count that stopped and then restarted at the wrong moment.',
    example:
      'Count four beats evenly and tap your hand on one and on three, while silently counting two and four. The taps that are missing occupy real time and you can hear them missing, which is the point. Do not let the hand hover or make small false starts during the silence; the two silent beats should be as quiet as they were before you began. Then listen to where the next one lands. If the tap after the silence arrives a little early, you shortened the silence; if it arrives late, you lengthened it. Both are common and both are corrected the same way, by keeping the silent count going rather than by aiming harder at the next tap. Now extend the exercise by making the silence longer than the sound: tap on one only, and count two, three and four silently before tapping one again. The gap is three beats of silence against one of sound, and your entry at the end should feel like the next item in a series rather than a new beginning.',
    depth: {
      definitions:
        'A rest is a measured span of silence in a piece of music. A duration is how long a sound or a silence lasts. An internal count is a count you keep without saying it aloud. An entry is the first sound after a silence. Late and early describe an entry that arrives after or before the moment the count predicted. A physical marker is a small movement such as a foot or a finger that keeps time without making the count audible.',
      mechanism:
        'Sound gives continuous feedback and silence gives none, so a count that depends on hearing something collapses the moment the sound stops. The remedy is to move the count onto something you can still do quietly: a foot, a fingertip, a slight nod, or a silent syllable in the mouth. A physical marker works because it is under your control and does not depend on the music. The entry then becomes a prediction you can verify. Because you know where the silence ends before you arrive there, the attack is prepared rather than reactive, and prepared attacks land on time. This is also why rushing is so common after long silences: anticipation builds, the preparatory movement starts early, and the sound arrives before the count does. Reducing the size of the preparatory movement reduces the early entry.',
      secondExample:
        'Count four seconds aloud and then four seconds silently, and see whether your second count of four takes the same time as the first. Most people shorten the silent one. A second scene: hold a conversation in which you wait for someone to finish a sentence before you answer. The pause is not a suspension of time; you are still tracking the conversation, and if you start talking a beat too early you have talked over them. A third: a rest inside a bar is the same situation with a shorter span, which is why the exercise uses four counts where you can count aloud and one where you must not.',
      mistake:
        'The first error is pausing time, which means restarting the count after the silence instead of continuing it, so the entry is late by however long the pause lasted. The second is filling the silence to make it comfortable, with a click, a hum or a count, which removes the very thing being trained. The third is a hovering hand or foot that makes small premature movements, which tends to pull the entry early. The fourth is treating a rest as a break in concentration, so attention drops and has to be rebuilt in the moment just before the entry.',
      application:
        'Count four evenly and tap one and three, silently counting two and four. Repeat this eight times and listen for the gap after each silence. Then change the shape: tap one only, silence two three and four, and enter on the next one. Do that eight times. Keep the silent count continuous and keep the preparatory movement small. If entries are early, reduce the size of the upward movement before the tap; if they are late, count the silence slightly louder in your head. Stop while it is still accurate rather than running until it falls apart.',
      summary:
        'A rest is time you still have to account for. Keep a silent count or a small physical marker through the silence and let the next sound arrive as a predicted event.',
    },
    readings: [
      {
        title: 'Wikipedia, Rest (music)',
        url: 'https://en.wikipedia.org/wiki/Rest_(music)',
        note: 'Read the opening sections on the written symbols for silence and on their durations. The lesson translates one of those symbols into a physical drill: a silent count held through the gap so the following attack is placed rather than guessed.',
      },
      {
        title: 'Wikipedia, Note value',
        url: 'https://en.wikipedia.org/wiki/Note_value',
        note: 'Read the sections that set out the durations a note can take. A rest is measured with the same units, which is the point the lesson makes when it insists that silence consumes musical time rather than stopping it.',
      },
    ],
    visual: {
      title: 'Keep counting through the silence',
      description:
        'A counting sequence for placing an entry after a span of silence. The silent count is the whole exercise, so keep the sound out of it.',
      steps: [
        'Count four beats evenly and tap on one and three',
        'Count two and four silently while your hand stays still',
        'Enter on the next one and listen to whether it landed on time',
        'Repeat eight times, checking for early or late entries',
        'Change the shape: tap one only and count two, three, four silently',
        'Reduce the preparatory movement if entries pull early',
      ],
    },
  },
  '05': {
    explanation:
      'The black keys on a keyboard repeat in groups of two and three, and that repeating irregularity is a map you can read with your eyes and confirm with your fingers. C is the white key immediately to the left of a group of two black keys, and because the pattern repeats, a landmark found once can be found again anywhere on the instrument. That is why the lesson tells you to use the pattern rather than guessing from an edge. An edge is the worst possible reference: the keyboard in front of you may start or end at a different note from the one in a photograph, an eighty-eight key instrument and a small controller do not share the same first and last keys, and a keyboard drawn on a screen may be cropped. The two and three grouping, by contrast, is a property of the layout itself, so it tells you where C is no matter how many keys you can see. The practical sequence is to look before you touch: find the two black keys, then drop to the white key to their left, then verify by finding another pair further along and checking that the same relation gives you the same note name.',
    example:
      'Look at the keys in front of you and find a group of two black keys, ignoring everything else. The white key immediately to the left of that pair is a C. Touch it lightly and say C. Now find another group of two black keys, further up or further down, and repeat: the white key to the left of that pair is also a C. Do it a third time. You should now have three Cs located by the same rule, at three different places, without counting from either end of the keyboard. Next, use the black key groups as a check rather than the answer. Put a finger on the white key to the right of a group of three black keys and confirm that it is not the same landmark, because the two and the three groups sit in a fixed order and only one of them has a C on its left. Finish by naming the white keys you found and checking that the name is the same each time the pattern repeated.',
    depth: {
      definitions:
        'A key is a lever on a keyboard instrument that produces a pitch when pressed. The black keys are the raised keys, arranged in alternating groups of two and three. A landmark is a visible feature you can navigate by without counting from an edge. The layout is the fixed arrangement of black and white keys. An octave is the span after which the arrangement of keys repeats. C is the white key immediately to the left of each group of two black keys.',
      mechanism:
        'The layout works as an index because it is self similar. Every time the pattern of two and three black keys repeats, the surrounding white keys repeat with it, so a rule that finds one C finds all of them. This is stronger than counting, because counting accumulates error and depends on a starting point you might be wrong about. Looking for a shape has neither problem: the pair of black keys is either there or not, and you can check quickly by moving your eye along the keyboard. The order of the groups also carries information. Because the two group and the three group alternate in a fixed sequence, the left side of a two group and the left side of a three group are different notes, so the rule has to name the two group to be unambiguous. That naming is the entire content of the correction in this lesson.',
      secondExample:
        'Find the white key immediately to the left of a three group of black keys. It is not a C, and locating it by the same method shows that the pattern does the work while the group you choose supplies the identity. A second scene: imagine covering the ends of a keyboard with a cloth so only the middle is visible. Counting from an edge becomes impossible, and the two and three grouping still gives you every note you need. A third: look at a printed picture of a keyboard whose visible keys do not begin on a C. The grouping still tells you where a C is, and counting from the left edge of the picture does not.',
      mistake:
        'The commonest mistake is counting white keys from the left end of whatever instrument you happen to be at, which gives the right answer only when that instrument starts at the note you assumed. A second is mistaking any pair of black keys for the landmark, when there are also groups of three and the left side of a three group is a different key. A third is looking for the C above or below the pair rather than immediately to its left, which is a one key error that will sound wrong and look almost right. A fourth is touching the black key itself, which is a different note from the white key the rule names.',
      application:
        'Give yourself one minute. Find a group of two black keys and play the white key to its left. Say the name. Move to another pair and repeat. Aim for four Cs located in the minute, spread as widely across the keyboard as you can reach. Then, without touching anything, point to two more pairs and check that each has a white key on its left that you would call C. If you reach a keyboard that is shorter than you expected, the rule still works; the edge does not.',
      summary:
        'Read the keyboard by its repeating shape rather than by its edge. Find a group of two black keys, take the white key immediately to its left, and that is C wherever the pattern appears.',
    },
    readings: [
      {
        title: 'Wikipedia, Musical keyboard',
        url: 'https://en.wikipedia.org/wiki/Musical_keyboard',
        note: 'Read the sections describing the arrangement of keys and how the layout repeats across an octave. The lesson turns that arrangement into a locating rule: the white key immediately to the left of a two group of black keys is C.',
      },
      {
        title: 'Wikipedia, Piano',
        url: 'https://en.wikipedia.org/wiki/Piano',
        note: 'Read the section on the layout of the keyboard and note that instruments differ in how many keys they carry. That difference is the reason the lesson forbids counting from an edge and asks you to use the repeating pattern instead.',
      },
    ],
    visual: {
      title: 'Two black keys, then one white key to the left',
      description:
        'A locating sequence that finds C by shape rather than by counting from an end of the keyboard. Look before you touch at every step.',
      steps: [
        'Look at the keyboard and find a group of two black keys',
        'The white key immediately to the left of that pair is C; touch it and say C',
        'Find a second pair further along and repeat the rule',
        'Find a third pair and confirm that the name is again C',
        'Put a finger to the left of a group of three black keys and check the name is different',
        'Point to two more pairs without touching and predict the C before you press',
      ],
    },
  },
  '06': {
    explanation:
      'The common letter names cycle from A to G and then repeat, so after G comes A and not an eighth letter. The second half of the lesson is the part learners skip: moving to the next letter does not imply that every adjacent letter pair is the same distance apart. On a keyboard the black keys sit between most of the white keys, and where they do, two neighbouring white keys are further apart than where they do not. The letter names are a naming system, not a ruler. Because the names cycle through seven letters while the keyboard divides the same span into a larger number of smaller steps, the gaps in the naming cannot all be equal. You see the consequence in two places on the white keys that sit directly next to each other with no black key between them; those pairs are the shortest steps, and the named pairs like C and D or F and G are wider. This is why the lesson trains the spoken cycle and the keyboard together: saying A through G tells you the order of the names, and moving from key to key tells you that equal letter steps are not equal pitch steps.',
    example:
      'Say A, B, C, D, E, F, G out loud, slowly, and then start again at A. Do not say H. Repeat the cycle three times until the return to A feels natural rather than corrected. Now put a finger on a white key and play successive white keys upward while saying successive letters. Go slowly enough to look at each pair. Some of the pairs have a black key between them and some do not. Note where the black key is missing: those adjacent white keys are the closest pairs on the keyboard, and your finger travels a shorter distance than it did for the wider pairs. Play the cycle twice more and stop at each missing black key to say what you noticed. You now have the letter cycle and a physical fact about the layout in one exercise, which is the aim. Finish by saying the cycle backwards from G down to A, which is harder than it sounds and confirms the order is memorised rather than guessed from the keyboard.',
    depth: {
      definitions:
        'A letter name is the label given to a pitch in the common seven letter system. The cycle is the order A through G followed by a return to A. A semitone is the smallest step between adjacent keys on a keyboard, counting both black and white keys. A whole tone is two semitones. An octave is the span after which the letter names repeat. Adjacent white keys are neighbouring white keys on the keyboard, whether or not a black key sits between them.',
      mechanism:
        'The naming system and the keyboard do not divide pitch space the same way, and the mismatch is the useful content. The keyboard divides an octave into equal small steps and then colours some of them black; the letter names arrive in a cycle of seven. Seven names cannot sit evenly on a division that uses more than seven steps, so the seven names land unevenly. The consequence is visible: where a black key fills the space between two white keys, those white keys are two steps apart, and where no black key fits, they are one step apart. That single fact explains why a learner who assumes equal letter steps will be off by a key somewhere and will not know why. Working the cycle by voice and by finger at the same time keeps the label and the distance in the same experience instead of teaching the labels in isolation from what they sit on.',
      secondExample:
        'Count the letters you used to cross from one C up to the next: C, D, E, F, G, A, B, C, which is eight names but seven letter steps, and then play the same span on the keyboard and count the keys you crossed. The two counts differ, and the difference is the point. A second scene: say the cycle as a rhyme or a list while walking, and then say it while touching keys. The first version is pure naming; the second has the uneven distances in it. A third: try to place eight equal steps between two Cs and notice that you cannot, because the number of keys is fixed by the layout and the names are not.',
      mistake:
        'The obvious error is adding an eighth letter after G. A less obvious one is assuming that every letter step is the same size, which leads to a learner who can recite the alphabet and still cannot find a named note accurately. A third error is learning the cycle only on the keyboard and never aloud, so the names are tied to finger positions and collapse when you move to a different starting key. A fourth is rushing the spoken cycle, which hides the very hesitation that tells you which step you have not yet memorised.',
      application:
        'Take thirty seconds. Say A through G aloud and return to A, three times, at a speed where you do not stumble. Then put a finger on a white key and play upward while saying successive letters, stopping at each pair of adjacent white keys that has no black key between them. Say out loud that those pairs are closer. If you find yourself reciting the letters faster than you can move the finger, slow the voice to the finger rather than the finger to the voice.',
      summary:
        'The names run A to G and start again, and equal letter steps are not equal pitch steps. Say the cycle aloud and check it against the keys so the names and the distances stay together.',
    },
    readings: [
      {
        title: 'Wikipedia, Musical note',
        url: 'https://en.wikipedia.org/wiki/Musical_note',
        note: 'Read the opening sections on pitch and on the letter names used for notes. The lesson keeps to the seven letter cycle and the practical consequence that the names repeat after G rather than continuing to a new letter.',
      },
      {
        title: 'Wikipedia, Semitone',
        url: 'https://en.wikipedia.org/wiki/Semitone',
        note: 'Read the opening sections that define the smallest step on a keyboard. That unit is what makes the lesson point about unequal letter steps concrete: some adjacent white keys are one step apart and others are two.',
      },
    ],
    visual: {
      title: 'Seven names, uneven steps',
      description:
        'A naming sequence that pairs the spoken letter cycle with the keyboard so the cycle and the distances are learned together.',
      steps: [
        'Say A through G aloud and return to A, three times',
        'Do not add a letter after G; the cycle restarts',
        'Put a finger on a white key and play upward while saying successive letters',
        'Look for the pairs of adjacent white keys with no black key between them',
        'Say that those pairs are the closest ones your finger crossed',
        'Say the cycle backwards from G down to A as a check',
      ],
    },
  },
  '07': {
    explanation:
      'A comfortable hand and released tension support control, and the lesson puts that before anything else because force and locked joints are not prerequisites for a clear note. Pressing a key and letting it go is a two part action, and most beginners practise only the first part. The press is short; the release is what restores the hand to a state from which the next press can be made. When the shoulder stays raised or the wrist stays stiff after the sound has begun, the tension carries into the following note, and the hand accumulates work it does not need. The physical checks in this lesson are deliberately unglamorous: play one key, listen, then notice whether your shoulder is higher than it was before you started. If it is, reset it before repeating rather than pressing on through the tightness. Persistent discomfort is not a signal to try harder; the lesson is explicit that it is a signal to stop and to adjust your setup or to seek qualified guidance. What you are building is a default that you can return to, so that speed later has somewhere relaxed to come from.',
    example:
      'Sit as you normally would and let both arms hang for a moment before you put your hands on the keys. Notice where your shoulders are. Now press one white key with one finger at a comfortable volume and release it. Do not play four notes; play one. After the release, check the shoulder on that side. If it rose and stayed up, lower it deliberately and let the arm settle before you press again. Repeat the single press and release five times, resetting whenever you catch the shoulder holding. Then play the same key three times in a row without stopping and check again. The question after each attempt is not whether the note sounded, because it will have sounded, but whether you could make the next one from the position you ended in. If the answer is no, the press was doing more work than the key needed, and the correction is less, not more.',
    depth: {
      definitions:
        'Touch describes how the finger contacts and leaves a key. Tension is unnecessary muscular work held after it is needed. Release is the moment the finger comes off the key and the sound stops. A deliberate press is one you have prepared, rather than one that happens while you are thinking about something else. Setup means the height and position of the bench, keyboard and your own body. Strain is discomfort that persists and that you should not practise through.',
      mechanism:
        'A key needs only enough force to travel and to trigger its mechanism, and any extra force you supply has nowhere to go but into your hand, wrist and shoulder, where it is held as tension. That held work is what makes control harder rather than easier, because a tense finger cannot adjust finely and a raised shoulder restricts the arm above it. Release matters for the same reason in reverse: it is the moment the system returns to rest, and a hand that never returns to rest has less range left for the next press. The shoulder check works because it is easy to feel and hard to fake. You are not trying to become limp; you are trying to stop holding what the note does not require. Practising single presses rather than passages makes the check possible, since a run of notes hides the moment where tension started.',
      secondExample:
        'Press a key with your wrist held stiff and notice that the sound is produced and nothing about your hand is available for the next note. Release, shake the hand out gently, and press the same key with the wrist free. The sound may be very similar; the difference is in the state you are left in. A second scene: pick up a light object from a table and put it down, then pick it up again. Your hand returns to a neutral shape between the two, and the second lift starts from that shape. A third: tap a table with one finger ten times at an even rate and check your shoulder at the end. If it climbed during the tapping, the tenth tap was made by a stiffer finger than the first.',
      mistake:
        'The commonest error is pressing harder when a note sounds wrong or faint, which adds tension without fixing the cause. A second is treating tension as evidence of effort and therefore of seriousness. A third is checking only the hand and never the shoulder, neck or jaw, which are where held work usually hides. A fourth is pushing on through discomfort in the belief that it will pass, when the lesson says plainly that persistent discomfort should stop the session and prompt a change of setup or qualified advice. A fifth is ignoring the release entirely, so every note begins from the position the previous one ended in.',
      application:
        'For thirty seconds, do nothing but press one key, release it, and check the shoulder. Reset whenever the shoulder is up. Then play the same key three times in a row without stopping and check again after the third. Then play a single note with a different finger and check. The whole exercise is five or six presses. If any press produces discomfort in the hand or arm, stop and review your setup rather than continuing; if the discomfort persists afterwards, seek qualified guidance.',
      summary:
        'Press for as long as the key needs and release deliberately, then check the shoulder before repeating. Persistent discomfort is a reason to stop and adjust, not to press harder.',
    },
    readings: [
      {
        title: 'Wikipedia, Piano',
        url: 'https://en.wikipedia.org/wiki/Piano',
        note: 'Read the section on the keyboard mechanism to see what a key actually requires in order to sound. The lesson uses that to justify starting with one gentle press and a release, and to keep force out of the practice.',
      },
      {
        title: 'MIT OpenCourseWare, Fundamentals of Music',
        url: 'https://ocw.mit.edu/courses/21m-051-fundamentals-of-music-spring-2007/',
        note: 'Read the course overview and the assignment descriptions that involve playing at the keyboard. It is a useful model for how a beginner keyboard course structures first contact with the instrument, which is the stage this lesson sits at.',
      },
    ],
    visual: {
      title: 'One press, one release, one check',
      description:
        'A short physical sequence for finding out whether your hand returns to rest between notes. It needs one key and no speed.',
      steps: [
        'Let both arms hang, then put one hand on the keys and notice the shoulder',
        'Press one key at a comfortable volume and release it',
        'Check whether the shoulder rose and stayed up',
        'Lower the shoulder deliberately and let the arm settle',
        'Repeat the single press and release five times, resetting each time',
        'Play three notes in a row and check the position you ended in',
      ],
    },
  },

  '08': {
    explanation:
      'A stable, comfortable instrument position frees the hands to move, and the lesson asks you to settle that before you practise anything with the fretting hand. The reason is mechanical rather than decorative. If the guitar is not supported, the fretting hand ends up holding it up, and a hand that is holding an instrument cannot also move freely over the neck. Grip is the symptom to watch for: a thumb clamped behind the neck, a wrist bent to reach, a shoulder lifted to take the weight. The correction is not to squeeze less but to arrange the support so that less grip is required. The two things usually involved are where the instrument rests and at what angle the neck sits. Small changes there alter how far the fretting arm has to reach and how much the wrist must bend to get there. The rule of this lesson is a practical one: if maintaining the position requires a painful bend, the position is wrong and should be revised rather than endured. Comfortable support and relaxed access come before fretting speed, because speed built on a strained position has no safe place to stand.',
    example:
      'Sit down with the guitar and, before touching any strings with your fretting hand, rest it so that it stays where you put it. Take both hands away for a moment and see whether the instrument remains in position or begins to slide. If it slides, find a support that holds it, whether that is a strap, a footstool, the shape of your leg or the arm of a chair, and try again until it stays. Now bring the fretting hand to the neck without clamping the thumb. Reach for the strings nearest the body and then the strings furthest away, and notice where your wrist is in each case. If reaching requires bending the wrist to an angle that feels strained, change the angle of the neck or move the body closer to the instrument and try the same reach again. Do not add chords yet. The question for this session is only whether the instrument is being held by support or by your hand.',
    depth: {
      definitions:
        'Setup is the arrangement of instrument, seating and body that you play from. Support is whatever carries the instrument so your hands do not have to. The fretting hand is the hand that stops the strings against the neck. Wrist angle is how far the wrist deviates from a straight line with the forearm. Grip is force applied to hold rather than to play. Relaxed access means reaching the strings you need without strain.',
      mechanism:
        'The body solves reach problems by borrowing from somewhere else. If the neck sits low and far away, the wrist bends and the shoulder rises to close the distance, and the hand that is doing that work is the same hand you want to move freely later. Changing support changes the geometry, which is why the lesson treats setup as a playing skill rather than as furniture. Two adjustments usually do most of the work: bringing the instrument closer to the body so the fretting arm does not have to extend, and raising the neck so the wrist can stay closer to a straight line. Neither changes the notes you are playing. What they change is how much of your available movement is spent holding and how much is left for stopping strings. A position that requires a painful bend is telling you the geometry is wrong, and no amount of practice will make the geometry stop being wrong.',
      secondExample:
        'Compare two seated positions. In the first, the guitar rests low and away from the body, and reaching the upper strings pulls the fretting wrist into a sharp bend. In the second, the instrument is closer and the neck is a little higher, and the same reach needs much less wrist movement. The strings and the notes are identical in both, so the difference you are feeling is entirely setup. A second scene: try the same comparison standing with a strap. If the strap length is set so the instrument hangs where your seated position puts it, the reach you solved while sitting transfers; if it hangs lower, you reintroduce the bend when you stand. A third: hold the neck with a light thumb contact for ten seconds and see whether the instrument starts to tilt, which tells you whether your hand is carrying it.',
      mistake:
        'The commonest error is clamping the neck with the thumb to stop the instrument moving, which converts a support problem into a hand problem and makes every later exercise harder. A second is accepting a painful wrist bend as something to build strength through, when the lesson says the opposite. A third is adjusting the instrument once and never revisiting it, even though a different chair or a standing session changes everything. A fourth is practising only while seated and then discovering on stage that the standing setup has quietly restored the strain.',
      application:
        'For one minute, work only on support. Rest the guitar so it stays put, take both hands away, and check. Bring the fretting hand up without gripping and reach the nearest and furthest strings, checking the wrist each time. Adjust the angle of the neck or your distance from the instrument and repeat the two reaches. Stop when both reaches are possible without strain, and make a note of the position, because that position is the one to return to at the start of every later session. If any position causes pain, revise it rather than practising through it.',
      summary:
        'Let support hold the instrument and let the hand do only the playing. If a position needs a painful wrist bend, change the setup instead of enduring it.',
    },
    readings: [
      {
        title: 'Wikipedia, Guitar',
        url: 'https://en.wikipedia.org/wiki/Guitar',
        note: 'Read the sections on the parts of the instrument and on how it is held and played. The lesson applies that to one decision: the instrument is supported by something other than the fretting hand before any fretting practice begins.',
      },
      {
        title: 'MIT OpenCourseWare, Fundamentals of Music',
        url: 'https://ocw.mit.edu/courses/21m-051-fundamentals-of-music-spring-2007/',
        note: 'Read the course overview to see how a first course sequences playing before theory. The lesson follows the same order, putting a stable and comfortable instrument position ahead of any question about how fast the fretting hand can move.',
      },
    ],
    visual: {
      title: 'Support first, then reach',
      description:
        'A setup sequence that separates holding the instrument from playing it. Nothing in it requires a chord or a scale.',
      steps: [
        'Rest the guitar and take both hands away to see whether it stays put',
        'If it slides, change the support until it holds without your hands',
        'Bring the fretting hand to the neck without clamping the thumb',
        'Reach the nearest and the furthest strings and note the wrist angle',
        'Change the neck angle or your distance and repeat both reaches',
        'Keep the position that lets both reaches happen without strain',
      ],
    },
  },
  '09': {
    explanation:
      'A fretted note needs contact near the fret and a clean pluck, and the lesson adds the part that saves beginners a lot of squeezing: increase pressure only as needed. Buzzing is the sound of a string that has not been stopped cleanly against the fret, and it has several possible causes rather than one. The fingertip can be sitting on the metal instead of just behind it, which mutes or rattles the string. The fingertip can be too far back from the fret, so the string is pressed but not cleanly stopped. Another finger can be touching the string by accident. The instrument itself may be set up in a way that makes clean notes hard at low pressure. Because the causes are different, the order of corrections matters. Placement is checked first because it costs nothing and fixes most cases; force is added only after placement is right, and then only in small amounts. The useful habit is to move the fingertip slightly and listen, rather than to squeeze harder and hope. Excessive pressure does not improve a note that was already placed badly, and it adds tension to the hand at the same time.',
    example:
      'Pick one string and place one fingertip just behind a fret, close to the wire but not on it, and pluck gently. Listen to the note rather than to how hard you are pressing. If it buzzes, move the fingertip a little closer to the fret wire and pluck again. If it still buzzes, move it a little further back and pluck again. Two or three small moves usually show you where the clean spot is, and the exercise is over quickly. Then release and place the same finger on the same string at a different fret and repeat. Finally, place a finger on a note and pluck twice: once with light pressure and once with more. If both sound clean, the light pressure was enough and the extra force was unnecessary. If the light one buzzes and the heavier one is clean, you found the minimum, and that minimum is what you want to use from then on.',
    depth: {
      definitions:
        'A fret is one of the metal strips across the neck, and fretting means stopping a string against one. Just behind a fret means on the side of the wire nearer the body of the instrument, not on top of the wire. To pluck is to set the string moving. Buzz is an unclear, rattling sound from a string that is not stopped cleanly. Pressure is the force a fingertip applies to the string. The setup of the instrument is how the neck, strings and action are adjusted.',
      mechanism:
        'A clean fretted note depends on the string being stopped at one specific point, and that point is the fret wire, not the space behind it. Pressing on the wire itself tends to deaden the string; pressing far behind the wire leaves the string free to vibrate against the fret and produce buzz. The distance between the fingertip and the wire is therefore the variable that matters most, and it is small enough that a fingertip width can be the difference between clean and buzzing. Pressure matters too, but only up to the point where the string is fully stopped; beyond that, additional force changes nothing about the sound and everything about the tension in your hand. That is why the lesson routes you through placement first and treats pressure as the second question, and why an instrument whose setup makes clean notes hard at low pressure is worth having checked rather than fought.',
      secondExample:
        'Place a fingertip in the middle of the space between two frets and pluck, then move the same fingertip to just behind the upper fret and pluck again. The second placement is usually cleaner, and the difference is the distance to the wire rather than the amount of force. A second scene: notice a nearby finger resting against the string you are playing, which produces the same buzz as a bad placement. Lifting that finger gives a clean note with no change of pressure at all. A third: play the same note on two different strings and compare. If one buzzes at every fret and the other does not, the problem is more likely the instrument than your fingertip.',
      mistake:
        'The first error is squeezing as hard as possible at the first buzz, which masks the placement problem and builds tension. A second is placing the fingertip on the fret wire itself, which can deaden the note. A third is assuming buzz always means a weak finger, when the string may be stopped by an adjacent finger or the instrument may need adjustment. A fourth is plucking harder to cover a buzz, which makes the buzz louder rather than removing it.',
      application:
        'Spend one minute on three strings. For each, place a fingertip just behind a fret, pluck gently, and if it buzzes, move the fingertip slightly and pluck again before changing anything about your pressure. Once a clean note is found, pluck it twice, softly and then a little firmer, and notice whether the firmer one sounds any better. If it does not, return to the softer one. Stop if your hand tires, since the aim is placement and not endurance.',
      summary:
        'Check where the fingertip sits relative to the fret wire before you check how hard you press. Move the finger, listen, and add pressure only when placement alone will not do it.',
    },
    readings: [
      {
        title: 'Wikipedia, Fret',
        url: 'https://en.wikipedia.org/wiki/Fret',
        note: 'Read the opening sections on what a fret is and how a string is stopped against it. The lesson turns that into a placement rule: contact just behind the wire, and pressure only as much as the stopped note needs.',
      },
      {
        title: 'Wikipedia, Guitar',
        url: 'https://en.wikipedia.org/wiki/Guitar',
        note: 'Read the sections on the strings and the neck to see why a note depends on both fingertip placement and the condition of the instrument. The lesson keeps setup in the list of causes so buzzing is not automatically blamed on weak fingers.',
      },
    ],
    visual: {
      title: 'Move the finger before you squeeze',
      description:
        'A placement sequence for getting one clean note. It uses one string, one finger and very light plucking throughout.',
      steps: [
        'Place one fingertip just behind a fret, close to the wire but not on it',
        'Pluck gently and listen to the note rather than to the pressure',
        'If it buzzes, move the fingertip slightly and pluck again',
        'Repeat two or three small moves to find the clean spot',
        'Check whether an adjacent finger is touching the same string',
        'Pluck softly and then firmer, and keep the softer one if it is equally clean',
      ],
    },
  },
  '10': {
    explanation:
      'MIDI carries note and control messages, not recorded sound. That single sentence decides how you troubleshoot a silent controller, because the lesson then says that a controller needs an appropriate sound source and routing to become audible. A key press on a MIDI keyboard produces information: which note was played, how hard, and when it stopped. That information has no sound in it. The sound comes from whatever instrument software receives the message, and only if the message reaches that instrument at all. This is why the same key press can produce a piano, a bass or nothing at all without the keyboard changing in any way. Silence therefore points at routing rather than at the hardware, and the first check is which track is selected and whether it is receiving from your controller. The habit worth building early is to look at the activity indicator before reaching for the volume control. If the software shows that messages are arriving, the keyboard is working and the problem is downstream. If nothing is arriving, the problem is upstream and turning the speakers up will not help.',
    example:
      'Open your software and select one instrument track. Press a single key on the controller and watch the software while you do it. Ideally you will see an activity indicator respond and hear a sound at a low listening level. Now change one thing at a time. Select a different track and press the same key: if sound moves to the new instrument, the routing followed the selection and you have learned how the app decides where messages go. Select no track, or an audio track rather than an instrument track, and press again: if the key is silent, you have reproduced the silent case deliberately, which is much more useful than meeting it by accident later. Return to the instrument track and confirm the sound comes back. Finish by pressing the key softly and then firmly and observing that both presses arrive as messages, since the difference between them is data rather than a different recording.',
    depth: {
      definitions:
        'MIDI is a control protocol that carries messages about notes and about performance rather than audio. A message is one packet of that information, for example a note starting or a note stopping. A controller is a device that sends such messages, usually with keys, pads or knobs but no sound of its own. Routing is the path a message takes from the device to a track and its instrument. An instrument track is a track in the software that produces sound from incoming messages. Velocity is the number in a message that describes how hard a note was played.',
      mechanism:
        'Separating what is sent from what makes the sound explains almost every confusing symptom. A MIDI message names a note and a velocity and later sends a stop. The receiving instrument decides what those names mean and how they sound, so the same message can be a piano, a pad or silence. Silence happens when the message has no destination, which is a routing question, or when the destination produces no sound, which is an instrument question, or when the listening level is down, which is an output question. Checking in that order follows the signal path rather than guessing. Activity indicators let you test the first link without any sound at all, which is the fastest way to split a silence problem into an upstream half and a downstream half. This is also why a MIDI recording can be edited later in ways an audio recording cannot, since the notes are still data.',
      secondExample:
        'Save a short phrase played on the controller, then load a different instrument on the same track and play it back. The notes are unchanged and the sound is completely different, which is the clearest demonstration that the recording holds instructions rather than audio. A second scene: record the same phrase as audio from a microphone and try to change one wrong note afterward. In the audio case the pitch is part of the waveform, whereas in the MIDI case the pitch is a value you can edit. A third: press a key while no track is armed or selected and watch that nothing is captured, even though the keyboard is behaving normally.',
      mistake:
        'The classic error is raising the volume to fix silence that comes from routing, which either does nothing or makes the eventual sound far too loud. A second is assuming a silent key means a broken controller. A third is recording audio when the intention was to record notes, which throws away the editability that made MIDI worth using. A fourth is changing several settings at once, so you never learn which one mattered. A fifth is leaving the listening level high while troubleshooting, which is uncomfortable and unsafe once something does sound.',
      application:
        'For one minute, do a routing check with the sound low. Select an instrument track, press one key, and confirm activity and sound. Change track selection and press again to see whether the sound follows. Deliberately select an audio track and press the key to reproduce silence. Return to the instrument track and confirm the sound returns. Only after all of that, if there is still no sound, consider the output level. Write down the two settings you changed, because that note is what turns this from luck into knowledge.',
      summary:
        'MIDI sends instructions, not audio. When a controller is silent, check selection and routing first and leave the volume alone until you know where the messages are going.',
    },
    readings: [
      {
        title: 'Wikipedia, MIDI',
        url: 'https://en.wikipedia.org/wiki/MIDI',
        note: 'Read the opening sections that describe MIDI as a protocol for messages and not as a recording of sound. The lesson applies that to one troubleshooting habit: check routing and selection before touching any level control.',
      },
      {
        title: 'Wikipedia, Digital audio workstation',
        url: 'https://en.wikipedia.org/wiki/Digital_audio_workstation',
        note: 'Read the sections on tracks and on how instrument and audio tracks differ. That difference is what the drill in this lesson uses when it deliberately selects an audio track to reproduce a silent key press.',
      },
    ],
    visual: {
      title: 'One key press, then one change at a time',
      description:
        'A routing check for a silent controller. Keep the listening level low throughout and change only one setting between presses.',
      steps: [
        'Select one instrument track and press a single key on the controller',
        'Watch for an activity indicator while you press',
        'Select a different track and press the same key to see where the sound goes',
        'Select an audio track and press again to reproduce the silent case deliberately',
        'Return to the instrument track and confirm the sound comes back',
        'Only then consider output level, and record the two settings you changed',
      ],
    },
  },
  '11': {
    explanation:
      'An interval describes the pitch distance between two notes, and the lesson draws a line that beginners blur: naming a distance is a different skill from memorising one absolute pitch. Absolute pitch is knowing that a given sound is a C. An interval is knowing that this sound is an octave above that one, which is a relation and not a label. The practical consequence is that intervals travel. Play C and then the next C above it and you have an octave. Move both notes up or down by the same amount and the relation between them is unchanged, because what you moved was the pair and not the gap. This is why the lesson tells you to practise comparing pairs rather than drilling single notes. A learner who only ever plays one octave in one place has learned a location; a learner who plays the same relation starting from several different notes has learned the interval.',
    example:
      'Play C and then the next C above it, one after the other, at a comfortable volume. Hum the second note after you play it, if it sits in a comfortable part of your voice. Now find another C, some distance away, and play the pair that starts there: the same gap should be audible even though both notes are higher or lower than before. Do this from three starting points. Each time, listen for the relation rather than for the note names. A useful check is to sing the lower note and then reach for the higher one without playing it first; if the reach lands on the octave, the interval is in your ear and not only in your fingers. Then do the same exercise in reverse, playing the higher note first and the lower second. The relation is the same in both directions, and the fact that it sounds like the same relation is what makes an interval portable.',
    depth: {
      definitions:
        'An interval is the distance in pitch between two notes. An octave is the interval between a note and the next note of the same name above or below it. Transposition is moving music to a different pitch level while keeping the same intervals. Absolute pitch is the ability to identify a note by name from its sound alone. Pitch distance is how far apart two notes are, described as a relation rather than as a location. A relation is what stays the same when both notes move together.',
      mechanism:
        'The ear compares notes rather than measuring them. When two notes are played in succession, the second is heard partly in relation to the first, and that relation survives being moved because both notes moved together. This is why transposition works at all, and why a melody can be recognised in a different key. Absolute naming is a separate skill that some people have and most do not, and nothing in this lesson requires it. Practising pairs therefore trains the part of hearing that is available to everyone. Comparing several starting points is what turns a single memorised example into a general one, because each new start forces you to hear the relation freshly instead of recognising a familiar location. Humming is included because the voice gives you a second way to produce the interval, which shows whether the relation is in your ear or only in your hand.',
      secondExample:
        'Play an octave pair low on the instrument and then play the same pair high. The second pair is not the same sound, but it is the same interval, and that distinction is the thing to notice. A second scene: sing the first two notes of a song you know well that begins with a large leap, then find those two notes on your instrument. You are locating an interval you already carry rather than learning a new one. A third: play one note and deliberately aim for the octave above without looking, then check. Being wrong by a small amount tells you the relation is approximate; landing on the octave tells you it is available.',
      mistake:
        'The commonest error is memorising the name of one note and calling that interval knowledge, which leaves the learner unable to recognise the same distance elsewhere. A second is assuming the interval changes when the pair moves, so a high octave feels like a different thing from a low one. A third is treating this as an absolute pitch exercise and becoming discouraged at being unable to name single notes, which is not what the lesson asks. A fourth is playing so fast that the two notes blur and the relation cannot be heard at all.',
      application:
        'For one minute, play an octave pair from three different starting notes, humming the second note after each pair. Then reverse the order so the higher note comes first. Then pick one starting note and sing the octave above it before playing it, to see whether the reach is reliable. Keep the volume comfortable and the pace slow enough that each pair is two separate events rather than one smear. If a pair does not sound like the others, repeat just that pair twice more rather than adding new starting notes.',
      summary:
        'An interval is a relation, so it survives being moved. Play the same octave from several starting notes and learn the distance rather than one location.',
    },
    readings: [
      {
        title: 'Wikipedia, Interval (music)',
        url: 'https://en.wikipedia.org/wiki/Interval_(music)',
        note: 'Read the opening sections that define an interval as a distance between pitches and introduce the octave as one of them. The lesson keeps to the octave and adds the practical move of transposing the pair to show the relation is portable.',
      },
      {
        title: 'Wikipedia, Semitone',
        url: 'https://en.wikipedia.org/wiki/Semitone',
        note: 'Read the opening sections that describe the smallest step between two pitches. Intervals are counted in these steps, which is why a relation can be described as a number of steps and reproduced from any starting note.',
      },
    ],
    visual: {
      title: 'The same gap from three places',
      description:
        'A listening sequence that shows an interval as a relation you can move. It needs no note names, only a starting key and the next note of that name above.',
      steps: [
        'Play a note and then the next note of the same name above it',
        'Hum the second note after hearing it',
        'Start the same pair from a second note and listen for the same gap',
        'Start it from a third note and compare with the first two',
        'Reverse the pair so the higher note is played first',
        'Sing the upper note before playing it, then check where you landed',
      ],
    },
  },
  '12': {
    explanation:
      'A scale orders pitches according to a pattern, and playing notes in sequence is how you hear those relationships. The contrast in this lesson is between successive and simultaneous sound. A short ascending fragment played one note at a time is a line; the same notes sounded together are a chord, and those are different musical actions even when the pitches overlap. That is why the lesson uses a five note fragment and a three note chord in the same position rather than asking you to memorise a definition. The order carries the information. When pitches arrive one after another, the ear compares each with the one before it and builds an expectation about where the line is going; when they arrive together, the ear compares them all at once and hears a blend. This fragment is a practice shape rather than a description of every scale, and the lesson says so, because a learner who generalises from five notes will be confused by scales of a different size later. Slow, ordered, unbroken playing is what makes the pattern audible. Speed hides the very relationships the fragment exists to show.',
    example:
      'Find C on the keyboard using the landmark from the earlier lesson. Play C, D, E, F and G slowly, one at a time, listening between each pair rather than at the end of the whole group. The notes arrive in order and each one is heard partly as a step up from the one before. Now play C, E and G gently together. The three pitches arrive at once and the result is a blended sound rather than a sequence, which is the contrast the lesson is drawing. Return to the fragment and play it downward, G, F, E, D, C, and notice that it feels like the same set of notes with the direction reversed. Then play the fragment and the chord alternately three times each. If a finger tenses or a note is missed, reset the hand rather than pushing on, and note that the fragment is a fragment: it is five notes chosen for practice, not a claim that scales have five notes.',
    depth: {
      definitions:
        'A scale is an ordered set of pitches organised by a pattern of steps. Ordered means the pitches are arranged in sequence rather than as a group. A fragment is a short excerpt used for practice, not a complete statement of a scale. Successive means one sound after another; simultaneous means sounds at the same time. A chord is a set of pitches sounded together. A step is the distance between two adjacent members of the ordered set.',
      mechanism:
        'Direction changes what the ear can do. Played in sequence, each pitch becomes the reference for the next, so the pattern of steps becomes audible as a shape that rises and falls. Played together, the pitches fuse into a single event and the ear hears colour rather than movement. The lesson uses both in the same position so that the relation between the order and the blend is direct. Keeping the fragment short and slow matters because the comparisons are local: if you play five notes quickly, you hear a run rather than a series of steps. The reset instruction matters too. A tense hand introduces uneven spacing and uneven force, which makes a pattern sound irregular when the pattern is fine, and the learner then corrects the wrong thing.',
      secondExample:
        'Sing or hum the same five notes after playing them, and listen to whether your voice makes the steps evenly. The voice has no keys to help and so shows whether the pattern is in your ear. A second scene: play the five notes as a group by holding them all at once and compare with the sequence. The same pitches produce a static sound instead of a moving one, which is the difference the lesson names. A third: play the fragment starting on a different note using the same shape of steps and hear that the order is what makes it recognisable.',
      mistake:
        'The frequent error is concluding that scales have five notes, which is generalising from a practice fragment the lesson explicitly limits. A second is playing the fragment as fast as possible, which removes the step by step hearing it was designed to produce. A third is treating the fragment and the chord as interchangeable because they use overlapping notes, when the successive and simultaneous actions sound entirely different. A fourth is forcing a fingering through tension instead of resetting the hand.',
      application:
        'For one minute, locate C through G and play each slowly upward, listening for an unbroken ordered line. Reverse the sequence downward. Pause and play C, E and G together gently so the contrast is immediate. Then repeat the fragment once more, slowly, and check three things: no step was skipped, the pace stayed even, and the hand stayed relaxed. If any of those failed, repeat the same five notes rather than adding new ones.',
      summary:
        'A scale is an order, and the order is what you hear when notes arrive one after another. Keep the fragment short and slow, and do not read a five note practice shape as a definition.',
    },
    readings: [
      {
        title: 'Wikipedia, Scale (music)',
        url: 'https://en.wikipedia.org/wiki/Scale_(music)',
        note: 'Read the opening sections that describe a scale as an ordered set of pitches and show that scales come in different sizes. That wider view is why the lesson calls its five notes a practice fragment rather than a definition.',
      },
      {
        title: 'Wikipedia, Musical note',
        url: 'https://en.wikipedia.org/wiki/Musical_note',
        note: 'Read the sections on pitch and on how notes relate to one another in a series. The lesson uses that relation directly: five notes played in order, listened to as steps rather than as a single run of sound.',
      },
    ],
    visual: {
      title: 'One at a time, then all at once',
      description:
        'A short playing sequence that contrasts an ordered line with a grouped sound in the same position on the keyboard.',
      steps: [
        'Find C using the two black keys landmark',
        'Play C, D, E, F and G slowly, listening between each pair',
        'Play the same five notes downward from G to C',
        'Play C, E and G together gently and hear the blend instead of a sequence',
        'Alternate the fragment and the chord three times each',
        'Check that no step was skipped and the pace stayed even',
      ],
    },
  },
  '13': {
    explanation:
      'A triad combines three pitch classes in a structured relationship, and the familiar C major triad uses C, E and G. Two things matter in this lesson and the second is the one that gets lost: hearing the combination matters as well as knowing the labels. Knowing that the notes are C, E and G is a fact you can recite. Hearing what those three do when they sound together is a skill, and it is the reason the exercise plays them separately before playing them together. The separate version lets you identify the parts, and the grouped version lets you hear the result. The structure matters as much as the membership. C, E and G are not consecutive letter names: each of the pairs C to E and E to G is a third, whereas C to D and D to E are seconds. So a triad is not simply any three neighbouring notes. That is exactly what the distractor in this lesson tests, and the correction says the same thing. A triad is three specific pitch classes at specific distances, and the sound of them together is what makes it a chord.',
    example:
      'Find C using the landmark, then find E and G from it, and play the three notes one at a time while naming each. Listen to the two gaps you cross: C to E, then E to G. Now play all three together gently, with equal pressure and no extra force on any one key. The grouped sound is a chord, and it should sound stable rather than tense. Release, then play them separately again in reverse order, G then E then C, to confirm the three parts. Next, play the same three pitch classes in a different order, starting on E and going to G and then C. The notes are the same three, and the sound is still recognisably the same kind of group, even though the lowest note has changed. Finish by playing C, D and E together and notice how different it feels from C, E and G. That comparison is the whole lesson in ten seconds.',
    depth: {
      definitions:
        'A pitch class is a pitch name considered without regard to which octave it sits in. A triad is a set of three pitch classes in a defined relationship. A chord is what you hear when pitches sound together. A third is an interval spanning three letter names, such as C to E. A second is an interval spanning two, such as C to D. Stacking means building a set by adding the next member at a fixed distance, which is how C, E and G relate.',
      mechanism:
        'Three pitch classes sound stable together when the distances between them form a settled shape, and leaving out the notes between them is part of what makes the group sound like a group. C, E and G are two thirds apart, each third stepped over the note in between. Playing C, D and E instead places three notes that are neighbours in the scale, and the closeness of the pitches creates friction rather than stability, which is why the distractor option sounds different rather than merely being labelled differently. Playing the notes separately first is a diagnostic: you learn which key produces which part, so that when they sound together you can tell whether one of them is missing or wrong. Playing them in a different order shows that the identity of the group belongs to the set rather than to the first note you happen to play.',
      secondExample:
        'Play the three notes together and then release only the middle one, keeping the outer two. The remaining pair sounds thinner, which tells you the middle note was contributing rather than decorative. A second scene: play the group in a high part of the keyboard and then in a lower part. The same three pitch classes sound heavier lower down and lighter higher up, and the identity of the group is preserved, which is why the lesson talks about pitch classes rather than single pitches. A third: play C, E and G and then C, D and E, and ask which one makes you want to hold it and which one makes you want to move on. That reaction is the stability difference, not a matter of taste.',
      mistake:
        'The main error is assuming any three notes form a triad, when the distances are the whole point; C, D and E do not make the triad in this lesson. A second is pressing hard to make a chord sound full rather than listening for balanced pressure. A third is learning the note names without ever hearing the group, which leaves you able to recite the answer to the question but unable to recognise the sound. A fourth is playing the notes separately so slowly and with such different force that the grouped version does not relate to them at all.',
      application:
        'For one minute, play C, E and G separately, then together gently, then separately again. Listen for each part in the grouped sound rather than only for the blend. Then play C, D and E together as a deliberate contrast and note the friction. Release a single note from the group and hear the change. Check that all three keys sound clearly and that your hand is not forcing them; reset a missed key rather than squeezing.',
      summary:
        'A triad is three pitch classes at set distances, not three neighbouring letters. Learn to hear C, E and G as a group, and compare it with C, D and E to hear the difference.',
    },
    readings: [
      {
        title: 'Wikipedia, Triad (music)',
        url: 'https://en.wikipedia.org/wiki/Triad_(music)',
        note: 'Read the opening sections that define a triad and show how one is built by stacking intervals. The lesson uses that to explain why C, E and G work together while C, D and E do not form the same group.',
      },
      {
        title: 'Wikipedia, Chord (music)',
        url: 'https://en.wikipedia.org/wiki/Chord_(music)',
        note: 'Read the opening sections on what makes a chord and on hearing several pitches at once. The exercise in this lesson depends on that distinction between knowing the labels and hearing the combined sound.',
      },
    ],
    visual: {
      title: 'Three parts, then the blend',
      description:
        'A keyboard sequence that identifies the parts of a triad before hearing them together, using one chord shape and one deliberate contrast.',
      steps: [
        'Find C, then E and G, and play them one at a time while naming each',
        'Notice the two gaps: C to E, and E to G',
        'Play all three together gently with even pressure',
        'Release, then play them in reverse order to confirm the parts',
        'Play the same three starting on E and listen for the same group',
        'Play C, D and E together and compare the friction with the first group',
      ],
    },
  },
  '14': {
    explanation:
      'Chord changes improve through slow accurate transitions with minimal unnecessary movement, and that ordering of the sentence is deliberate: speed should follow control rather than replace it. A change between two shapes is a path from one finger arrangement to another, and the hand learns whichever path you repeat. Repeat a rushed path with wrong notes and the hand learns the wrong path, which is why a learner can practise a change for a week and find it harder than on the first day. Repeat a slow accurate path and the hand learns something it can later run faster without breaking. The physical target in this lesson is not for the fingers alone. Moving only the fingers that have to move, keeping the ones that stay put where they are, and taking the shortest route cuts the amount of movement that has to be controlled, and a change you can perform silently and accurately is more useful than a rushed and noisy one, since the noise is usually the sound of fingers landing in the wrong places. The practical form here is to pause and inspect placement rather than to keep going.',
    example:
      'Choose two chord shapes you already find comfortable, not two new ones. Place the first shape, pluck each string in turn to check that all of them sound, then lift your fingers a small distance and place the second shape, without strumming. Stop and look at where each finger landed before you play anything. If one string is buzzing or silent, adjust that finger and check again. Now repeat the move between the two shapes eight times at a pace slow enough that every placement is correct. Only after those eight clean placements should you play the second shape once. Then reverse the change and do the same: eight silent placements, one sounding check. Notice whether any finger is travelling further than it has to. A finger that is already on a string both shapes share should stay where it is rather than lifting and coming back down.',
    depth: {
      definitions:
        'A chord shape is one arrangement of fingers that produces a chord. A transition is the move from one shape to another. Placement is where each fingertip ends up. Minimal movement means moving only the fingers that must move, as short a distance as possible. A silent change is a transition made without strumming. Control is accurate placement at a chosen speed.',
      mechanism:
        'The hand stores the path you repeat, including the mistakes in it, and it does not distinguish between a path you meant and a path you merely performed. That is why a rushed change trains an unreliable shape: the fingers arrive approximately, the strum masks the error, and nothing in the practice corrects the placement. Removing the strum removes the mask, so a silent change gives you direct feedback. Reducing movement helps for a related reason: the fewer fingers that move and the shorter their route, the fewer things can arrive in the wrong place. Holding shared fingers down is the clearest example, because those fingers cannot make an error if they never move. Speed then comes from repetition of a path that already ends accurately, so it is a byproduct of control rather than a substitute for it.',
      secondExample:
        'Take the two shapes and move between them with your fingers lifted well clear of the strings, then repeat with the fingers kept low. The high version gives your hand more to control and takes longer; the low version is easier to make accurate and is the one to repeat. A second scene: change shape only on a counted beat, once every four counts, and use the three counts in between to place the fingers rather than to rest. You are practising the placement, not the arrival. A third: play the second shape on its own and check every string before trying the change again. A change is only as good as the shape it lands in.',
      mistake:
        'The first error is speeding up as soon as one attempt succeeds, which pushes the path back into approximation. A second is strumming through every attempt, so the sound covers up placement errors. A third is lifting all fingers high off the neck on every change, which adds movement that has to be timed. A fourth is squeezing hard to hold a shape that is simply placed badly, which adds tension without fixing the placement. A fifth is practising two shapes so new that neither is reliable on its own.',
      application:
        'One minute, two shapes, no strumming for most of it. Move slowly from the first shape to the second, pause, inspect the placement, adjust anything that buzzes, and only then pluck the strings to check. Do eight silent placements and one sounding check. Then reverse the change for eight more. Prioritise clear notes over speed and stop if your hand tightens. Keep the practice on shapes you already own until the change is reliable at a slow pace, and only then allow the pace to rise.',
      summary:
        'A change is a path the hand will repeat, so repeat an accurate one. Move only the fingers that must move, check placement before strumming, and let speed come later.',
    },
    readings: [
      {
        title: 'Wikipedia, Guitar chord',
        url: 'https://en.wikipedia.org/wiki/Guitar_chord',
        note: 'Read the sections showing several chord shapes and how the same fingers are reused between them. That reuse is what the lesson builds on when it asks you to keep shared fingers in place during a change.',
      },
      {
        title: 'Wikipedia, Chord (music)',
        url: 'https://en.wikipedia.org/wiki/Chord_(music)',
        note: 'Read the opening sections on chords as groups of pitches. The lesson is about moving between two such groups on the guitar, and the page keeps clear that a shape is a way of producing a chord rather than the chord itself.',
      },
    ],
    visual: {
      title: 'Eight silent changes, one sounding check',
      description:
        'A transition drill for two comfortable guitar shapes. The count of silent changes is the exercise; the strum is only a check.',
      steps: [
        'Choose two shapes you already find comfortable',
        'Place the first shape and pluck each string to confirm it sounds',
        'Lift slightly, place the second shape, and stop before playing',
        'Inspect where each fingertip landed and fix any buzzing string',
        'Repeat eight silent placements, then one sounding check',
        'Reverse the change and notice any finger travelling further than needed',
      ],
    },
  },

  '15': {
    explanation:
      'Strumming combines a hand motion with beat placement, and the lesson asks you to begin with one gentle attack per beat and to keep the movement small enough to stay relaxed. Those two instructions solve different problems. One attack per beat makes placement unambiguous, because there is exactly one decision to make per beat rather than several. A small movement solves the timing problem that large movements create, since a large swing takes longer to complete and so has to start earlier, and the earlier it starts the more room there is for it to drift. Muting the strings, or strumming a single comfortable chord, removes the question of which notes are sounding and leaves timing as the only variable to listen to. The measure of success in this lesson is not volume. Loudness does not establish rhythmic control, and a learner who monitors loudness will raise the strum force instead of correcting the spacing. What to monitor first is even timing and relaxed movement: equal gaps between attacks, and a wrist that returns to where it started rather than tensing further with each strum.',
    example:
      'Mute the strings lightly with your fretting hand so a strum produces a soft percussive sound rather than a chord. Count four evenly and strum down once on each count. Do not count the strums afterwards; listen for equal gaps. If one gap is shorter than the others, slow the count down and repeat four strums. Now notice your wrist: does it return to a similar position before each strum, or does it creep further away each time? A wrist that creeps is a wrist that is working harder with each attack, and it will fail on the fifth or sixth. Repeat the four strums until the gaps are even and the wrist feels unhurried. Then try it with one comfortable chord instead of muted strings. The spacing should not change at all. If the chord makes the timing worse, that tells you the extra accuracy the chord requires was competing with the pulse, and muting again is the correct response.',
    depth: {
      definitions:
        'A strum is a hand movement that sounds several strings in quick succession. An attack is the moment a strum begins to sound. Muting reduces or stops a string from ringing, here used to remove pitch accuracy from the exercise. Beat placement is whether an attack lands on the beat or away from it. Follow through is the part of the movement after the strings have been crossed. Relaxed movement means the wrist and arm return to a workable position after each attack.',
      mechanism:
        'A hand movement takes a fixed amount of time to complete, and the attack happens partway through it. So the movement has to begin before the beat by roughly the time it takes to reach the strings. A larger movement takes longer, which pushes the start further back and makes the timing more fragile; a small movement can start late and still land accurately. That is why the instruction is to keep the movement small. Muting works because it removes a competing demand: when the strings are muted, a strum cannot sound a wrong chord, so the attention that would have gone to the fretting hand goes to the spacing instead. Loudness as a target fails for the same reason it fails in any timing exercise: the feedback it gives arrives after the fact and does not tell you about the gaps between attacks.',
      secondExample:
        'Strum four muted attacks and then play nothing for four counts, keeping the hand moving in the same small motion. The silent passes show whether your hand is maintaining the same route or whether it only works when it has something to hit. A second scene: strum four attacks with a large swing and then four with a small one, and compare how easy it was to keep the gap equal. Most people find the small one easier, which is the mechanism the lesson relies on. A third: count four evenly and strum on every second count only. The gaps double and the placement of each strum is still governed by the pulse rather than by the strum before it.',
      mistake:
        'The first error is judging a strum by how loud it is, which pushes the hand toward force rather than toward even spacing. A second is a large windmill motion that has to start too early and drifts. A third is strumming between the counts by accident, so the pattern becomes an extra attack rather than a placement on the beat. A fourth is adding a chord before the muted version is even, so pitch accuracy competes with timing and both suffer. A fifth is holding tension in the wrist, which shortens the movement over time and speeds the strums up.',
      application:
        'For thirty seconds, mute the strings, count four evenly, and strum once on each count. Listen for equal gaps and for a wrist that returns to the same place. If the gaps are uneven, slow the count and repeat four strums. If your wrist is tightening, reduce the size of the movement. Then play one comfortable chord and repeat the same four strums, checking that the timing did not degrade. The whole exercise is eight strums; its value is in the check after each group, not in the number of strums.',
      summary:
        'One gentle strum per beat, with a movement small enough to return to. Monitor even gaps and a relaxed wrist, and treat loudness as irrelevant to rhythmic control.',
    },
    readings: [
      {
        title: 'Wikipedia, Strum',
        url: 'https://en.wikipedia.org/wiki/Strum',
        note: 'Read the opening sections describing strumming as a hand motion across the strings. The lesson takes that motion and reduces it to one small attack per counted beat, so that placement rather than volume is what you are checking.',
      },
      {
        title: 'Wikipedia, Plectrum',
        url: 'https://en.wikipedia.org/wiki/Plectrum',
        note: 'Read the sections on how a pick is held and used. The lesson works with or without a pick, but the point is the same: a controlled contact with the strings matters more than force, and a relaxed hold supports even spacing.',
      },
    ],
    visual: {
      title: 'Strum once per count, listen for gaps',
      description:
        'A short strumming sequence built on muted strings first, so that timing is the only thing being judged.',
      steps: [
        'Mute the strings lightly with the fretting hand',
        'Count four evenly and strum down once on each count',
        'Listen for equal gaps rather than for volume',
        'Check whether the wrist returns to the same place after each strum',
        'Repeat four strums with one comfortable chord and compare the spacing',
        'If the chord makes the timing worse, return to muted strums',
      ],
    },
  },
  '16': {
    explanation:
      'Two hand coordination improves by reducing demands and establishing one stable part first, and independence grows from small reliable combinations rather than from immediate complexity. The example in this lesson is exact: hold one comfortable note in one hand while the other plays a slow short pattern. A held note is useful as an anchor because it requires almost no ongoing attention once it has been placed, so the second hand has something steady to work against. The failure mode is equally specific. When the timing collapses, the instinct is to try harder or to add notes, and both of those increase the demand that has already been exceeded. The productive response is the opposite: simplify until each part can be done alone, then recombine slowly. What you are training is not finger speed but the ability to keep a part running while attention goes elsewhere. That ability is built from combinations that are so small you can do them reliably, and each reliable combination is worth more than a difficult one you cannot repeat.',
    example:
      'Place one finger on a comfortable key and hold it so the note sounds. With the other hand, play two slow notes, one after the other, on the same beat spacing. Do not speed up. The held note should keep sounding while the two notes happen. If the held note breaks unintentionally, that is the signal that the combination was too large, and the response is not to press harder but to lift off and start again with a slower pace or with one moving note instead of two. Once two slow notes work reliably, add a third. Notice what you are listening for: not whether the notes are correct, which they are, but whether the held note stayed held and whether the two moving notes stayed evenly spaced. Then practise each hand alone for a few seconds and recombine, which shows whether the difficulty was in the part or in the combination.',
    depth: {
      definitions:
        'Coordination is doing two things at once so that each keeps its own timing. Independence means one part continues while the other changes. A stable part is one that holds without needing continuous attention. Recombination is putting two separately practised parts back together. Demand is the total amount of attention and movement a task requires. An anchor is a part that gives the other hand something steady to work against.',
      mechanism:
        'Attention is limited, and a task that exceeds it does not degrade gracefully: one part is simply dropped, which is why a held note stops sounding while the other hand moves. The fix is to change the ratio of demand to capacity rather than to try harder. Practising each part alone first reduces demand by showing that each part is individually possible; the difficulty then locates itself in the combination rather than in the technique. A held note is a good anchor because it is placed once and then monitored rather than produced continuously, so it occupies little attention while still giving the moving hand a reference. Combining slowly buys time for the attention to move between the parts, and that movement is the skill being trained, not something to eliminate.',
      secondExample:
        'Tap quarter notes with one hand and half notes with the other, and notice that the second pattern is not faster playing but a different cycle laid against the first. If the two rates collapse into one, reduce to tapping one hand and simply resting the other, then add the second pattern back slowly. A second scene: play a slow two note pattern with one hand while the other hand stays still for four counts and then plays a single note. There is now one event to place rather than a continuous part, which is a smaller demand. A third: hold a note with one hand and speak the beat aloud while the other hand plays. When speech and the moving hand stay together, the anchor worked.',
      mistake:
        'The first error is responding to collapse by adding notes, which raises demand further. A second is practising only the combined version, so you never learn which part is failing. A third is squeezing the held note harder to keep it going, which treats a coordination problem as a force problem. A fourth is speeding up as soon as one attempt works, which usually restores the collapse. A fifth is ignoring which hand broke down, when knowing that narrows the problem immediately.',
      application:
        'Spend one minute. Hold one comfortable note with one hand and play two slow notes with the other. Repeat until the held note does not break and the moving notes stay even. Then add a third moving note. If the combination collapses at any point, play each part alone for a few seconds and recombine at a slower pace. Write down the largest combination that held together; that number is where the next session starts.',
      summary:
        'Reduce the demand until each part is reliable, then recombine slowly. A held note makes a good anchor, and collapse is a reason to simplify rather than to try harder.',
    },
    readings: [
      {
        title: 'Wikipedia, Piano',
        url: 'https://en.wikipedia.org/wiki/Piano',
        note: 'Read the sections on the keyboard and on playing with both hands. The lesson takes the smallest case of that situation, one held note against one slow moving part, and treats a breakdown as a signal to reduce rather than to repeat harder.',
      },
      {
        title: 'MIT OpenCourseWare, Fundamentals of Music',
        url: 'https://ocw.mit.edu/courses/21m-051-fundamentals-of-music-spring-2007/',
        note: 'Read the course overview and the keyboard work it describes. A first course of this kind assumes small combinations before anything complex, which is the ordering this lesson applies to two hand practice.',
      },
    ],
    visual: {
      title: 'One held note, two slow notes',
      description:
        'A coordination sequence that reduces the task until the parts are separately reliable, then recombines them at the smallest size that holds.',
      steps: [
        'Hold one comfortable note with one hand so it sounds',
        'Play two slow notes with the other hand, without speeding up',
        'Check whether the held note stayed sounding',
        'If it broke, play each part alone for a few seconds',
        'Recombine at a slower pace, then add a third moving note',
        'Note the largest combination that stayed reliable',
      ],
    },
  },
  '17': {
    explanation:
      'A digital audio workstation separates tasks such as choosing sounds, sequencing patterns, arranging time and mixing signals, and knowing the task is what lets you find the right workspace. This lesson is about navigation rather than about music making, and it is worth taking seriously because a learner who cannot say which view answers which question spends their session hunting through panels instead of hearing anything. In FL Studio the separation is fairly explicit. Sounds and patterns are built where the channels and the note editor live; a pattern is then placed in the playlist, which is the view of time across the whole piece; and the mixer carries signal routing and level processing rather than the arrangement. Each of those answers a different question, and the question comes first. If you are asking where the song is, the answer is the playlist. If you are asking what notes the drum part plays, the answer is the note editor for that pattern. If you are asking why a channel is too loud, the answer is the mixer. Learning the mapping is faster than learning every button.',
    example:
      'Open a new project and add one instrument in the channel rack using whatever add control your version provides. Write three notes in the note editor for that instrument, then place that pattern once in the playlist. Listen from the top. Now place the same pattern a second time, later in the playlist, and listen again: the notes are identical both times, because the pattern is a container of data and the playlist is a list of when containers play. Change one note in the pattern and listen again: both placements changed, because you edited the data rather than one of the positions. Finally, mute the channel in the mixer and confirm the expected silence, then unmute. Each of those four moves lives in a different view, and you have now used every one of them for one pattern. If a step produces no sound, check that the pattern is actually in the playlist rather than only in the editor.',
    depth: {
      definitions:
        'A digital audio workstation is software that records, edits and arranges audio and note data. A pattern is a container of note data used by a channel. The channel rack holds the instruments and sounds a project uses. The note editor, called the piano roll in FL Studio, is where the notes of a pattern are written. The playlist arranges patterns in time across the song. The mixer routes signals and applies level processing.',
      mechanism:
        'Separating the views keeps two different questions apart. A pattern answers what is played, and the playlist answers when it is played and for how long a section lasts. Because those are stored separately, editing a pattern changes every placement of it, which is efficient while it is also a trap for a learner who edits the pattern when they meant to change one occurrence. The mixer is a third question again: the signal path after the sound has been generated, where level and routing live. Naming the question before clicking anything turns navigation into retrieval rather than search, and it also explains the confusion the distractor in this lesson points at: the mixer processes sound but does not decide the order of the song.',
      secondExample:
        'Mute a single channel in the mixer and listen. The arrangement is untouched and one part has gone, which shows the mixer acting on signal rather than on time. A second scene: delete a placement of a pattern from the playlist while leaving the pattern itself intact, then drag it back. The notes were never lost because you were changing the list of whens, not the data of whats. A third: write a note in the editor while the playlist is showing and watch where the change appears, which tells you which view you were actually editing.',
      mistake:
        'The first error is looking for the order of the song in the mixer, when the mixer deals with signal rather than time. A second is rewriting a pattern in order to change one placement of it, which alters every placement. A third is assuming that a silent channel means the software has failed, when the channel may be muted, unrouted or missing from the playlist. A fourth is learning the buttons without ever forming the question first, which makes every unfamiliar version of the software feel like a new program.',
      application:
        'Spend one minute doing a four part navigation pass. Add one instrument, write three notes in the note editor, place the pattern once in the playlist, then a second time. Mute and unmute the channel in the mixer. Edit one note and hear both placements change. Say out loud which view answered each question. If you cannot say it, the lesson has not landed yet and a second pass at the same four moves is the right next step.',
      summary:
        'Name the question and then pick the view: channels and the note editor for what is played, the playlist for when, the mixer for signal and level.',
    },
    readings: [
      {
        title: 'Wikipedia, FL Studio',
        url: 'https://en.wikipedia.org/wiki/FL_Studio',
        note: 'Read the sections that describe the interface the software is known for, including patterns being placed into a playlist. The lesson uses that structure to explain why the arrangement lives in the playlist and not in the mixer.',
      },
      {
        title: 'Wikipedia, Digital audio workstation',
        url: 'https://en.wikipedia.org/wiki/Digital_audio_workstation',
        note: 'Read the opening sections on the editing, sequencing and mixing functions a workstation provides. Each of those functions is a separate question in this lesson, and the page shows why software separates them into different views.',
      },
    ],
    visual: {
      title: 'Four moves, four views',
      description:
        'A navigation sequence that uses one pattern to visit each workspace once and names the question each one answers.',
      steps: [
        'Add one instrument in the channel rack',
        'Write three notes for it in the note editor',
        'Place the pattern once in the playlist, then a second time later',
        'Edit one note and hear both placements change',
        'Mute and unmute the channel in the mixer',
        'Say out loud which view answered which question',
      ],
    },
  },
  '18': {
    explanation:
      'A simple loop establishes the pulse before you add complexity, and the lesson is blunt about what to listen for: consistent timing and a level that does not clip matter more than filling every available step. A step grid makes filling tempting, because every empty step is visible and visible absence reads as unfinished work. Musically it is the opposite. Each event you add both carries its own information and obscures some of what was already there, so a dense pattern is harder to judge than a sparse one. The example keeps the kick on a few evenly spaced beats and loops it, and the reason is diagnostic: with few events you can hear whether each one is on time and whether the level stays under control. Clipping is what happens when the combined level exceeds what the output can carry, and it produces distortion rather than loudness, so the way to stay clear of it is to leave headroom rather than to push toward the top of the meter. Space is not a technicality here. It is the condition under which you can hear what each sound is doing.',
    example:
      'Place a kick sound on a few evenly spaced steps, for instance on the first and third beats of a four beat pattern. Loop the pattern and listen without adding anything. Two questions only: are the hits equally spaced, and does the level meter stay below the point where it would clip? Write down a single word for each answer. If the spacing wobbles, quantise or re-place the notes until they are even; if the meter is at the top, lower the channel rather than trusting your ears to hear distortion in a loop. Once the pulse feels clear, add one more sound and listen again for the same two questions. Repeat only as long as both answers stay good. When a layer is added, mute the kick for eight counts and listen to whether the remaining sound still holds time on its own, then unmute. That check tells you whether you added a layer or a disguise.',
    depth: {
      definitions:
        'A loop is a short pattern played repeatedly. A step is one position in a fixed grid of time divisions. A kick is the low drum sound used here to mark the pulse. Clipping is distortion that occurs when a signal exceeds the range the output can carry. Level is how much signal a channel or the output is carrying. Headroom is the margin left below the maximum. Space in this context means steps left empty on purpose.',
      mechanism:
        'Fewer events reveal more. Each hit is a clear test of timing, and a sparse pattern makes the comparison between hits easy because there is nothing in between to blur it. As layers pile up, each new sound also masks part of the sound beneath it, so a pattern that seemed fine can become unclear without any single element having changed. That is why the check is done with the kick muted and then unmuted. Clipping follows its own logic: summing signals adds level, and once the total exceeds the available range, the peaks are cut and the result is distortion, which sounds louder and worse rather than better. Lowering a channel addresses the cause, whereas raising something else to compete makes the total worse. Leaving space and headroom are therefore both forms of restraint with an audible result.',
      secondExample:
        'Loop the kick alone for sixteen counts and then add a second sound on the spaces between the kicks. The pulse can still be heard because the kick is unchanged; what changed is the detail around it. A second scene: raise the master level until the meter touches the top, listen, then lower it and listen again. The distorted version is not more energetic, it is simply damaged. A third: build a four step pattern with every step filled and compare it with one where two steps are empty. The filled version is busier and harder to check, which is the practical cost of filling every step.',
      mistake:
        'The first error is filling every step because empty steps look unfinished. A second is raising the level to make a quiet sound present, which pushes the total toward clipping. A third is adding layers to hide timing that was never even, which makes the problem harder to find later. A fourth is judging the loop only while looking at the grid, where everything appears aligned whether or not it sounds aligned. A fifth is keeping the loop playing at a high level for a long time, which is both uncomfortable and a poor way to hear distortion.',
      application:
        'For one minute, keep the listening level modest. Place a kick on two or three evenly spaced steps, loop four bars, and check spacing and level. If either is wrong, fix that single thing before adding anything. Then add one sound, listen with the kick muted and unmuted, and decide whether to keep it. Stop after that one addition and write one sentence about what the second sound does that the kick did not.',
      summary:
        'Build the pulse first with few events, keep the level below clipping, and leave space. Add one layer at a time and check that the pulse survives with the kick muted.',
    },
    readings: [
      {
        title: 'Wikipedia, Drum machine',
        url: 'https://en.wikipedia.org/wiki/Drum_machine',
        note: 'Read the sections on step based sequencing and on how patterns are looped. That is the grid the lesson works in, and the page makes clear why leaving steps empty is a normal part of programming rather than an unfinished pattern.',
      },
      {
        title: 'Wikipedia, Beat (music)',
        url: 'https://en.wikipedia.org/wiki/Beat_(music)',
        note: 'Read the opening sections defining the beat and its role as the reference for everything placed against it. The lesson uses the kick as the audible form of that reference and checks it before adding any other sound.',
      },
    ],
    visual: {
      title: 'Few hits, clear pulse, room to grow',
      description:
        'A restrained programming sequence that establishes a pulse with the smallest number of events and adds one layer only after the first check passes.',
      steps: [
        'Place a kick on two or three evenly spaced steps and loop four bars',
        'Check that the hits are equally spaced',
        'Check that the level meter stays below clipping',
        'Add one more sound and listen to the same two questions',
        'Mute the kick for eight counts and hear whether the pulse survives',
        'Unmute and decide whether the second sound earns its place',
      ],
    },
  },
  '19': {
    explanation:
      'MIDI velocity is a performance parameter that an instrument often maps to loudness or timbre, and its effect depends on the sound source rather than being fixed. That is the whole lesson, and it is worth holding onto because velocity is frequently mistaken for volume. Velocity is control data: it is a number attached to a note message describing how hard the note was played. What the receiving instrument does with that number is its own decision. A sampled instrument may switch to a brighter or harder struck recording at higher velocities, which changes tone as well as level. A simpler instrument may map velocity to loudness and nothing else. Because of that, velocity is not identical to audio volume in every case, and the practical consequence is that the two controls do different jobs. Velocity describes the note; a fader describes the channel. Adjusting velocity changes how the part was played, and adjusting a fader changes how loud that part is in the mix without altering the performance. Reaching for the wrong one produces a part that is either mechanically even or badly balanced, and knowing which is which saves a lot of re-recording.',
    example:
      'Play the same note twice in a row at a comfortable listening level: once softly, once more firmly. Listen for two things rather than one. The second note is louder, obviously, but on many instruments it is also different in character, brighter or more clearly articulated, because the sound source is responding to velocity with more than a level change. Now open the note data for those two notes and look at the velocity values. They will be different numbers, and those numbers are the whole reason the two notes differed. Change the softer note to the velocity of the firmer one and play back: it becomes firm without you touching the keyboard. Then change the channel level instead and notice that the relationship between the two notes is preserved while both get quieter. That is the distinction in practice: velocity edits the performance, level edits the mix.',
    depth: {
      definitions:
        'Velocity is the value in a MIDI note message describing how hard a note was played. Dynamics is the larger scale of loud and soft across a passage. Timbre is the character or colour of a sound, as distinct from its pitch and level. Control data is information that tells an instrument what to do rather than containing audio. Mapping is the rule a sound source uses to translate incoming values into its own behaviour. Audio level is how much signal a channel or output carries.',
      mechanism:
        'The message and its interpretation are separate, which is why the same velocity value can mean different things on different instruments. A sampler with several recordings of the same note at different striking forces can choose between them according to velocity, so a high value selects a harder struck sample and the result sounds both louder and brighter. An instrument with a single recorded sample has nothing to switch to and can only change amplitude. Because the interpretation is downstream, velocity is a description of the performance and not a measure of output. The channel fader acts even further downstream, scaling whatever the instrument produced, so it changes loudness without touching the performance data. Knowing the order, message then instrument then channel level, tells you which control to reach for when something is wrong.',
      secondExample:
        'Program two identical notes and give one a low velocity and the other a high one. Play them back and listen for a change of character as well as a change of level. Then set both velocities equal and lower the channel fader, and hear that the notes are now the same in character, merely quieter. A second scene: play a passage with every note at the same velocity and then vary a few of them. The varied version sounds played by a person; the flat version sounds placed by a grid. A third: raise velocity on a note that is lost in the mix and then, separately, raise the fader instead, and compare what each one did to everything else in the part.',
      mistake:
        'The first error is treating velocity as a volume control and using it to fix a mix that needs a fader, which alters the performance in ways the part did not intend. A second is setting every note to maximum velocity on the assumption that more is better, which removes the variation that makes a part sound played. A third is expecting a tone change on an instrument that only maps velocity to level, then concluding the control is broken. A fourth is adjusting both velocity and level at once, so you cannot tell which change produced the result.',
      application:
        'For one minute, play one note softly and then firmly and listen for character, not only level. Then look at the two velocity values in the note data. Edit one value to match the other and play back to confirm the change came from the data. Then lower the channel level and hear that the balance between the two notes is unchanged. Finish by writing one sentence that names which control changes the performance and which changes the mix.',
      summary:
        'Velocity describes how a note was played and its effect depends on the instrument, so it is not a volume control. Edit velocity for performance and a fader for balance.',
    },
    readings: [
      {
        title: 'Wikipedia, MIDI',
        url: 'https://en.wikipedia.org/wiki/MIDI',
        note: 'Read the sections on note messages and on the velocity value carried with each one. That is the data this lesson is about, and the page makes clear that the message describes a performance rather than containing any audio.',
      },
      {
        title: 'Wikipedia, Dynamics (music)',
        url: 'https://en.wikipedia.org/wiki/Dynamics_(music)',
        note: 'Read the opening sections on loud and soft in music and on how they are notated. The lesson connects that musical idea to the velocity value, while keeping the separate point that a channel level changes loudness without altering the performance.',
      },
    ],
    visual: {
      title: 'One note, two velocities, then a fader',
      description:
        'A listening and editing sequence that separates the performance value of a note from the level of the channel carrying it.',
      steps: [
        'Play the same note softly and then more firmly',
        'Listen for a change of character as well as a change of level',
        'Open the note data and compare the two velocity values',
        'Edit one value to match the other and play back',
        'Lower the channel level instead and hear the balance stay intact',
        'Say which control changed the performance and which changed the mix',
      ],
    },
  },
  '20': {
    explanation:
      'An arrangement gives material a beginning, development and ending, and exporting the audio to listen away from the editing view is how you find out whether it does. The lesson makes a claim that is easy to underrate: listening back tests whether timing, balance and structure serve the intended result, not merely whether a file exists. A technically exported file can still need musical revision. The reason to listen away from the screen is that the editing view supplies information your ears would otherwise have to gather. Once you have looked at a pattern fifty times, you stop hearing it and start recognising it, and recognition will happily pass over a section that never changes. A copy played somewhere else, at a modest level, removes the visual cues and the familiarity of the cursor position, and the arrangement has to stand on what is audible. The example in this lesson is deliberately tiny: duplicate a short pattern, remove one element in the opening section, bring it back, compare, and export a short test. Three sections from two patterns is a complete arrangement question in miniature.',
    example:
      'Duplicate your short pattern so you have two copies. In the first copy, remove one element, keeping the rest identical, so the opening is thinner than what follows. Place them one after the other and listen from the start. The point of the removal is contrast: when the element returns in the second copy, you can hear that something arrived, whereas if both copies were identical you would hear nothing but repetition. Export a short test file at a modest listening level and play it somewhere other than at your usual working position, for example from a phone speaker across the room. Listen for three things only: does the beginning tell you something is starting, does the middle change in a way you can name, and does the end feel like an end rather than a stop. Write one sentence for each. Those three sentences are the revision list.',
    depth: {
      definitions:
        'An arrangement is the organisation of material in time, including its sections and their order. A section is a span of the piece with a recognisable identity. Development in this context means change that a listener can hear. Exporting is rendering the project to an audio file. Balance is the relative level of the parts. A reference listen is a playback on a different system or at a different volume from the one you composed at. A safe listening level is one you can sustain without discomfort.',
      mechanism:
        'Familiarity degrades attention. Repeated exposure to the same pattern produces recognition rather than hearing, and recognition is satisfied by very little information, which is why a section that does not change can pass unnoticed for many listens. Changing the setting interrupts the recognition: a different speaker, a different distance and a different visual context all make the material slightly unfamiliar, and the ear goes back to listening. Contrast is what makes structure audible at all, since a section is only a section if it differs from its neighbour. That is why the exercise removes an element rather than adding one, because removal creates a boundary without adding new material to learn. The export step matters because it forces a copy of the result, which can then be judged as a listener would hear it rather than as an editor who knows what is coming.',
      secondExample:
        'Play the two copies back to back with nothing removed from the first. The join is nearly invisible, which is the point: an arrangement with no contrast has no sections, only duration. A second scene: listen to your export on a small speaker and then on headphones, and notice that the balance you heard in one place was partly a property of that place. A third: listen to only eight bars of someone else work and try to say where the sections are, which shows how quickly a listener expects a boundary rather than being told about one.',
      mistake:
        'The first error is treating an export as proof of completion. A second is judging the mix and the structure at the same time and in the same listen, so neither gets a clear answer. A third is listening only at the working position and volume, which reproduces the familiarity you were trying to escape. A fourth is changing many things at once after the first listen, which leaves you unable to say what fixed anything. A fifth is keeping the playback loud, which is uncomfortable and flattens the differences between sections rather than clarifying them.',
      application:
        'For one minute, set up the tiny arrangement: two copies, one element removed from the first. Listen from the start once for contrast alone and once for balance alone. Export a short test at a modest level and play it away from your working position. Write one sentence each for the beginning, the change and the end. Choose a single thing from those sentences to revise, and stop there, because one revision you can describe is worth more than five you cannot.',
      summary:
        'Structure is heard through contrast. Remove one element to create a boundary, export the result, and listen away from the editing view before deciding it is finished.',
    },
    readings: [
      {
        title: 'Wikipedia, Arrangement',
        url: 'https://en.wikipedia.org/wiki/Arrangement',
        note: 'Read the opening sections on what an arrangement is and how material is organised for a listener. The lesson applies that to a two part test arrangement where the only structural signal is one removed element returning.',
      },
      {
        title: 'Wikipedia, Audio mixing',
        url: 'https://en.wikipedia.org/wiki/Audio_mixing',
        note: 'Read the opening sections on balancing levels between parts. The lesson keeps balance and structure as two separate listening passes, so that a balance problem is not mistaken for a structural one during the same playback.',
      },
    ],
    visual: {
      title: 'Two copies, one removal, one export',
      description:
        'A short arrangement sequence that creates a hearable boundary, then checks it away from the editing screen.',
      steps: [
        'Duplicate the short pattern so there are two copies',
        'Remove one element from only the first copy',
        'Place them one after the other and listen from the start',
        'Name the change you heard when the removed element returned',
        'Export a short test and play it away from your working position',
        'Write one sentence each for the beginning, the change and the end',
      ],
    },
  },
};
