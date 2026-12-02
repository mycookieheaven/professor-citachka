import type {LessonExpansion} from '../lesson-expansion';

export const subject = 'neuroscience';

/**
 * Neuroscience lessons 01 to 20, the first level of the subject. Each expansion is built on
 * the claim the short lesson already made, so the lesson keeps its own argument and gains the
 * teaching around it. Readings are free textbook chapters and review articles on stable pages,
 * chosen so that the note can say what to read and how it relates to the lesson. The question,
 * answer, distractor and correction of each lesson are untouched: this file replaces only the
 * explanation, the example, the depth set, the reading list and the study sequence.
 */
export const expansions: Record<string, LessonExpansion> = {
  '01': {
    explanation:
      'Objective: separate the two cell families of the nervous system and explain why glia count as active participants rather than as packing material around neurons. Neurons carry information in two currencies: electrical changes across their own membrane and chemical signals released at synapses. Nearly every lesson after this one builds on those two events. Glia are the other families of cells in nervous tissue, and their work is to shape the conditions under which neuronal signalling succeeds. Astrocytes take up ions and transmitter from the extracellular space, contribute to the blood-brain barrier, and help match local blood flow to activity. Oligodendrocytes in the central nervous system and Schwann cells in the periphery wrap axon segments in myelin, which changes how current spreads along an axon. Microglia, which come from immune lineage rather than from neural precursors, survey the tissue and respond to injury and infection. None of these cells generates the long-range spike in the way a projection neuron does, and that difference in output is what older texts captured with the word support. Support misleads if it suggests inactivity. Glia regulate the chemical environment, the timing of conduction and the response to damage, and each of those actions changes what neurons are able to do.',
    example:
      "Take one axon leaving a cortical neuron and follow what different cells do to it. The neuron itself maintains its membrane gradients, generates action potentials near its initial segment and releases transmitter at its terminals. Those events are the neuron's own work and nothing else performs them for it. Along the length of the axon, an oligodendrocyte extends processes that wrap successive segments, leaving small gaps between them. Current from one gap spreads efficiently to the next, and the spike regenerates there, so the same axon conducts faster than a bare one of similar diameter. The oligodendrocyte did not carry the message; it changed the route over which the message travels. Meanwhile an astrocyte nearby contacts synapses made by other branches of the same cell, removes some of the transmitter that was released, and adjusts local blood flow. The message is unchanged in content, and the conditions of its transmission are not. Read the result the wrong way and you conclude that glia are inert space. Read it correctly and you see three separate contributions to one signalling event, each measurable on its own timescale.",
    depth: {
      definitions:
        'A neuron is a cell specialised for receiving, integrating and transmitting electrical and chemical signals. Glia are the non-neuronal cells of nervous tissue, divided into astrocytes, oligodendrocytes and microglia in the central nervous system and Schwann cells and satellite cells in the periphery. Myelin is a multilayered membrane wrap around an axon segment. A node of Ranvier is the short unmyelinated gap between wraps.',
      mechanism:
        'Glial contributions act on the environment of signalling rather than on the content of the signal. Astrocytic transporters clear glutamate and potassium from the extracellular space, which limits how long a transmitter stays available and how far depolarisation spreads. Myelin raises the resistance and lowers the capacitance of the wrapped axon membrane, so charge injected at one node decays less before reaching the next, and conduction velocity rises. Microglial processes move toward sites of damage and release signalling molecules that affect nearby synapses and blood vessels. Each mechanism is local and modulated, which is why glial state can alter circuit behaviour without generating spikes of its own.',
      secondExample:
        'Consider a demyelinating injury in one central tract compared with a peripheral nerve injury. In the central case an oligodendrocyte is damaged, myelin is lost over a stretch of axon, and conduction slows or fails even though the axon itself is intact. In the peripheral case a Schwann cell and its myelin are damaged, and the same functional problem appears with different cells involved and different repair prospects, because peripheral myelin supports regeneration more readily than central myelin does. The comparison shows that the myelin contribution is a property of the cell that supplies it, not of the axon alone. Both cases also show why a question phrased as neuron or glia is badly formed: the observable behaviour depends on the pair.',
      mistake:
        'The common error is to treat glia as structure that fills the gaps between active cells, and therefore to ignore them when reasoning about conduction speed, transmitter clearance or injury. A second error is the opposite overcorrection, which credits glia with generating the action potential or with making decisions. Their measured roles are regulatory and metabolic. Keep the causal language separate: glia modulate timing, environment and repair; neurons carry the spike.',
      application:
        'When you read a claim about conduction speed, transmitter lifetime or brain inflammation, ask which cell class the mechanism names. Write the pathway as three lines, one per participant: what the neuron does, what the myelinating glia does, what the immune-lineage glia does. If a claim mentions only neurons and the phenomenon involves speed or clearance, the account is incomplete. This habit will keep returning through the lessons on myelin, plasticity and imaging.',
      summary:
        'Neurons generate and transmit signals; glia regulate the environment, myelination and immune response, and those regulations change how signals travel.',
    },
    readings: [
      {
        title: 'NCBI Bookshelf, Neuroscience 2nd edition: Neuroglial Cells',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK10869/',
        note:
          'Read the chapter for the cell-by-cell account of astrocytes, oligodendrocytes, microglia and Schwann cells, including the observation that glial cells outnumber neurons in some regions. This lesson keeps that descriptive material and adds the causal framing about timing, clearance and conduction.',
      },
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 12.2 Nervous Tissue',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue',
        note:
          'The section classifies neurons and the four central glial types with their named functions, which is the vocabulary the quiz answer uses. Read it for definitions; the lesson supplies the argument about why active partnership is a better description than filler.',
      },
    ],
    visual: {
      title: 'Sort the participants in one signalling event',
      description:
        'A reading order for separating neuronal work from glial work, using one axon and its surroundings as the case. Each step names the cell and the change it produces.',
      steps: [
        'Name the cell that generates the action potential and where on it the spike starts',
        'Identify the cell that wraps the axon and what the wrapping changes about current spread',
        'Identify the cell that removes transmitter or potassium near the synapse',
        'Identify the immune-lineage cell and the event that recruits it',
        'For each of the last three, state the change in timing or environment that follows',
        'Check whether the claim you are testing names all four contributions',
      ],
    },
  },
  '02': {
    explanation:
      "Objective: explain how a membrane plus maintained ion gradients produce electrical conditions, and how the electrochemical gradient decides which way an ion moves when a channel opens. A cell membrane is a lipid barrier with proteins embedded in it, and the barrier lets some substances cross far more readily than others. That selectivity is what allows a difference in ion concentration to persist between inside and outside, and it is what allows a difference in charge to persist as well. Two forces act on any charged particle near the membrane. The chemical force comes from the concentration difference and pushes an ion toward the side where it is less concentrated. The electrical force comes from the voltage across the membrane and pushes a positive ion toward the negative side. The two are combined into one quantity, the electrochemical gradient, and it is the net of them that predicts movement through an open channel. A channel is not a pump and does not force an ion anywhere. It provides a selective pore, and whether current flows through that pore depends on the gradient and on the channel's own selectivity for one ion over others. Energy is needed to keep the gradients in place, which is one reason a resting neuron is never free of metabolic work.",
    example:
      'Suppose the outside of a small neuron is rich in sodium and the inside is rich in potassium, as it is in most neurons. Open a channel that passes only potassium and nothing else. Potassium is more concentrated inside, so the chemical force drives it outward, and as positive charge leaves, the inside becomes more negative relative to the outside. That growing negativity now pulls potassium back inward, opposing its own outward movement. When the two forces balance, net potassium flow stops even though potassium channels remain open and individual ions continue to cross in both directions. Now open a channel selective for sodium instead. Sodium is more concentrated outside and the inside is negative, so both forces push it inward and inward current follows immediately. The same membrane, the same voltage, and opposite directions of flow, because the identity of the permeable ion changed. Nothing in this account refers to what the cell wants. The prediction comes from two measurable quantities: the concentration difference and the voltage.',
    depth: {
      definitions:
        "A concentration gradient is a difference in the amount of a substance per unit volume between two regions. The membrane potential is the voltage difference across the membrane, measured inside relative to outside. An equilibrium potential is the voltage at which the electrical and chemical forces on one ion exactly cancel. Selectivity is a channel's preference for particular ions, and permeability is the ease with which a membrane region passes a given ion.",
      mechanism:
        "Ion pumps, notably the sodium-potassium pump, use metabolic energy to move ions against their electrochemical gradients and thereby maintain the differences that channels then exploit. Because pumps move net charge, they also contribute a small direct current. Channels open and close in response to voltage, ligands or mechanical force, and each opening changes the membrane's permeability to one ion species. The resulting voltage sits between the equilibrium potentials of the permeable ions, weighted by how permeable each one is. This composition rule explains why changing a single conductance can shift the membrane potential toward or away from threshold without any change in the pumps.",
      secondExample:
        'Compare a neuron at rest with the same neuron during a strong synaptic input. At rest, potassium permeability dominates and the voltage sits near the potassium equilibrium potential. A synaptic input opens channels permeable to both sodium and potassium, so the weighting shifts, and the voltage moves toward a value between the two equilibrium potentials. If you had reasoned only about concentrations, you would predict no change at all while the membrane is a closed barrier, and you would miss the fact that the size of the shift depends on how many channels opened. If you had reasoned only about voltage, you would miss why the same input raises the voltage in one cell and lowers it in another whose channels differ. The electrochemical gradient supplies both parts of the answer at once.',
      mistake:
        'The frequent mistake is to describe an open channel as if it pushed an ion in a fixed direction, or to say that an ion moves toward the side where it is wanted. A second mistake is to treat the equilibrium potential as the membrane potential of the whole cell, when it is only the balance point for one ion species. A third is to forget that pumps, and not the channels, are the reason the gradients exist at all, so the system costs energy even when nothing appears to be happening.',
      application:
        "For any proposed movement, write down three items: the concentration of the ion on each side, the sign of the membrane voltage, and the channel's selectivity. Predict direction from those three and nothing else. Then ask which pump maintains the difference and what would happen if it stopped. This exercise also warns you about wording in textbook questions, because a question that omits the voltage cannot have a determinate answer about direction.",
      summary:
        'A selective membrane, maintained gradients and a voltage together set the electrochemical gradient, and that net force plus channel selectivity decides ion movement.',
    },
    readings: [
      {
        title: 'Khan Academy, Membrane potential (resting membrane potential)',
        url: 'https://www.khanacademy.org/science/biology/human-biology/neuron-nervous-system/a/the-membrane-potential',
        note:
          'The article walks through concentration gradients, the sodium-potassium pump and equilibrium potentials with worked values, which is the arithmetic this lesson describes in words. Use it to check your own prediction about potassium and sodium movement before returning to the quiz item.',
      },
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 12.4 The Action Potential',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential',
        note:
          "Read the subsection on the resting membrane potential and ion channels for the standard treatment of pumps, leak channels and the graded potentials that follow from them. The lesson adds the discipline of predicting direction from two forces rather than from the channel's name.",
      },
    ],
    visual: {
      title: 'Predict ion movement in four steps',
      description:
        'A decision order that turns a vague question about channels into a determinate prediction about direction of current.',
      steps: [
        'State the concentration of the ion on each side of the membrane',
        'State the sign of the membrane voltage inside relative to outside',
        'Name the ion the open channel actually passes and ignore the others',
        'Combine the chemical and electrical forces into one net direction',
        'Check the prediction against the equilibrium potential for that ion',
        'Name the pump that keeps the gradient in place and what stopping it would do',
      ],
    },
  },
  '03': {
    explanation:
      'Objective: explain why a stable resting membrane potential is a dynamic steady state produced by gradients, leak conductances and pumps, rather than a period in which nothing happens. A resting neuron holds its inside negative relative to the outside, typically by tens of millivolts, and that voltage is measurable and reasonably constant. Constancy invites a wrong reading, as if the membrane were a closed door holding charge still. The voltage is instead the balance point of continuous traffic. Potassium leak channels stay open and potassium ions drift outward along their concentration gradient, carrying positive charge with them. Sodium leak channels stay open too, and sodium ions drift inward. Small inward and outward fluxes nearly cancel, and the tiny difference that remains is part of what sets the voltage. Because those leaks never fully stop, the gradients they drain are continually restored by pumps, chiefly the sodium-potassium pump, which uses metabolic energy to move sodium out and potassium in. The result is a steady state: a value that stays roughly constant because opposing processes are matched, not because the processes have ceased. This distinction matters practically. Anything that changes a leak conductance, or that interrupts the energy supply that runs the pumps, changes the voltage even though the membrane was never inactive to begin with.',
    example:
      'Imagine a neuron whose membrane potential is recorded continuously while nothing external happens. The trace is close to flat, and a casual reading says the cell is at rest in the literal sense. Add two measurements to the same neuron. First, a tracer experiment shows potassium leaving and sodium entering across the membrane throughout the quiet period, so ions are moving the whole time. Second, block the sodium-potassium pump with a metabolic poison. The voltage does not jump immediately, because the leak conductances still dominate the instant-to-instant value, but over the following minutes the gradients run down, potassium leaves the cell, and the voltage drifts toward zero. A flat line at the start therefore concealed a system that needed continuous expenditure to stay flat. The demonstration also shows the time scales involved: charge equilibrates across the membrane quickly, whereas the concentration differences that sustain the voltage decay slowly when pumping stops. Two processes on different clocks, one visible as a flat trace.',
    depth: {
      definitions:
        'Resting membrane potential is the voltage across the membrane of a cell that is not generating a spike, measured inside relative to outside. A leak conductance is the standing permeability of a membrane to an ion through channels open at rest. A steady state is a condition that remains constant because opposing flows balance, not because nothing is moving. A pump is a protein that moves ions against a gradient using metabolic energy.',
      mechanism:
        'Potassium leak conductance dominates the resting membrane, so the voltage sits near the potassium equilibrium potential rather than midway between the two ions. Sodium leak conductance pulls the voltage slightly positive of that point, which is why the steady value is not exactly the potassium balance point. The sodium-potassium pump restores the ions that leaks move, and because it exports three sodium ions for every two potassium ions imported, it also contributes a small outward current. Changing any one of these terms, a leak conductance, a pump rate or the external potassium concentration, moves the steady value in a predictable direction.',
      secondExample:
        "Compare a neuron in normal bathing fluid with the same cell in fluid containing extra potassium. Raising external potassium reduces the concentration difference that drives potassium outward, so the potassium equilibrium potential becomes less negative, and the resting voltage follows it toward less negative values. Nothing about the cell's own machinery changed, and no synaptic input arrived. Compare that with a cell whose sodium leak conductance is raised by a drug: the voltage also moves, but toward a different value, and the direction of the change is set by which ion became more permeable. Two manipulations, two different mechanisms, one observable quantity. A claim that the resting voltage changed therefore does not by itself tell you why, which is exactly why the mechanism has to be named.",
      mistake:
        'The mistake is to equate a steady voltage with inactivity, and to conclude that ions stop crossing the membrane at rest, that the membrane is effectively impermeable, or that the cell uses no energy while quiet. A related error is to describe the resting potential as if it were produced by the pumps alone, when the pumps maintain gradients that leak channels then convert into voltage. Confusing the potassium equilibrium potential with the membrane potential of the whole cell is a third error that makes later predictions about potassium shifts unreliable.',
      application:
        'Record the resting voltage, then change one variable at a time: external potassium, a leak conductance, or pump activity. Predict the direction of change from the mechanism, not from the size of the intervention. When a clinical or experimental report mentions a change in resting potential, ask which of these variables moved, and whether the reported measure was taken before or after the slower decay of the underlying gradients. This separation will matter when you read about injury, ischaemia and excitability.',
      summary:
        'A steady resting voltage is a balance of leaks and pumps: ions keep moving, gradients are continually restored, and the value is dynamic rather than inert.',
    },
    readings: [
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 12.4 The Action Potential',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential',
        note:
          'The subsection on the resting membrane potential gives the standard account of leak channels and pumps that hold the voltage steady. This lesson adds the warning about reading a flat recording as inactivity, and the experiment of stopping the pump to make the hidden traffic visible.',
      },
      {
        title: 'Khan Academy, Membrane potential (resting membrane potential)',
        url: 'https://www.khanacademy.org/science/biology/human-biology/neuron-nervous-system/a/the-membrane-potential',
        note:
          'Work through the equilibrium potential calculations here so the potassium balance point becomes a number rather than a phrase. The article also makes clear why the resting value is not exactly the potassium equilibrium potential, which is the point the second example tests.',
      },
    ],
    visual: {
      title: 'Distinguish a steady state from inactivity',
      description:
        'A short reading order for testing any claim that a quiet neuron is doing nothing, using the three contributors to the resting voltage.',
      steps: [
        'Name the ions whose leak channels are open at rest',
        'State which direction each leak drives its ion and the charge it carries',
        'Identify the pump that restores the gradients and the energy it requires',
        'Ask what happens to the voltage if the pump stops, and over what time scale',
        'Separate the fast charge equilibration from the slow decay of concentration differences',
        'Conclude whether the observed constancy reflects balance or absence of movement',
      ],
    },
  },
  '04': {
    explanation:
      "Objective: describe an action potential as a regenerative voltage change triggered at threshold, and explain why stronger input is usually expressed in spike timing or rate rather than in taller spikes. A neuron's membrane voltage is not fixed. Synaptic input and other disturbances produce graded changes that spread and decay, and most of them never provoke a spike. When the voltage near the site where spikes begin reaches a threshold, voltage-sensitive sodium channels open, and the resulting sodium entry depolarises the membrane further, which opens more of the same channels. That loop is the regenerative part: the change renews its own cause instead of decaying. It also gives the event a characteristic size and time course, because the number of available channels and their kinetics constrain how far the voltage can go and how quickly it must return. Sodium channels then inactivate and potassium channels open, and the membrane repolarises, often with a brief undershoot. Because so much of the size is set by channel properties, the amplitude of a single spike is roughly fixed within a cell. Information about input strength is therefore carried elsewhere, in when the spikes occur and how often they occur during a period of drive, which is what the quiz item means by a higher firing rate.",
    example:
      'Take a neuron and inject current through a recording electrode while counting spikes. With a very small current, the voltage rises a little and then settles at a new, slightly depolarised value, and no spike appears, because threshold was not reached. With a stronger current, the voltage reaches threshold and one spike occurs, then the membrane returns to a value near where it started. Increase the current further and something specific happens: each individual spike looks much the same as before, but spikes come more often, so a fixed counting window contains more of them. Push the current much higher and the rate may stop rising, because channel inactivation and the refractory period impose a ceiling on how quickly the same membrane can regenerate. Now notice what did not happen. The spikes did not become proportionately larger. A reader who assumed that more input means a larger spike would have predicted the wrong observation at every step, while a reader who predicts rate would have tracked the data.',
    depth: {
      definitions:
        'Threshold is the membrane voltage at which regenerative opening of voltage-sensitive channels becomes self-sustaining. A refractory period is the interval after a spike during which a second spike is difficult or impossible to trigger. Rate coding describes information carried by the number of spikes per unit time, and temporal coding describes information carried by the precise timing of spikes. A graded potential is a change in voltage that spreads and decays rather than regenerating.',
      mechanism:
        "Depolarisation opens voltage-sensitive sodium channels whose activation is fast, and their opening admits more sodium, which depolarises further. Inactivation of those same channels, with slightly slower kinetics, terminates the inward current regardless of how strong the stimulus was, and the opening of potassium channels restores the negative interior. The refractory period follows from inactivation: channels that have not yet recovered cannot be reopened. Because both activation and inactivation are properties of the channel population, the amplitude ceiling and the maximum rate are set by the cell's channel complement, not by the size of the stimulus that triggered the spike.",
      secondExample:
        "Consider a sensory neuron responding to a maintained stimulus of increasing intensity. At low intensity the cell fires occasionally and irregularly, so the interval between spikes is long. At higher intensity the intervals shorten and the count rises, and downstream cells that pool many such inputs can discriminate levels from the population's combined rate. Now consider what happens at the very top of the range: the intervals cannot shorten indefinitely, so discrimination becomes poor, which is one reason sensory systems recruit additional neurons with different sensitivities rather than relying on one cell's full range. The example connects the single-cell rule to a circuit consequence, which is where rate coding earns its keep.",
      mistake:
        'The error to avoid is the intuition that a stronger stimulus produces a proportionally larger spike, an idea encouraged by graphs in which input amplitude and response amplitude appear to vary together. Spikes are constrained by channel dynamics, so amplitude is roughly fixed and timing or rate varies. A second error is to treat threshold as an all-or-none property of the whole cell; threshold is reached locally at the site where the spike begins, and a large distant input may fail to reach it because of how graded potentials decay.',
      application:
        'When you meet a claim that a manipulation increased neural activity, ask which measure was used: spike count, rate, timing precision or a slower metabolic signal. Only the first two are directly rate measures, and timing claims require more than a count. Then ask about the ceiling, because a cell already firing near its maximum cannot signal a further increase in rate and may instead change timing. Distinguishing these measures will be necessary again when reading imaging studies in lesson seventeen.',
      summary:
        'An action potential regenerates once threshold is reached and has a roughly fixed amplitude, so stronger sustained input is usually carried by spike timing and firing rate.',
    },
    readings: [
      {
        title: 'Khan Academy, Neuron action potentials: the creation of a brain signal',
        url: 'https://www.khanacademy.org/test-prep/mcat/organ-systems/neuron-membrane-potentials/a/neuron-action-potentials-the-creation-of-a-brain-signal',
        note:
          'The article sequences depolarisation, the sodium channels, repolarisation and the refractory period with a diagram of the spike waveform. Read it for the channel kinetics, then return here for the argument about why amplitude stays fixed while rate varies.',
      },
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 12.4 The Action Potential',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential',
        note:
          'This section covers threshold, the all-or-none description of the spike and the refractory period in standard textbook form, which is the terminology the quiz answer uses. The lesson adds the coding consequence, that rate rather than height carries intensity.',
      },
    ],
    visual: {
      title: 'Follow one stimulus from current to spike count',
      description:
        'A step order for reasoning about spike output, which keeps amplitude and rate separate at every stage.',
      steps: [
        'Apply a small current or input and record whether threshold is reached',
        'If threshold is reached, note the amplitude of the single spike',
        'Increase the input and compare the spike amplitude with the previous one',
        'Count spikes in a fixed window at each input level',
        'Identify the ceiling imposed by inactivation and the refractory period',
        'State which measure, amplitude or rate, actually changed',
      ],
    },
  },
  '05': {
    explanation:
      "Objective: describe chemical synaptic transmission in order, and explain why the effect of a transmitter depends on the receptor and the cell rather than on the transmitter's name. At many synapses the presynaptic terminal is separated from the postsynaptic membrane by a narrow cleft. When an action potential arrives at the terminal, voltage-sensitive calcium channels open, calcium enters, and calcium triggers the fusion of transmitter-containing vesicles with the presynaptic membrane. Transmitter is released into the cleft and binds to receptors on the postsynaptic side. Those receptors are the decisive element. Some are ion channels that open directly when transmitter binds, producing a fast change in membrane conductance, and whether that change depolarises or hyperpolarises the postsynaptic cell depends on which ions the channel passes. Others are G-protein coupled and act through intracellular cascades, so their effects are slower, longer lasting and more modulatory. The same transmitter molecule can bind different receptor types on different cells. That is why calling a transmitter excitatory or inhibitory as a general rule is imprecise: the classification describes a receptor in a context, not the chemical itself. Transmitter is also removed from the cleft by transporters and by enzymes, and the rate of removal shapes how long a signal lasts.",
    example:
      "Consider acetylcholine at two well-studied targets. At the neuromuscular junction, acetylcholine binds to a receptor that opens a channel permeable to sodium and potassium, and in a muscle fibre the net effect is depolarisation that leads toward contraction. At a cardiac pacemaker cell, acetylcholine acts on a different receptor type that couples to an intracellular cascade, and the resulting change in conductance slows the rate at which the cell depolarises spontaneously. One molecule, two effects that go in different directions for the excitability of the target. A sentence that says acetylcholine is excitatory would fit the first case and misdescribe the second, and no amount of care with the transmitter's name would repair it. The names of the receptors, and the ion conductances they control, are what actually license a prediction. This is why the quiz item asks about receptor and cellular context rather than asking you to memorise a list of chemicals.",
    depth: {
      definitions:
        "A synapse is a junction where one cell's activity influences another, usually through a chemical transmitter. A vesicle is a membrane-bound compartment holding transmitter. A receptor is a protein that binds a transmitter and, when bound, changes the cell, either by opening a channel directly or by starting an intracellular cascade. Clearance is removal of transmitter from the cleft by transporters or enzymes.",
      mechanism:
        'Calcium entry into the terminal is the trigger for vesicle fusion, so the amount of transmitter released depends steeply on calcium influx, which in turn depends on the pattern of arriving spikes. On the postsynaptic side, an ionotropic receptor opens a pore and drives the membrane potential toward the equilibrium potential of the ions it passes, while a metabotropic receptor alters channel activity or cell state through second messengers. Both routes end in a change in conductance, but on different time scales. Reuptake transporters and degrading enzymes then reduce transmitter concentration, so the duration of a synaptic effect reflects clearance as much as release.',
      secondExample:
        "Compare a fast inhibitory synapse with a slow modulatory one onto the same cell. At the fast synapse, transmitter binds an ionotropic receptor that opens chloride channels, chloride enters, and the membrane is held below threshold for a few tens of milliseconds. At the slow synapse, a different transmitter binds a metabotropic receptor that closes a potassium channel, and over seconds the cell's excitability rises without the membrane being driven anywhere in particular. Both are synaptic transmission, both change what the cell will do next, and neither is predicted by the transmitter's reputation. The comparison also shows why pharmacology distinguishes drugs by receptor subtype: blocking one subtype leaves the other effect intact.",
      mistake:
        'The most common error is to sort transmitters into good and bad, excitatory and inhibitory, as if the label belonged to the chemical. A second error is to describe release as if it were continuous whenever a terminal is active, ignoring that release is triggered by calcium and packaged in vesicles. A third is to forget clearance, which leads to predictions that a synapse stays active indefinitely once release occurs, when transporters and enzymes normally limit the effect.',
      application:
        'When you read that a drug or a manipulation affects a named transmitter, look for the receptor subtype and the cell type before accepting the claimed direction of effect. Write three lines: transmitter released, receptor type engaged, conductance changed. Only the third line tells you what happened to the postsynaptic membrane. This discipline prepares the lesson on excitation and inhibition, where the direction of the voltage change is the whole argument.',
      summary:
        'A presynaptic spike releases transmitter by calcium-dependent vesicle fusion, and the receptor type plus the cell context decide whether the effect is excitation, inhibition or modulation.',
    },
    readings: [
      {
        title: 'NCBI Bookshelf, Neuroscience 2nd edition: Synaptic Transmission',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK11001/',
        note:
          'The chapter covers transmitter chemistry, release, receptor families and the distinction between ionotropic and metabotropic actions. Read it for the mechanisms this lesson compresses, and note how explicitly the chapter separates transmitter identity from receptor identity.',
      },
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 12.5 Communication Between Neurons',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-5-communication-between-neurons',
        note:
          "This section gives the release sequence and receptor types with diagrams, which is enough to answer the quiz item about what determines a transmitter's effect. The lesson adds the worked comparison between skeletal muscle and cardiac targets of one transmitter.",
      },
    ],
    visual: {
      title: 'Trace one synapse from spike to postsynaptic change',
      description:
        'An ordered checklist that keeps release, receptor and clearance as separate links, so a claim about a transmitter cannot smuggle in an unstated receptor.',
      steps: [
        'Name the presynaptic cell and the spike pattern arriving at its terminal',
        'State that calcium entry triggers vesicle fusion and transmitter release',
        'Name the receptor type on the postsynaptic cell',
        'State which ion conductance the receptor changes',
        'Predict the direction and duration of the postsynaptic voltage change',
        'Name the transporter or enzyme that ends the signal',
      ],
    },
  },
  '06': {
    explanation:
      'Objective: explain excitation and inhibition as changes in the probability of firing in a given context, and describe how a neuron integrates many inputs across space and time. Excitatory input depolarises the postsynaptic membrane and makes a spike more likely. Inhibitory input usually hyperpolarises it, or opens a conductance that holds the membrane near a value where excitatory currents are less effective, and makes a spike less likely. Both descriptions are probabilities, not commands. A single excitatory synapse on a large neuron produces a small voltage change that decays within milliseconds, and on its own that change usually does nothing. What decides the outcome is the set of inputs active at the same moment and those that arrived shortly before. Inputs at different places on the dendritic tree sum their effects, which is spatial integration, and inputs that arrive close together in time sum as well, which is temporal integration. The spike-initiation site sees the result of that sum. If the sum reaches threshold, spikes occur at a rate set by how far above threshold the drive sits. This is why the same excitatory synapse can be decisive in one context and irrelevant in another, and why an inhibitory synapse placed near the initiation site can veto a large amount of excitation arriving further out.',
    example:
      'Work through a hypothetical cell with three excitatory inputs and one inhibitory input. One excitatory input alone moves the membrane a little and no spike follows, because the change decays before anything else happens. Two excitatory inputs arriving together move the membrane roughly twice as far, and still nothing follows if the total stays below threshold. Add a third arriving in the same few milliseconds, and now the summed depolarisation reaches threshold and a spike occurs. Repeat the same three excitatory inputs but bring the inhibitory synapse into play just before them. The inhibitory conductance now competes with the excitatory currents, the summed depolarisation falls short, and no spike occurs, even though all three excitatory synapses fired exactly as they did before. Nothing about the excitatory synapses changed. Timing and the presence of one additional conductance decided the outcome. This is the ordinary case in the nervous system rather than an exception, and it is why the quiz item says excitation changes probability.',
    depth: {
      definitions:
        'An excitatory postsynaptic potential is a depolarising voltage change produced by a synaptic input. An inhibitory postsynaptic potential is a hyperpolarising change, or one that reduces the effectiveness of excitation. Spatial summation combines inputs at different locations, temporal summation combines inputs arriving close together in time. Threshold is the membrane voltage at which a spike becomes self-sustaining, and shunting inhibition is inhibition that reduces the effect of excitatory current by opening a conductance rather than only by hyperpolarising.',
      mechanism:
        'Each synaptic input opens ion channels briefly, and the resulting current charges the membrane with a time constant set by membrane resistance and capacitance. Nearby inputs inject current into overlapping membrane regions, so their voltage contributions add. Inputs far apart on the dendritic tree interact less directly, and their effects must travel toward the initiation site, decaying as they go. Inhibitory synapses can subtract from the sum directly or can open a conductance that lets excitatory current leak away, which is why inhibition near the site where the spike begins is disproportionately powerful. The integration is therefore both arithmetic and geometrical.',
      secondExample:
        'Compare two identical excitatory inputs delivered to the same synapse. In the first case they arrive twenty milliseconds apart, the first has largely decayed before the second begins, and the summed depolarisation is small. In the second case they arrive two milliseconds apart, the voltages overlap, and the summed depolarisation is substantially larger. Same synapse, same transmitters, same number of presynaptic spikes, different postsynaptic result. Now change geometry instead of timing: place the synapse on a thin distal dendrite and then on the cell body near the initiation site. The distal input is attenuated on its way to the trigger zone, the proximal input is not. Timing and location are the two variables that turn a fixed synapse into a variable contributor.',
      mistake:
        'The error is to read the words excitatory and inhibitory as guarantees about the next spike, so that one excitatory input is expected to cause firing and one inhibitory input is expected to prevent it. Excitation raises probability, and a cell with strong concurrent inhibition may not fire at all. The converse error is to conclude that inhibition is simply the opposite sign, when much inhibition works by reducing the effectiveness of excitation without moving the membrane very far from rest, which is why a purely voltage-based account can miss it.',
      application:
        'Take any claim that a manipulation excited or inhibited a cell population and ask what the outcome measure was: spike rate during a window, a voltage trace, or the probability of a response on individual trials. A change in probability on single trials is the right unit for synaptic integration. Then ask where the relevant synapses sit relative to the initiation site, because the same conductance change has different consequences at different distances. That habit will make the imaging lessons easier, since those measures are even more indirect.',
      summary:
        'Excitatory and inhibitory inputs change the probability of firing, and the outcome is decided by how many inputs are active, where they sit and how closely they coincide in time.',
    },
    readings: [
      {
        title: 'NCBI Bookshelf, Neuroscience 2nd edition: Excitatory and Inhibitory Postsynaptic Potentials',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK11117/',
        note:
          "The chapter defines postsynaptic potentials, shows their time courses and distinguishes excitation and inhibition in terms of conductance changes. Read it alongside this lesson for the mechanism, then use the lesson's three-input case to test whether you can predict the outcome.",
      },
      {
        title: 'NCBI Bookshelf, Neuroscience 2nd edition: Summation of Synaptic Potentials',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK11104/',
        note:
          'This short section covers spatial and temporal summation with voltage traces showing how overlapping inputs add. It is the direct source for the timing comparison in the lesson, and it makes clear why a single input is usually insufficient.',
      },
    ],
    visual: {
      title: 'Decide whether a set of inputs will fire the cell',
      description:
        'A procedure for turning a list of synapses into a prediction, keeping location, timing and sign separate.',
      steps: [
        'List every input that is active in the window you care about',
        'Mark each one excitatory or inhibitory and name the conductance it opens',
        'Group the inputs by where they contact the cell, proximal versus distal',
        'Group them again by arrival time within one membrane time constant',
        'Sum overlapping contributions and attenuate the distal ones',
        'Compare the result with threshold and state the predicted probability of a spike',
      ],
    },
  },
  '07': {
    explanation:
      "Objective: explain how myelin changes the electrical properties of an axon so signals conduct efficiently between nodes, and why myelin is neither a new kind of information nor a replacement for the axon. An unmyelinated axon conducts because current from an active region spreads forward and depolarises the next stretch of membrane to threshold. That spread is inefficient, because some current leaks out through the membrane and some is used charging the membrane's capacitance. Both losses grow with distance, so conduction is slow in thin fibres and speeds up only by making the axon wider. Myelin changes the terms of that problem. Glial processes wrap the axon in many layers of membrane, which raises the resistance across the wrapped membrane and lowers its capacitance. Less current leaks away and less is spent charging, so charge injected at one point travels further before decaying. The wrapping is interrupted at intervals by nodes, where voltage-sensitive sodium channels are concentrated. A spike generated at one node sends current through the wrapped segment, that current depolarises the next node, and a new spike regenerates there. Conduction therefore advances node to node rather than continuously. Damage to myelin, or loss of the channel clustering at nodes, impairs this arrangement and slows or blocks conduction while leaving the axon itself intact.",
    example:
      'Take two axons of identical diameter carrying the same kind of spike and compare them. In the unmyelinated axon, the spike must be regenerated continuously along the membrane, so each small stretch of membrane has to depolarise its neighbour, and the process creeps forward at a modest speed. In the myelinated axon, the internodal membrane is wrapped, so almost no current leaks out and almost none is needed to charge it, and the current from a node reaches the next node with enough amplitude to trigger a fresh spike there. The spike appears to jump from node to node, although the underlying current flow is continuous through the wrapped segment. Now damage a stretch of myelin in the second axon and leave the axon cylinder intact. Current leaks out across the bare membrane, less arrives at the next node, and conduction slows or fails at that point, which is the observation the quiz item refers to. Nothing about the message content changed in either case, and no new signal was invented at a node.',
    depth: {
      definitions:
        'An axon is the long process of a neuron that conducts spikes away from the cell body. Myelin is a multilayered glial wrap around an axon segment. A node of Ranvier is the short gap between myelin segments where voltage-sensitive channels cluster. Saltatory conduction is the node-to-node advance of the spike, and conduction velocity is the speed at which a spike travels along an axon.',
      mechanism:
        'Wrapping adds membrane in series with the axon membrane, which raises resistance across the wrap and reduces capacitance, since capacitance falls as the effective membrane thickness rises. With higher resistance, less injected charge escapes; with lower capacitance, less charge is needed to change the voltage. The length constant, the distance over which a voltage change decays, therefore becomes longer. Nodes concentrate sodium channels so that a small depolarisation arriving there is enough to regenerate a full spike. The spacing of nodes is matched to the length constant, so enough current reaches the next node without wasting the advantage by leaving too much bare membrane between wraps.',
      secondExample:
        'Consider a demyelinating condition affecting a sensory pathway. Conduction along affected fibres slows, and spikes that would normally arrive in a tight temporal pattern arrive smeared out, so the timing relation between two fibres carrying related information degrades. A reader might expect that the message itself would be corrupted, as if a different word were transmitted. What actually happens is a change in when and how reliably the message arrives, which can be enough to disrupt a circuit that depends on precise coincidence. Compare that with cutting the axon, which removes the message entirely. Two different failures, two different diagnoses, and the distinction follows from the mechanism rather than from the symptom alone.',
      mistake:
        'The mistake is to describe myelin as if it generated the signal, as if a node produced a separate thought or message, or as if myelin replaced the axon. Nodes regenerate the same spike the axon would otherwise carry, and the axon remains the structure doing the conducting. A second error is to assume that myelin always means faster in every fibre regardless of diameter, when the benefit interacts with axon size, node spacing and temperature. A third is to treat myelin loss as equivalent to neuronal loss, which leads to wrong expectations about recovery.',
      application:
        'When you meet a claim about conduction speed or about a demyelinating disorder, separate the axon from its wrap. Ask which fibre property changed: diameter, myelination, node spacing or channel clustering. Then ask what the consequence is for timing and reliability rather than for message content. If a description says signals are lost at nodes, check whether the claim concerns regeneration failure or axon degeneration, because the two have different implications for recovery.',
      summary:
        'Myelin raises resistance and lowers capacitance along the wrapped axon, so current reaches the next node efficiently and the spike regenerates there; the axon still carries the message and nodes add no new content.',
    },
    readings: [
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 12.2 Nervous Tissue',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue',
        note:
          'The myelination subsection names oligodendrocytes and Schwann cells, the layers of the wrap, and the nodes of Ranvier, which is exactly the vocabulary this lesson uses. Read it for the anatomy, and use the lesson for the argument about why the wrap changes conduction at all.',
      },
      {
        title: 'NCBI Bookshelf, Neuroscience 2nd edition: Neuroglial Cells',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK10869/',
        note:
          'This chapter describes how central and peripheral myelin is formed by different glial cells and why the two differ in their capacity to support repair. It is the source for the comparison between central demyelination and peripheral nerve injury discussed in this lesson.',
      },
    ],
    visual: {
      title: 'Follow the current from one node to the next',
      description:
        'A step order that separates the passive spread of current through a wrapped segment from the active regeneration of a spike at a node.',
      steps: [
        'Start with a spike generated at one node of Ranvier',
        'Note that current flows through the axon interior toward the next node',
        'State what the myelin wrap does to leakage and to capacitance',
        'Decide whether enough current arrives to depolarise the next node to threshold',
        'Describe the regeneration of a new spike at that node',
        'Change one variable, such as myelin loss or node spacing, and predict the effect on velocity',
      ],
    },
  },
  '08': {
    explanation:
      'Objective: state what the central and peripheral nervous systems contain, and explain why location and function are separate classifications when a pathway spans both. The central nervous system is the brain and the spinal cord. The peripheral nervous system is everything else: the cranial and spinal nerves, their branches, and the ganglia outside the central axis. That division is anatomical and is decided by where tissue sits, not by what it does. Function cuts across it. A sensory pathway begins in the periphery with a receptor, travels along a peripheral nerve, enters the spinal cord or brainstem, and continues through central circuits to cortex. A motor pathway runs the other way, from central circuits out through peripheral nerves to muscle. Many of the behaviours people describe as reflexes involve both divisions at once, which is why a claim that an event is peripheral leaves out half the mechanism. The autonomic nervous system adds a further functional division within the periphery, and its ganglia are outside the central axis even though its activity is coordinated by central structures. Keeping the two classifications apart prevents a common confusion: a structure can be central by location and serve a function that is traditionally discussed under a peripheral heading, or the reverse.',
    example:
      'Take the withdrawal of a hand from a hot surface, an example the short lesson uses. Heat activates receptors in the skin, and those receptors are peripheral endings whose signals travel along peripheral nerve fibres into the spinal cord. Inside the cord the signal enters circuits that excite motor neurons, and those motor neurons send their axons back out through peripheral nerves to the arm muscles. The hand moves. Now label the parts. The receptor endings and the nerve fibres carrying signals in both directions are peripheral by location. The spinal cord, where the switch from sensory to motor happens, is central by location. The circuit itself is neither peripheral nor central; it is a pathway that crosses the boundary twice. A description that calls the response peripheral describes the input and output segments and silently omits the coordinating structure in the middle. The example also shows why function words such as sensory and motor group structures across the anatomical divide.',
    depth: {
      definitions:
        'The central nervous system consists of the brain and spinal cord. The peripheral nervous system consists of nerves and ganglia outside those structures, including the somatic and autonomic divisions. A reflex is a relatively stereotyped response produced by a pathway that may not require the cortex. A ganglion is a collection of neuron cell bodies outside the central nervous system. Afferent fibres carry signals toward the central nervous system and efferent fibres carry them away.',
      mechanism:
        'Peripheral nerve fibres are bundles of axons, some myelinated and some not, with their supporting glia, and many of them are long enough to carry a signal from a limb to the spinal cord without any intervening cell. When those fibres reach the central axis they synapse onto neurons whose cell bodies lie inside the cord or brainstem, and those central neurons perform the integration. Because the synapse is the place where the pathway crosses the anatomical boundary, blocking transmission at different points along the route produces different functional losses, which is one way the division is studied experimentally.',
      secondExample:
        'Consider the autonomic control of heart rate. The relevant output fibres are peripheral, and their ganglia lie outside the central axis, so a description focused on anatomy places the final control step in the periphery. Yet the activity of those fibres is coordinated by central structures in the brainstem that integrate information about blood pressure and other variables. A lesion in the brainstem can change heart rate control just as surely as damage to the peripheral fibres can. Neither location alone explains the behaviour, and a patient with an intact brainstem and damaged peripheral fibres will show a different pattern of dysfunction from one with the opposite arrangement. The classification is useful precisely because it lets you ask which segment of the pathway has failed.',
      mistake:
        'The mistake is to treat central and peripheral as if they were functional labels, so that peripheral is taken to mean simple or reflex and central to mean voluntary or complex. A second error is to classify the spinal cord as peripheral because it serves body reflexes, when it is central by every anatomical criterion. A third is to assume that a pathway can have only one location, which leads to descriptions that drop the middle of a circuit and then draw conclusions about where a function lives.',
      application:
        'When you read a description of a neurological sign, ask two separate questions. Where is the tissue: central or peripheral? What does that segment do in this pathway: sensing, integrating, or commanding? Write both answers. This discipline will matter in the later lessons on imaging and on headline evaluation, where claims about where a function lives are often really claims about which segment of a pathway was measured.',
      summary:
        'The spinal cord and brain form the central nervous system, peripheral nerves connect them with the body, and pathways such as reflexes cross the boundary, so location and function must be classified separately.',
    },
    readings: [
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 12.1 Basic Structure and Function of the Nervous System',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-1-basic-structure-and-function-of-the-nervous-system',
        note:
          'This section draws the central and peripheral division and lists what belongs on each side, which is the fact the quiz item tests. Read it for the classification, and note that the chapter also separates the somatic and autonomic divisions along functional lines.',
      },
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 13.2 The Central Nervous System',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system',
        note:
          "The chapter places the spinal cord and brain regions in the central division and describes their roles in relaying and integrating information. It supports the lesson's point that reflex circuits have a central coordinating segment, not only peripheral input and output.",
      },
    ],
    visual: {
      title: 'Classify a pathway by location and by function',
      description:
        'A two-column procedure for any pathway description, which keeps anatomy and function from collapsing into one label.',
      steps: [
        'Name the receptor or starting point and where it lies',
        'Follow the signal and mark each segment as central or peripheral by location',
        'Mark each segment again by role: sensing, integrating or commanding',
        'Locate the synapse where the pathway crosses the anatomical boundary',
        'Check whether a proposed explanation covers the crossing segment',
        'State which segment a described deficit implicates, and whether the claim is about location or function',
      ],
    },
  },
  '09': {
    explanation:
      'Objective: explain how receptors convert physical or chemical events into biological signals, and why perception is a construction from those signals plus context rather than a photograph delivered unchanged to the brain. A sensory receptor is a cell or ending that responds to a particular kind of energy or chemistry. Light, sound pressure, tissue deformation, temperature and molecules in the air or on the tongue are not signals the nervous system can use directly. Each receptor contains a mechanism that turns its adequate stimulus into a change in membrane potential, and if that change reaches threshold in the associated nerve fibre, spikes carry the information onward. The conversion step is called transduction, and it is already selective: a receptor responds well to one form of energy and poorly to others. From that point the signals are shaped by further processing. Neighbouring receptors interact, pathways converge and diverge, and circuits compare activity across space and time. What a person experiences is the outcome of that processing, which is why the same physical intensity can look different depending on what surrounds it. Contextual effects such as brightness contrast are the visible evidence that perception involves computation on the input rather than a direct copy of it.',
    example:
      "Take a simple demonstration of brightness contrast. Two patches of identical physical luminance are placed on different backgrounds, one dark and one light. Viewed side by side, the patch on the dark background appears brighter than the patch on the light background, although a light meter or an image editor confirms that the pixel values in the two patches are the same. The receptors in the eye received the same amount of light from each patch. The difference in appearance arises from how signals from the patches are compared with signals from their surroundings, in the retina and in later stages where receptive fields overlap borders. Nothing has gone wrong. The comparison is useful, because a surface's reflectance is more informative than the raw light reaching the eye, and raw light changes with illumination. Notice what this does and does not show. It shows that processing contributes to appearance. It does not show that the eyes receive no information, since the effect depends entirely on the light that is there.",
    depth: {
      definitions:
        "A sensory receptor is a cell or nerve ending that responds to a specific form of energy or chemistry. Transduction is the conversion of that stimulus into a change in membrane potential. A receptive field is the region of space, or range of a stimulus, over which a neuron's activity is influenced. Perception is the organised experience that results from processing sensory signals, as distinct from the signals themselves.",
      mechanism:
        "Transduction begins when the stimulus alters a receptor protein, which changes an ion conductance and therefore the receptor cell's membrane potential. The resulting graded signal is transmitted to the adjacent nerve fibre, where it is converted into spikes at a rate that depends on the size of the graded change. Beyond this first stage, convergence of many receptors onto fewer fibres and lateral interactions between neighbouring channels sharpen contrast and encode relations rather than absolute levels. Adaptation shifts sensitivity with recent history, so a maintained stimulus produces a declining response. Each of these stages is a computation performed on the signal, and each can alter appearance without altering the physical input.",
      secondExample:
        'Compare two cases of the same kind of processing. In the visual case, a patch appears brighter or darker according to its surround. In the tactile case, a person judging the weight of an object is influenced by its size and by expectations, so a larger object of the same mass feels lighter. Both are contextual effects on a perceptual judgement, and both are consistent with comparisons being made rather than raw values being reported. Note the limits of the analogy: the mechanism differs between systems, and the tactile case involves expectation as well as local comparison. What carries over is the structural point that a perceived quantity is not a direct readout of a physical quantity, which is why the quiz item treats contextual brightness as evidence about processing.',
      mistake:
        'The mistake is to swing from the observation that perception is constructed to the conclusion that the senses supply no real information, or that the external world plays no role in what is perceived. Contextual effects presuppose input. A second error is to assume that because a report is influenced by context, it is unreliable in every respect; in ordinary conditions perception tracks the world closely enough to guide action. A third is to treat the demonstration as showing a defect in the observer rather than a feature of the processing that normally helps.',
      application:
        'When you meet a claim about a sensory illusion or a perceptual effect, state three things: the physical stimulus, the processing stage thought to be responsible, and the measured report. Then ask whether the effect would survive if the input were removed, because if it would not, the input is doing work. This habit transfers to the imaging lessons, where the same discipline separates the measurement from the interpretation placed on it.',
      summary:
        'Receptors transduce specific forms of energy into neural signals, and perception is built from those signals by comparison and context, so equal physical input need not produce equal experience.',
    },
    readings: [
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 14.1 Sensory Perception',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception',
        note:
          'This section defines receptors, transduction, receptive fields and the classification of sensory modalities, which is the vocabulary the quiz answer relies on. Read it for the physiology of the conversion step that this lesson describes in outline.',
      },
      {
        title: 'OpenStax, Psychology 2e: 5.1 Sensation versus Perception',
        url: 'https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception',
        note:
          'The chapter separates sensation from perception and introduces thresholds and perceptual processing with examples, which is the distinction the lesson builds on. It gives the terms; the lesson supplies the brightness contrast case and the warning about overreading it.',
      },
    ],
    visual: {
      title: 'Separate the stimulus from the report',
      description:
        'A four-part reading order that keeps physical input, transduction, processing and judgement distinct when evaluating a perceptual effect.',
      steps: [
        'State the physical stimulus and how it was measured',
        'Name the receptors that transduce it and what they respond to',
        'Identify a processing step that compares neighbouring or prior signals',
        'Record the perceptual report and how it was obtained',
        'Check whether removing the input would abolish the effect',
        'Conclude what the effect does and does not show about the senses',
      ],
    },
  },
  '10': {
    explanation:
      'Objective: explain why movement depends on coordinated circuits, sensory feedback and prediction, and why a motor command alone cannot produce an accurate movement. A movement looks like the output of a decision, but the decision is only the beginning. Muscles act on a body with mass, joints with limited ranges, and an environment that pushes back. A command that ignores those facts produces a movement that is wrong in a predictable way. The nervous system handles this with loops. Sensory receptors in muscles, tendons, joints and skin report length, force and contact, and those reports return to the spinal cord, brainstem and cortex. Circuits use them to adjust ongoing output, often within tens of milliseconds and without any deliberate thought. Alongside feedback, the system uses prediction. Copies of motor commands are used to estimate what the resulting movement should feel like, and the actual sensory signal is compared with that estimate. When the two agree, the movement proceeds; when they disagree, the difference drives a correction. This is why the quiz item says feedback corrects a mismatch between expected and actual movement rather than replacing commands with conscious calculation.',
    example:
      'Imagine reaching for a cup that turns out to be full when you expected it to be empty. The initial command is issued on the assumption of a light object, so the arm accelerates as it would for a light one. As soon as the hand contacts the cup, muscle and skin receptors report unexpected resistance, and the mismatch between the expected and the actual load becomes available to the system. Within a short interval the grip force rises and the lift slows, and the correction happens without a decision to make it. Now change the case slightly. Suppose the cup is visible and its fullness can be inferred beforehand. The system can adjust the command before contact, which reduces the mismatch and produces a smoother lift. Both routes matter, one predictive and one corrective, and neither is conscious calculation of mechanics. A person who had to compute every force explicitly could not lift a cup while talking, and the fact that people do so is evidence that the correction is largely automatic.',
    depth: {
      definitions:
        'A motor command is a pattern of descending signals that activates muscles. Sensory feedback is information returning from receptors about the state of the body and its contact with the world. A forward model is an internal estimate of the sensory consequences of a command, used to predict what a movement will feel like. Error is the difference between the predicted and the actual sensory signal, and it is the quantity a corrective loop reduces.',
      mechanism:
        'Muscle spindles report changes in muscle length and the speed of those changes, Golgi tendon organs report force, and skin receptors report contact and pressure. These signals reach the spinal cord, where local circuits can produce rapid adjustments, and also ascend to cerebellum and cortex, where they are combined with predictions. The cerebellum is strongly associated with the comparison of intended and actual movement, and its output adjusts ongoing commands. Because the loop involves conduction delays, prediction is not optional: by the time feedback about an unexpected load arrives, the limb has already moved, so the system must both correct and anticipate.',
      secondExample:
        'Consider keeping a steady grip on an object while someone adds weight to it without warning. Grip force rises in response to the unexpected load, and the increase is faster than a deliberate decision could produce. Now imagine the same weight is added after an audible warning that reliably predicts it. The increase in grip force begins earlier, in anticipation. Identical physical event, two different response timings, and the difference comes from prediction rather than from feedback. This comparison shows why a circuit that only reacted would be at a permanent disadvantage, and it explains why the lesson describes prediction as a component of movement rather than a luxury that some movements add.',
      mistake:
        'The mistake is to read the phrase sensory feedback as if it meant conscious monitoring, so that every correction is imagined as deliberate calculation. Most corrections are automatic and faster than deliberation. A second error is to treat a motor command as sufficient, which leads to the assumption that a stronger or clearer command fixes a movement problem, when the deficit may lie in prediction or in the use of feedback. A third is to assume that feedback and prediction are alternatives rather than partners operating on different time scales.',
      application:
        'Take a movement you perform often, such as writing or carrying a bag, and separate three components: the command you could in principle describe, the feedback that arrives during the movement, and the prediction you form before it. Then perturb one of them mentally, for example by imagining an unexpected weight or a numb hand, and state which component would have to compensate. If you cannot say which, the description is missing a mechanism. This is the same test the later lessons apply to claims about brain activity.',
      summary:
        'Movement depends on commands, sensory feedback and prediction together; feedback corrects the mismatch between expected and actual movement, and much of that correction proceeds without conscious calculation.',
    },
    readings: [
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 14.3 Motor Responses',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses',
        note:
          "This section covers the descending pathways, the roles of cortex, brainstem, cerebellum and basal nuclei, and the reflex circuits that adjust movement. Read it for the anatomy behind the lesson's claim that command, feedback and prediction are separate contributions.",
      },
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 14.1 Sensory Perception',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception',
        note:
          'The part on proprioceptors and muscle spindles explains what the movement system measures about the body, which is the feedback half of this lesson. Read it before the motor pathways, because a correction loop is only as informative as the signal it receives.',
      },
    ],
    visual: {
      title: 'Split a movement into command, feedback and prediction',
      description:
        'An ordered way to analyse a movement or a motor complaint, so that a failure is attributed to the component that would actually produce it.',
      steps: [
        'Name the movement and the goal it serves',
        'State the command that initiates it and which muscles it recruits',
        'List the receptors that will report on the movement and what each measures',
        'State the predicted sensory consequence of the command',
        'Identify where actual and predicted signals would disagree, and what a correction would do',
        'Decide whether an observed error points to the command, the feedback or the prediction',
      ],
    },
  },
  '11': {
    explanation:
      'Objective: define plasticity as change in neural function or structure with experience, and explain why such change is constrained by biology and timescale and why not every change is helpful or permanent. The nervous system is not fixed after development. Synapses strengthen and weaken, dendritic branches change, and the properties of circuits shift with use. Much of what is known about the cellular side comes from work in animals and in reduced preparations, where repeated stimulation can produce lasting changes in synaptic strength. Those findings are real and well replicated in their own settings. Translating them into claims about human learning requires care, because a change measured in a slice or in a rodent is not automatically the mechanism of a human skill. At the level of behaviour, the question becomes empirical: what changed, over what period, and does it persist. Practice that is repeated and accurate tends to improve performance, and improvement is often accompanied by measurable changes in the responses of relevant circuits. None of this implies that any experience produces useful change, or that a single striking session produces a durable skill.',
    example:
      'A person practises a piece of music for an hour and plays it better at the end of the session. That improvement is real, and it is evidence that something changed. It is not yet evidence of durable learning. Two tests matter. The first is retention: is the improvement still present after a delay of days or weeks, when the immediate familiarity of the session has faded? The second is transfer: does the improvement show up in a related task, such as playing a similar passage or playing the piece for a listener, rather than only in the exact conditions of practice? A change that vanishes overnight and does not generalise may still be learning of a kind, but it is a different claim from a lasting skill. Notice that the lesson does not deny that short-term changes occur. It denies that the short-term change alone licenses the durable claim, which is exactly the distinction the quiz item draws between one pleasant exposure and retention with transfer.',
    depth: {
      definitions:
        'Plasticity is a change in neural function or structure that follows experience. Long-term potentiation is a lasting increase in synaptic strength following particular patterns of stimulation, and long-term depression is the corresponding decrease. Retention is the persistence of a learned change over a delay. Transfer is the expression of a learned change in a task or condition different from the one used in training, and consolidation refers to processes that stabilise a change over time.',
      mechanism:
        'At the synaptic level, repeated coincident activity across a synapse can produce a lasting change in the strength of transmission, through mechanisms that alter receptor numbers and channel properties. These mechanisms have been studied intensively in animal preparations and are described in the readings below. At the circuit level, changes in synaptic strength interact with changes in inhibition, with the timing of inputs, and with the structure of connections, so the same cellular mechanism does not map onto a single behavioural outcome. At the behavioural level, the observable consequence of plasticity is a change in performance, and performance also reflects attention, strategy, fatigue and motivation. The three levels are connected but not interchangeable.',
      secondExample:
        'Compare two training regimes for the same task. In the first, a person trains intensively in one session and performance peaks at the end, then declines over the next week until it is close to where it began. In the second, the same total practice is spread across several days, and although the peak at the end of any single session is lower, performance a week later is higher than in the first regime. Both regimes produced changes during training. Only one produced a change that survived a delay. A description that reports only the change measured at the end of training would rank them incorrectly, and this is why the lesson insists that a claim about durable change requires a delayed measurement rather than an immediate one.',
      mistake:
        'The mistake is to treat any change in the nervous system as evidence of useful learning, or any report of enjoyment, effort or novelty as evidence of a durable skill. A second error is the converse, dismissing well-documented cellular plasticity because it has not been shown to explain a particular human skill; the cellular findings stand in their own right, and the open question is about the mapping. A third is to assume plasticity is unbounded, when biological constraints, age, prior learning and the structure of the task all limit what a given amount of experience can produce.',
      application:
        'Before accepting a claim about brain change, establish three things: what was measured, how long after the experience it was measured, and whether the measure was behavioural or neural. Then ask about transfer, because a change specific to the trained task supports a narrower conclusion than a general one. This three-part check is the same one you will apply to training studies in the final lesson of this set.',
      summary:
        "Plasticity is experience-dependent change in function or structure, limited by biology and timescale, and durable learning needs retention and transfer rather than a single session's impression.",
    },
    readings: [
      {
        title: 'NCBI Bookshelf, Neuroscience 2nd edition: Plasticity of Mature Synapses and Circuits',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK10871/',
        note:
          'The chapter reviews experience-dependent change in mature circuits, including the evidence and its limitations in different preparations. Read it to see how far the cellular findings can be taken, and note how carefully the chapter distinguishes mechanisms studied in animals from behavioural claims in humans.',
      },
      {
        title: 'NCBI Bookshelf, Neuroscience 2nd edition: Long-Term Synaptic Potentiation',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK10878/',
        note:
          'This section describes the stimulation patterns and mechanisms associated with lasting increases in synaptic strength, which is the cellular phenomenon the lesson refers to as one candidate mechanism. Read it for what has actually been demonstrated and what remains a question about human learning.',
      },
    ],
    visual: {
      title: 'Test a plasticity claim on three levels',
      description:
        'A step order that keeps cellular evidence, behavioural measurement and time scale distinct, so a claim about learning is not carried by a mechanism it never demonstrated.',
      steps: [
        'State what was measured: a synapse, a circuit response, or a task performance',
        'Note the time of measurement relative to the experience, and any delay used',
        'Ask what the comparison condition was and whether it controls for practice effects',
        'Check for retention in a delayed test',
        'Check for transfer to a task not used in training',
        'State the conclusion at the level the evidence actually supports',
      ],
    },
  },
  '12': {
    explanation:
      'Objective: show that memory is not one uniform faculty, and that working memory, episodic memory and learned skills involve partly different processes which can be affected differently by injury, disease and task conditions. Ordinary language uses one word for remembering a phone number for a few seconds, remembering last summer, and riding a bicycle. These are not the same operation. Working memory holds a small amount of information in an active state for the seconds needed to use it, and it is easily displaced. Episodic memory stores events with a sense of when and where they happened, and retrieving one means reconstructing it from partial cues. Learned skills are expressed in performance rather than in recollection, and a person can carry out a skill without being able to describe how. The evidence for separate systems is not only conceptual. Patients with damage to particular brain regions have been described who lose the ability to form new episodic memories while still acquiring new motor or perceptual skills across the same sessions, and other patterns of loss run the other way. Those dissociations are what make the single-recording picture untenable.',
    example:
      'Consider a person with a dense memory disorder for new events. Asked what happened earlier in the day, the person may report little or nothing, and may need to be reintroduced to the same examiner each session. Give the same person a repeated perceptual or motor task and performance may improve across sessions in the ordinary way, even though the person denies having done the task before. The improvement is real and it is retained, but the recollection is missing. Compare that with a different pattern in which skilled performance is disrupted while recollection of events is comparatively preserved. The two patterns point to partly distinct machinery rather than to a single store. Notice the strength and the limits of the inference. A double dissociation is strong evidence that the tasks rely on different processes, and it does not tell you that memory comes in exactly three boxes, or that every task falls cleanly into one category.',
    depth: {
      definitions:
        'Working memory is the limited-capacity system that holds information in an active state for current use. Episodic memory is memory for particular events with contextual detail. Procedural memory is memory expressed in skilled performance. A dissociation is a pattern in which one ability is impaired while another is relatively spared, and a double dissociation is the same pattern in both directions, which is stronger evidence of separate processes than a single dissociation.',
      mechanism:
        'Working memory depends on sustained activity and short-term changes in many cortical regions, and it is constrained by capacity and by interference. Episodic memory depends heavily on medial temporal structures for the formation of new associations, which is why damage there produces the striking pattern of intact remote knowledge with impaired new learning. Procedural learning depends on circuits including the basal nuclei and cerebellum, and it can proceed with limited awareness. Because these systems rely on different anatomy and different kinds of representation, a lesion, a drug or a stage of sleep can affect one while leaving another comparatively intact.',
      secondExample:
        'Take a study session for two kinds of material. In the first, a student memorises a list of terms and their definitions for a test the next day, and later discovers the terms are gone but retains a general sense of what the subject was about. In the second, a student practises a laboratory technique repeatedly and later performs it correctly while struggling to describe the steps in words. In both cases something was learned and something was not retrievable in the expected form. The difference lies in what kind of representation the task demanded, not in effort or honesty. This is why the lesson warns that difficulty with one kind of memory carries no implication about the others, and why a test that measures only recall can understate what a person has learned.',
      mistake:
        'The mistake is to treat memory as a single recording that is either working or broken, so that a poor score on one task is read as general memory failure or as a global deficit in ability. A second error is to assume that a preserved skill means preserved recollection, or that an inability to describe a skill means it was not learned. A third is to overstate the taxonomy: the categories are useful for research and for interpreting dissociations, not a complete inventory of how memory works, and many real tasks draw on several at once.',
      application:
        'When you meet a claim that some intervention improves memory, ask which kind. A gain on a short-delay list task is a working memory claim, a gain in remembering an event is an episodic claim, and a gain in skilled performance is procedural. Then ask whether untrained tasks improved, because a general claim needs evidence beyond the trained one. This is the same demand for specificity that the final lesson applies to headlines.',
      summary:
        'Memory is not a single store: working, episodic and skilled memory rely on partly different processes, and dissociations show that one can be affected while others are spared.',
    },
    readings: [
      {
        title: 'NCBI Bookshelf, Neuroscience 2nd edition: Qualitative Categories of Human Memory',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK10845/',
        note:
          'The chapter sets out the categories of memory, including declarative and nondeclarative forms, and links each to the clinical observations that motivated the distinction. Read it for the taxonomy and for the patient evidence that supports separate systems rather than one store.',
      },
      {
        title: 'OpenStax, Psychology 2e: 8.1 How Memory Functions',
        url: 'https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions',
        note:
          'This section describes encoding, storage and retrieval, and separates explicit from implicit memory with examples such as procedural skills. It supplies the standard introductory vocabulary this lesson uses, and the lesson adds the argument from dissociations.',
      },
    ],
    visual: {
      title: 'Identify which memory system a task demands',
      description:
        'A short procedure for classifying a memory claim, so that a result on one task is not reported as a result about memory in general.',
      steps: [
        'State the task and how performance was measured',
        'Decide whether it requires holding information briefly, recalling an event, or performing a skill',
        'Name the brain systems most associated with that demand',
        'Check whether the study tested any second kind of memory as a comparison',
        'Ask whether a dissociation was reported, and in which direction',
        'Limit the conclusion to the kind of memory actually measured',
      ],
    },
  },
  '13': {
    explanation:
      'Objective: distinguish retrieval practice and spacing from the activity of looking at an answer until it feels familiar, and explain why only the first of these tests what memory can produce without support. When a page is in front of you, the material is available because it is being read, not because it is stored accessibly. That state produces a feeling of fluency which is easy to mistake for knowledge. Closing the page removes the support and reveals what remains. Retrieval practice is the deliberate act of reconstructing material without the source in view, and then checking the reconstruction against the source. It is effortful, it often feels less smooth than rereading, and it is a better test of what will be available later. Spacing separates encounters with the same material across time rather than concentrating them. Because some forgetting occurs between sessions, each new session begins with a less accessible trace, so successful retrieval in that session carries more information about durable storage. The two techniques combine naturally: retrieve the material from memory, check it, and return to it after an interval rather than in the same sitting. Neither technique changes what the material means; they change how reliably it can be produced later.',
    example:
      'Work through one study session for the concept of a synapse. In the first version, the student reads the explanation three times. The third reading feels easy, and the student closes the book confident. During the test, a prompt asks what happens at a synapse, and the student produces a vague sentence about chemicals and gaps. In the second version, the student reads once, closes the book, and writes the sequence from memory: spike arrives, calcium enters, vesicles fuse, transmitter crosses the cleft, receptors on the postsynaptic side respond. The written account has holes, and the student checks it against the source and marks the missing links. That night the student returns and writes the sequence again, then again two days later. At the test, the reconstruction is more complete. The important difference is not effort or sincerity; it is that the second version repeatedly produced the material without support and had opportunities to find out where the production failed.',
    depth: {
      definitions:
        'Retrieval practice is reconstructing material from memory without the source available. Spacing is distributing encounters with material across separated occasions. Fluency is the subjective ease with which material is processed while it is present, and it is not the same as retrievability. A testing effect is the finding that retrieving material improves later retention more than an equal amount of restudying does.',
      mechanism:
        'Reading and retrieval call on different processes. Reading makes the material available externally, so the reader can rely on the page and on recognition. Retrieval requires the material to be produced from internal representations, which depends on the strength and accessibility of those representations and on the cues provided. Each act of successful retrieval appears to make later retrieval easier, an effect documented across many experiments with varied materials. Spacing works through a related route: intervals allow some forgetting, and the harder successful retrievals that follow are associated with better long-term retention than the easier ones that follow immediate repetition.',
      secondExample:
        'Apply the distinction to a topic from an earlier lesson, such as myelin. One student draws the axon from memory, labels the nodes, and explains what the wrap does to leakage and capacitance, then checks the drawing against the lesson. Another reads the same paragraph four times and concludes that the mechanism is understood because the sentences are recognisable. Ask both students a week later to explain why conduction speeds up in a myelinated axon. The first has a structure to work from and can find gaps; the second often reproduces the phrasing without the mechanism. The difference is not intelligence and not time spent, since both invested similar effort. It is whether the material was ever produced without the source.',
      mistake:
        'The mistake is to count fluency as evidence of learning, so that rereading until the page feels easy is treated as study completed. A related error is to treat spacing as a delay that wastes time, when the interval is doing work. A third is to make retrieval easy: reading the question and immediately checking the answer, or looking at the answer and saying yes, that is what I would have said, tests recognition rather than production and provides little information about what can be recalled unaided.',
      application:
        'Design a session around production. Write a question for each idea you need, close the source, answer in writing, then compare with the source and mark the specific gaps. Schedule the same questions for a return after a day and again after several days. Keep a list of the items you missed, because those are the ones where the next retrieval will be most informative. Whether the method works for you is an empirical question you can answer from your own delayed performance rather than from how the session felt.',
      summary:
        'Retrieval practice and spacing work because they require material to be produced without support at separated intervals, whereas rereading produces fluency that overestimates what is available.',
    },
    readings: [
      {
        title: 'PubMed, Roediger and Butler: The critical role of retrieval practice in long-term retention',
        url: 'https://pubmed.ncbi.nlm.nih.gov/20951630/',
        note:
          'This review summarises the experimental literature on the testing effect, where retrieving information improves later retention relative to restudying it, and it discusses the conditions under which the benefit is largest. Read the abstract and the framing of the claims: the effect is well replicated, and the review is careful about boundary conditions.',
      },
      {
        title: 'OpenStax, Psychology 2e: 8.4 Ways to Enhance Memory',
        url: 'https://openstax.org/books/psychology-2e/pages/8-4-ways-to-enhance-memory',
        note:
          "The section reviews strategies that support memory, including elaborative rehearsal, chunking and mnemonic devices, which are the conventional study recommendations. Read it for those methods, then apply this lesson's test: which of them require production without the source, and which support fluency while reading?",
      },
    ],
    visual: {
      title: 'Convert a reading session into retrieval and spacing',
      description:
        'A repeatable session plan, ordered so that production and checking are separated and the return visit is scheduled before the session ends.',
      steps: [
        'Read the source once and mark the ideas you must be able to produce',
        'Write a question for each idea, without copying the answer',
        'Close the source and answer each question in writing',
        'Compare your answers with the source and mark the exact gaps',
        'Write the missed items on a short review list',
        'Schedule a return to the same questions after a day and again after several days',
      ],
    },
  },
  '14': {
    explanation:
      "Objective: explain attention as selection that prioritises some information for processing, and show why performance depends on task demands and competing stimuli rather than on a fixed personal capacity. The nervous system receives more input than it can act on at once. Attention is the set of processes that resolves the competition, by enhancing some signals, suppressing others, and preparing particular responses. Selection is not a single act. It can be driven by the properties of the stimulus, as when a sudden movement captures processing, or by a person's goals, as when a reader searches for one phrase in a dense page. Because selection has to be maintained, it can be disrupted by competing signals, and because switching between tasks takes time, mixing two demanding activities costs more than the sum of doing them separately. None of this measures a person's intelligence. A performance decrement under heavy load describes a task and a set of conditions, and the same person may perform well when the competing signals are reduced. The practical implication is that manipulating the environment can recover performance that was never absent in the first place.",
    example:
      "Take reading a difficult paragraph while a messaging application is open. In the first condition, notifications arrive and each one requires a decision about whether to respond. Reading continues between interruptions, but each resumption requires re-establishing what the paragraph was doing, and the total time grows more than the interruptions alone would suggest. In the second condition, the same application is closed and the same paragraph is read in one stretch. The reading is not easier because the content was simplified; the content is identical. What changed is the number of competing signals and the number of switches. Notice what this comparison does and does not support. It supports the claim that reducing competition recovers performance on the same material. It does not support a claim that distraction lowers intelligence, and it does not license the conclusion that difficult material should be made easy. The lesson's point is narrower and more useful: protect the resources the task needs.",
    depth: {
      definitions:
        'Attention is the selection of some information for prioritised processing. Selective attention favours one source over others, divided attention spreads processing across sources, and sustained attention maintains focus over time. A switching cost is the performance penalty incurred when changing between tasks. Cognitive load refers to the demands a task places on limited processing resources.',
      mechanism:
        'Competing stimuli do not merely add noise; they compete for the mechanisms that select, maintain and update information. When attention is divided, the same mechanisms must be reconfigured for each task, and reconfiguration takes time, which appears as slower responses and more errors on the trials that follow a switch. Maintaining a goal over time is itself demanding, so a task that requires holding several constraints in mind is vulnerable to interruption even when each individual step is simple. Reducing the number of competing signals lowers that demand without changing the intrinsic difficulty of the material.',
      secondExample:
        'Compare two ways of studying the same material in a busy setting. In the first, a student sits in a noisy room with a phone face up, and works through problems while occasionally glancing at the screen. In the second, the same student works in a quiet room with the phone in a drawer, on the same problems. The problems are the same difficulty. Differences in outcome between the conditions would speak to the cost of competition and switching, and a gain in the second condition would not mean the material became simpler or the student became cleverer. Now compare a third condition in which the material itself is simplified. That changes a different variable, and a gain there says nothing about attention. Keeping the three conditions apart prevents the common conflation of environment, task difficulty and ability.',
      mistake:
        "The mistake is to read a performance decrement under distraction as a measure of the person's intelligence or diligence, which confuses a property of the conditions with a property of the individual. A second error is to conclude that removing distraction makes material intellectually trivial, as if rigour required hardship. A third is to treat attention as a single quantity that one either has or lacks, when it comprises separable processes that a particular task may tax unevenly.",
      application:
        'Before attributing a poor result to ability, state the conditions: how many competing signals were present, how often the task was interrupted, and how many things had to be held in mind at once. Then change one of those conditions and see whether the result moves. If it does, the original result described the conditions. Applying this check is also a fairer way to read research on learning, where a training effect may depend on how the environment was arranged.',
      summary:
        'Attention selects information for prioritised processing under competition, and reducing competing signals and switching protects resources for the task without making the material less demanding.',
    },
    readings: [
      {
        title: 'OpenStax, Introduction to Behavioral Neuroscience: 19.1 What are the Different Psychological Processes Associated with Attention?',
        url: 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/19-1-what-are-the-different-psychological-processes-associated-with-attention',
        note:
          "This section separates the processes commonly grouped under attention, such as selection, orienting and sustained focus, and describes the tasks used to measure each. Read it for the distinctions, then use the lesson's reading-with-notifications case to see why the conditions matter more than a general label.",
      },
      {
        title: 'PMC, The Attention System of the Human Brain: 20 Years After',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3413263/',
        note:
          'This review describes attention as a set of networks with distinguishable functions rather than a single capacity, and it references the tasks used to study them. Read the framing paragraphs for the claim that attention is plural, which is the point this lesson builds its practical advice on.',
      },
    ],
    visual: {
      title: 'Separate competition from ability in a performance claim',
      description:
        'A short procedure for reading a result about attention, so that conditions and capacity are not confused.',
      steps: [
        'State the task and what performance measure was used',
        'Count the competing signals present during the task',
        'Count how many things had to be held in mind at once',
        'Note whether the task required switching, and how often',
        'Change one of those conditions and observe whether performance moves',
        'Attribute the result to the conditions or to the person, with a reason',
      ],
    },
  },
  '15': {
    explanation:
      "Objective: explain reward prediction error as the difference between expected and received outcomes, and why dopamine has several roles that cannot be reduced to a pleasure meter. In the family of models this lesson introduces, learning is driven not by reward itself but by the discrepancy between the reward a situation predicts and the reward that arrives. If an outcome is better than expected, the discrepancy is positive, and the association that preceded the outcome is strengthened. If the outcome is exactly as expected, the discrepancy is close to zero, and there is little left to learn. If the outcome is worse than expected, the discrepancy is negative, and the value of the predictive cue is reduced. Notice what this scheme implies: a fully predicted reward and an unexpected reward of the same size are not equivalent events for learning. The unexpected one carries information that the predicted one does not. Recordings from midbrain dopamine neurons in animals have shown activity patterns consistent with this kind of signal in specific tasks, which is where much of the model's influence comes from. Dopamine also participates in movement, motivation and other functions, so describing it as the brain's pleasure chemical overstates any single role and misreads the evidence.",
    example:
      'Set out two conditions for an animal in a learning experiment. In the first, a light reliably precedes a food delivery, and the animal has experienced the pairing many times. In the second, the same light is followed by food, but on this trial the food is larger than usual. During learning, recorded dopamine neuron activity in the animals studied tends to move from the time of the reward to the time of the cue that predicts it, and the response to an expected reward diminishes. On the trial with the larger than expected food the signal rises again. Read this carefully, because it is easy to overreach. The pattern is consistent with a prediction error signal in the tasks used. It is not a demonstration that the animals feel or want pleasure in proportion to that signal, and recordings come from particular species in particular paradigms. What the scheme does give you is a way to predict when learning should occur, which the pleasure-language cannot.',
    depth: {
      definitions:
        'A reward is an outcome that increases the likelihood of the behaviour that produced it. A prediction error is the difference between the outcome expected and the outcome received. Reinforcement learning is the family of models in which learning is driven by such errors. A reward prediction signal is neural activity that anticipates an upcoming outcome, and it is not the same as pleasure.',
      mechanism:
        'Learning driven by prediction error means the same reward teaches different amounts depending on what came before it. A cue acquires value as it comes to predict the outcome, so the teaching signal shifts earlier in the sequence, from the outcome to the cue. Once that shift has happened, a perfectly predicted outcome teaches little. This arrangement has a practical consequence: an environment in which outcomes are predictable produces less learning per reward than an environment in which they are surprising. It also explains why the absence of an expected reward can drive learning as surely as a better than expected one, since the negative discrepancy carries information about which cues no longer predict.',
      secondExample:
        'Compare two people given the same bonus for the same work. The first expected it, having been told weeks earlier that it would arrive. The second expected nothing. Under a prediction error account, the bonus is the same sum in both cases, but the discrepancy differs, so the amount learned about the cues preceding the bonus differs. Nothing in the account denies that the money matters to both, and nothing says the second person is happier in a general sense. It says that surprise relative to expectation is what the signal tracks in the settings where this has been studied. Saying instead that the second person received more pleasure would import a mental quantity that the experiment did not measure, which is the confusion the quiz item is designed to catch.',
      mistake:
        'The mistake is to equate prediction error with the size of a reward, so that a bigger outcome is assumed to produce a bigger teaching signal regardless of expectation. A second error is to describe dopamine as a pleasure neurotransmitter, which conflates a signal about expected outcomes with hedonic experience. A third is to assume that a model fitted to animal recordings explains every aspect of human motivation, when motivation involves other systems and the human evidence is more indirect.',
      application:
        'When you meet a claim that something is rewarding because dopamine is released, ask what was expected, what was received, and whether the comparison condition equated expectation as well as outcome. A design that only compares more against less cannot separate reward size from prediction error. Then ask what measure was used: neural recording, a behavioural choice, or a self-report. Each supports a different strength of conclusion, and the strongest claims need the comparison the quiz item names.',
      summary:
        'Reward learning is driven by prediction error, the difference between expected and received outcomes, and dopamine contributes to that signal among several roles, so it is not a simple pleasure meter.',
    },
    readings: [
      {
        title: 'PMC, Dopamine reward prediction error coding',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4826767/',
        note:
          "This review describes the recordings behind the prediction error account, including the shift of dopamine neuronal responses from the reward to the cue that predicts it. Read the sections on what the signal does and does not correspond to, and note the review's own acknowledgements about the limits of the comparison with human experience.",
      },
      {
        title: 'NCBI Bookshelf, Neurobiology of Sensation and Reward: What Can Different Brains Do with Reward?',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK92798/',
        note:
          'This chapter considers reward from a comparative and functional angle, which is useful for keeping the prediction error model in proportion rather than treating dopamine as a single-purpose signal. Read it for the wider set of reward-related functions that a pleasure label collapses together.',
      },
    ],
    visual: {
      title: 'Compare expected and received outcomes',
      description:
        'A procedure for reading a reward-learning claim so that outcome size and prediction error are not confused.',
      steps: [
        'State what the participant or animal was given, and how much they expected',
        'Identify the cue that predicted the outcome before it arrived',
        'State whether the outcome was better, worse or as expected',
        'Name the measure: neural activity, choice behaviour or self-report',
        'Check whether the design held expectation constant while varying size',
        'State whether the conclusion concerns learning, choice or subjective pleasure',
      ],
    },
  },
  '16': {
    explanation:
      'Objective: describe stress responses as coordinated physiological adaptation to demands, and explain why their consequences depend on intensity, duration, controllability and context rather than on a simple always-good or always-bad rule. When demands exceed what a person can meet easily, the body mounts a coordinated response. Hormonal signals, including the sympathetic and adrenal systems, raise available energy, increase heart rate and blood pressure, sharpen alertness and mobilise resources for action. This response is useful. It is the reason a person can lift, run or speak under pressure at all, and short periods of mobilisation are part of normal function. The difficulty is that the same systems that help in a brief challenge can cause problems when they stay active, and the costs accumulate in ways that depend on more than the intensity of the original demand. A short response with a clear end and a sense of control differs in its consequences from a prolonged response that offers no control and no end point. This is why the lesson asks you to compare duration and controllability alongside intensity, and why a broad label such as stress hides the variables that actually predict outcomes.',
    example:
      "Take two people facing the same examination. The first has prepared, knows the format, and expects to finish in the allotted time. The second has had little sleep, has not seen the format and expects to be judged on it by someone whose expectations are unclear. Both experience an increase in heart rate and alertness as the examination begins, and in that narrow sense both are stressed. The responses are not equivalent in their likely consequences. The first person's arousal is bounded by the exam period and by a sense of manageable demand, and it may support performance rather than harm it. The second person's response is longer, less controllable, and combined with sleep loss. If a study reported that stress impairs memory, you should ask which of these conditions it created, because the two cases represent different constructs under one word, and generalising from one to the other is exactly the error the quiz item is designed to prevent.",
    depth: {
      definitions:
        "Stress is a process in which demands are appraised as exceeding available resources, with a physiological response. A stressor is the event or condition that produces it. Acute stress is short-lived, and chronic stress persists over an extended period. Controllability refers to whether a person's actions can affect the stressor, and appraisal refers to the person's evaluation of the demand and of their capacity to meet it.",
      mechanism:
        'Appraisal determines whether a response is initiated and how large it is, which is why the same objective event affects different people differently. When a response begins, the sympathetic nervous system acts within seconds, and the adrenal hormonal axis acts over minutes to hours, so two systems with different clocks are involved. The fast system supplies immediate mobilisation; the slower hormonal route affects metabolism, immune function and the brain over a longer time course. Short activation followed by recovery returns the system to baseline. Repeated or sustained activation, particularly without a sense of control, keeps the slower system engaged, and that is where many of the documented costs appear.',
      secondExample:
        'Compare a demanding but controllable task with an uncontrollable version of the same task. In the first, a person works on problems with a known deadline and can decide how to allocate time. In the second, the same problems arrive at unpredictable moments and no action affects when they stop. Measured responses in the two situations differ in duration and in hormonal profile, and the second is the condition in which performance and mood costs are more often reported. The tasks differ not in difficulty but in controllability and predictability. That comparison is the practical content of the lesson: it tells you which features of a demanding situation to examine before accepting a claim about the effects of stress on cognition.',
      mistake:
        "The mistake is to apply a single verdict to stress as a whole, treating it either as uniformly harmful or as a useful spur depending on temperament. A second error is to infer chronic effects from a single acute measurement, or to generalise from a laboratory stressor to a person's ordinary working conditions without examining duration and control. A third is to read a correlation between reported stress and poor performance as proof of direction, when difficulty with the task can also increase reported stress.",
      application:
        'Before accepting a claim about stress, write four values: how intense the demand was, how long the response lasted, whether the participant had control, and what the comparison condition was. If the report gives only one of these, the claim is narrower than it sounds. Then check the measure, since self-report, hormonal sampling and task performance answer different questions. This checklist will keep returning in the final lesson, where headline claims about stress and cognition usually omit at least two of the four.',
      summary:
        'Stress responses are coordinated adaptation to demand; their effects depend on intensity, duration, controllability and context, so no single verdict applies to all of them.',
    },
    readings: [
      {
        title: 'OpenStax, Psychology 2e: 14.1 What Is Stress',
        url: 'https://openstax.org/books/psychology-2e/pages/14-1-what-is-stress',
        note:
          "This section defines stress and stressors, introduces appraisal and describes the physiological response systems, which is the standard vocabulary for this lesson. Read it for the framework, then note how much of the section's detail concerns the conditions under which a response helps or costs.",
      },
      {
        title: 'OpenStax, Psychology 2e: Ch. 14 Summary',
        url: 'https://openstax.org/books/psychology-2e/pages/14-summary',
        note:
          "The chapter summary collects the main points on stress, coping and health outcomes in a compact form, which is useful for checking what the field's standard treatment claims. Use it to test whether any claim you read elsewhere distinguishes acute from chronic responses and controllability from intensity.",
      },
    ],
    visual: {
      title: 'Describe a stress finding before judging it',
      description:
        'A four-variable check that turns a vague claim about stress into a testable description of the conditions studied.',
      steps: [
        'State the stressor and how demanding it was',
        'State how long the response lasted, acute or repeated over time',
        'State whether participants had control or predictability',
        'State the comparison condition or control group',
        'Name the measure: self-report, physiology or task performance',
        'Limit the conclusion to the conditions that were actually studied',
      ],
    },
  },
  '17': {
    explanation:
      'Objective: explain that brain imaging methods measure signals related to activity, structure or chemistry depending on method, and that a bright region on a displayed image is a processed measurement rather than a picture of a thought. Different imaging methods are sensitive to different physical quantities. Structural scans show tissue contrast. Positron emission tomography and related methods track injected tracers that reflect metabolism or receptor binding. Functional magnetic resonance imaging usually measures a blood-oxygenation-dependent signal, which changes slowly with local blood flow and oxygenation rather than with neural firing directly. Electroencephalography records electrical potentials at the scalp with fine time resolution and poor spatial localisation, and magnetoencephalography is similar in that respect. Each method has a spatial scale, a temporal scale and a set of assumptions. Once data are collected, the analysis matters as much as the acquisition. Investigators specify comparisons between conditions, model the expected signal, correct for the number of statistical tests performed, and then colour the result. Colour choices and thresholds belong to the display, not to the measurement. What the map shows is a difference in a modelled signal between conditions in a group of participants, and that is a real and useful fact which is weaker than the claim that a single region does the task.',
    example:
      'Take a typical functional imaging study of a simple task. Participants perform a task condition and a control condition, often alternating, while volumes are acquired every second or two. The measured signal rises and falls slowly relative to the events of interest, so the analysis fits a model of what the signal should look like if a region responded to the task, and then asks where in the brain that model explains more of the data than in the control condition. Because the brain is divided into many small volumes and the analysis is repeated for each, a correction is applied to control the chance of false positives across all those tests. The reported result is usually a set of locations where the difference exceeded a threshold, and the colour scale shows the size of the statistic. Now ask the question the lesson cares about. The map is not a photograph of the task being performed. It is a statistical comparison, expressed in colour, over a group, with a stated threshold.',
    depth: {
      definitions:
        'A structural image shows anatomy, based on tissue properties that differ in water content and relaxation after excitation. A functional image shows a modelled signal related to blood oxygenation, which follows neural activity with a delay and is spatially smooth. Spatial resolution is the smallest feature a method can distinguish, and temporal resolution is the shortest interval over which it can track change. A contrast is a specified comparison between conditions or groups. Statistical correction controls the rate of false positives when many tests are performed.',
      mechanism:
        "Neural activity alters local blood flow and blood oxygenation over a period of seconds, and haemoglobin's magnetic properties change with oxygenation, which is what the functional signal detects. Because the signal is vascular, it integrates the activity of many neurons over a region and a time window, and it can be influenced by blood vessels and by factors other than local spiking. Analysis then adds further assumptions: the shape of the response model, the treatment of head movement and physiological noise, and the correction for multiple comparisons. Each assumption is checkable and is described in a methods section. A reader who ignores the methods has no way to know whether the coloured areas reflect a robust effect or a tolerated threshold.",
      secondExample:
        'Compare a functional imaging study with an electrode recording. The imaging study reports that a set of regions shows a larger modelled signal during one condition than another, averaged across participants, with a spatial precision of a few millimetres and a time scale of seconds. The electrode recording reports spikes from identified neurons in a small region with millisecond precision, often in an animal performing a task. The imaging result licenses claims about where a difference is detectable in a group; the recording licenses claims about what individual neurons do. Neither licenses a claim that a mental state has been photographed, and comparing them shows why the method has to be named before the result is interpreted.',
      mistake:
        'The mistake is to read colours as a direct depiction of activity, so that a bright spot is taken as proof that a region performs a function or that only that region was involved. A second error is to ignore the comparison condition, which determines what the difference means. A third is to forget the averaging over participants, which can obscure substantial individual differences, and a fourth is to accept a result that survived a lenient threshold as though it had survived a strict one.',
      application:
        'When you see an activation map, find five things before forming an opinion: the method, the comparison, the number and kind of participants, the correction applied, and the temporal and spatial scale. Then ask what the study could not have detected. This list is what the quiz item means by method, comparison and analysis limits, and it converts an attractive figure into a set of checkable claims.',
      summary:
        'An activation map is a statistical comparison of a modelled signal between conditions, coloured for display; reading it requires the method, the comparison and the analysis limits.',
    },
    readings: [
      {
        title: 'NCBI Bookshelf, Functional Magnetic Resonance Imaging (fMRI): An Invaluable Tool in Translational Neuroscience',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK538909/',
        note:
          'This chapter describes what the functional signal is derived from, how studies are designed and what the method can and cannot resolve. Read the sections on the blood-oxygenation-dependent signal and on study design, because they supply the caveats that this lesson treats as part of the result itself.',
      },
      {
        title: 'OpenStax, Anatomy and Physiology 2e: 12.1 Basic Structure and Function of the Nervous System',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-1-basic-structure-and-function-of-the-nervous-system',
        note:
          "The chapter gives the anatomical vocabulary that imaging results are reported in, so that a coordinate or a named gyrus can be connected with a structure. Read it for the geography, then apply the lesson's checklist to the first activation figure you encounter.",
      },
    ],
    visual: {
      title: 'Read an activation map in order',
      description:
        'An inspection order that puts method and analysis before interpretation, so a colour scale is never mistaken for a photograph.',
      steps: [
        'Name the imaging method and the physical quantity it measures',
        'Identify the task condition and the comparison condition',
        'Note the participants, the group size and how averages were formed',
        'Find the statistical threshold and the correction for multiple comparisons',
        'Note the spatial and temporal resolution of the method',
        'State the claim the result supports, and the stronger claim it does not',
      ],
    },
  },
  '18': {
    explanation:
      'Objective: distinguish an association between a brain signal and a task from a claim that the structure producing the signal is necessary for the task, and describe how interventions, timing, confounding and converging methods affect causal inference. When a region is more active during a task than during a comparison condition, the observation is an association. It says that the measured signal differed with the task, which is informative and can be highly reliable. It does not say that the region is required. A region can be active during a task without being necessary, in the way that a light can be on in a room where nothing depends on it. Necessity is a different claim and needs a different kind of evidence. One route is intervention: disrupt the region and see whether performance changes. Lesion studies, transcranial magnetic stimulation, focal electrical stimulation and, in some settings, pharmacological manipulations provide this kind of evidence. Each has limits, including uncertainty about the extent of the disruption and about whether the disruption affects the target process or something it depends on. Another route is converging evidence from several methods, where the conclusions hold across preparations and designs.',
    example:
      "Imagine a study reports that a particular cortical region is more active when participants solve arithmetic problems than when they read matched text. The association is clear, and the study may be carefully done. Suppose the authors conclude that the region is the brain's arithmetic centre. Now ask what additional evidence would support that. If applying magnetic stimulation over the region temporarily impairs arithmetic accuracy but leaves reading accuracy unchanged, the case for necessity is considerably stronger, especially if the stimulation site and timing are controlled and if the effect replicates. If a lesion in the same region produces a lasting arithmetic deficit while reading is spared, the case strengthens further. Notice what each design contributes and what it does not. The imaging study located a difference. The stimulation study asked whether disrupting the structure changes the behaviour. Neither alone settles the question of how the region contributes, and the combination is more informative than either.",
    depth: {
      definitions:
        'A correlation is an association in which two measures vary together, without by itself establishing that one causes the other. An intervention is a manipulation that changes a variable while holding others fixed. A confound is a variable that differs between conditions and could produce the observed effect. Necessity, in this context, means that performance depends on the structure or process in question, and sufficiency means that the structure or process can produce the effect.',
      mechanism:
        'Interventions establish causal claims only within the logic of their design. Disrupting a structure changes the function of everything downstream of it, so a deficit after disruption may reflect a role in the task or a role in supporting processes the task needs. Timing matters, because a manipulation applied before a task can affect preparation rather than performance, and one applied during a task can act on a different stage. Confounds arise when the intervention differs from the control in ways other than the intended one, as with stimulation that produces sensation or lesions that differ in size. Converging methods address this by asking whether different designs, with different weaknesses, point at the same structure.',
      secondExample:
        'Compare two conclusions about a region implicated in a working memory task. In the first study, disruption of the region during the retention interval reduces accuracy, and disruption at other sites does not, which supports a role in maintaining information over that interval. In the second study, disruption of the same region before the task impairs performance only when the task is novel, which suggests a role in preparation or strategy rather than in retention. Both are intervention studies and both are legitimate. Their conclusions differ because the timing of the manipulation differed, and a reader who ignored timing would treat the two results as contradictory. The pair shows why the lesson asks about timing and converging methods rather than only about whether a region was disrupted.',
      mistake:
        'The mistake is to treat task-correlated activity as proof of necessity, or to accept an intervention study without asking what else the intervention changed. A related error is to assume that a null result from disruption means the region is irrelevant, when the manipulation may have been too weak, mistimed, or compensated for by other regions. A third is to read causation into a correlation while granting that the association was real, which overstates the first study and understates what it did show.',
      application:
        "Convert any claim into its evidence type before evaluating it. An association claim needs the comparison and the correction for multiple tests. A necessity claim needs an intervention with a controlled site or timing, plus a statement about what else changed. A sufficiency claim needs a demonstration that activating the process produces the effect. Then ask whether more than one method has been used, and whether the conclusions agree. If only one method appears, the conclusion should be phrased at that method's level.",
      summary:
        'Correlation identifies association; necessity needs an intervention with controlled site and timing, and confidence comes from converging methods rather than from one contrast.',
    },
    readings: [
      {
        title: 'PMC, Causal mapping of human brain function',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9387758/',
        note:
          'This review compares the methods used to make causal claims about human brain regions, including lesion mapping and stimulation, and discusses the inferential strengths and limits of each. Read it for the argument this lesson compresses: association and necessity are different claims requiring different designs.',
      },
      {
        title: 'NCBI Bookshelf, Neuroscience 2nd edition: Synaptic Transmission',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK11001/',
        note:
          'The chapter is not about imaging, and that is the point: any interpretation of a brain-wide measurement ultimately rests on mechanisms described at the synaptic level. Read the early sections to remind yourself what the indirect signals are standing in for, then return to the causal argument.',
      },
    ],
    visual: {
      title: 'Classify a causal claim before evaluating it',
      description:
        'A step order that sorts claims into association, necessity and sufficiency, so each is judged by the design that could support it.',
      steps: [
        'State the observed association and the comparison that produced it',
        'Decide whether the claim concerns where a difference appears or what the structure is required for',
        'For a necessity claim, name the intervention, its site and its timing',
        'Ask what else the intervention changed that could explain the result',
        'Check whether an appropriate control condition was included',
        'Look for a second method with different weaknesses that reaches the same conclusion',
      ],
    },
  },
  '19': {
    explanation:
      'Objective: explain reverse inference as the move from a brain pattern to a mental state, and show why the inference is weak when the same pattern occurs in many states even if one state often produces it. Ordinary inference runs forward from a task to the activity it is expected to produce. Reverse inference runs backward: activity in a particular region is observed, and a mental state is inferred from it. The move is tempting because forward relationships are often real. A region may respond during fear, and may do so reliably. The difficulty is that the inference needs more than that. It needs specificity, which means that the region responds mainly in that state and not in many others. If the same region responds during fear, during surprise, during effortful attention and during several other conditions, then observing activity there tells you less about which condition is present. The problem is with uniqueness, not with the reality of the mind-brain relation. The region may be genuinely involved in fear and in several other processes at once, which is common in brains where a structure participates in many circuits.',
    example:
      "Suppose a study reports that a small structure responds when participants view frightening images. That forward result may be sound. Now imagine a second study reporting that the same structure responds when participants view disgusting images, and a third reporting a response during unexpected sounds. A researcher who observes activity in the structure in a new experiment and concludes that the participants were afraid has made a reverse inference, and the inference is only as strong as the structure's selectivity. Here it is weak, because the same signal appears in several states. Compare that with a pattern that is highly specific, where a distinctive multivariate response occurs in one state and practically nowhere else, validated against a range of other states. In that case the reverse inference is stronger, though it still rests on the selectivity demonstrated in the validation. In both cases, the strength comes from the evidence about specificity and not from the vividness of the image.",
    depth: {
      definitions:
        "Forward inference moves from a manipulation or task to an expected pattern of activity. Reverse inference moves from an observed pattern to a claim about the mental state present. Selectivity is the degree to which a signal is specific to one condition, and non-uniqueness is the situation in which many conditions produce the same signal. A multivariate pattern is a distributed response across many measurements, as distinct from a single region's average response.",
      mechanism:
        'Reverse inference fails to the extent that the measured pattern is shared across states. Its strength therefore depends on two quantities: how reliably the target state produces the pattern, and how often other states produce it as well. The first is what forward studies can establish, and the second requires deliberately sampling other states, which most single studies do not do. Multivariate patterns can improve selectivity because they use information distributed across many voxels, but a pattern validated on a narrow set of comparison states will still fail when extended to states that were never tested. The honest statement of a reverse inference therefore includes the comparison set it was validated against.',
      secondExample:
        "Consider a decoding study that distinguishes between two categories of images with high accuracy. Within the pair, the classifier works, and reporting that accuracy is legitimate. Now present the classifier with a third category it was never trained on and ask what it labels. The answer may be arbitrary, and the classifier's confident label is an artefact of the two-way training rather than evidence about the third category. The same logic applies to reverse inference about mental states: a pattern shown to distinguish fear from neutral does not thereby identify fear when the alternative might be surprise or effort. Ask what the comparison set was, and whether the target state was ever compared with the states most likely to mimic it.",
      mistake:
        'The mistake is to conclude from a weak reverse inference that mind-brain relations are illusory or that no mental state can affect neural signals. The problem is specificity, not absence of relation. A second error is the opposite: treating any significant activation in a familiar region as evidence of the associated state, which converts a suggestive association into an identification. A third is to assume that a multivariate pattern solves the problem automatically, when its validity still depends on the states it was validated against.',
      application:
        'When you meet a claim that a brain pattern reveals a mental state, ask for the comparison set. Which states were tested against the target state, and how many? Then ask how the pattern was validated on data it was not fitted to. If the answer is a single contrast with a neutral condition, the claim is a forward result being reported as a reverse one, and it should be restated at the level the design supports.',
      summary:
        "Reverse inference runs from a pattern to a mental state and is only as strong as that pattern's selectivity, so a shared signal cannot identify a state even when the state reliably produces it.",
    },
    readings: [
      {
        title: 'PubMed, Poldrack: Can cognitive processes be inferred from neuroimaging data?',
        url: 'https://pubmed.ncbi.nlm.nih.gov/16406760/',
        note:
          'This article sets out the logical problem of reverse inference, why it depends on selectivity, and how the strength of the inference can be improved by formalising what other states produce the same activity. Read the abstract and the framing of the argument; it is the source of the distinction this lesson teaches.',
      },
      {
        title: 'PMC, Causal mapping of human brain function',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9387758/',
        note:
          "The review discusses what different measurement and intervention approaches can support, which is the counterpart to the inference problem here: a pattern that is reliable still does not identify a state without evidence about what else produces it. Read the parts on interpreting measures alongside this lesson's selectivity test.",
      },
    ],
    visual: {
      title: 'Test a reverse inference in four questions',
      description:
        'A short interrogation order for any claim that a brain pattern reveals a mental state.',
      steps: [
        'Identify the pattern and how it was measured',
        'Identify the state being inferred from it',
        'List which other states were tested and produced the same pattern',
        'Check whether the pattern was validated on data not used to define it',
        'Ask whether the claim is about correlation or identification',
        'Restate the conclusion at the level the specificity evidence allows',
      ],
    },
  },
  '20': {
    explanation:
      'Objective: turn a neuroscience headline into a measurable claim by asking who was studied, what changed, compared with what and over what period, and by separating group averages from individual prediction. A headline is a compressed sentence written to be read quickly, and the compression discards exactly the information needed to judge it. The remedy is translation rather than scepticism. Take the sentence apart into four questions. Who was studied, which means the species, age range, number of participants and whether they were selected in an unusual way. What changed, which means the specific measure that moved and by how much, not the general faculty named in the headline. Compared with what, which means the control condition: another training, no training, the same training without the critical ingredient, or a waitlist. Over what period, which means the interval between the intervention and the measurement. A fifth question concerns the unit of the claim. A group average can shift while many individuals show no change, and a claim about what will happen to a given person needs evidence at that level.',
    example:
      'Consider a headline stating that a short training programme improves memory. Translate it. Who was studied: perhaps a few dozen young adults recruited from one university, or perhaps a clinical sample, and the answer changes what the finding means for other people. What changed: perhaps performance on the trained task itself, or perhaps a different task administered afterwards, and a gain on the trained task is a much narrower result. Compared with what: an active control that did something equally engaging, or a waitlist that did nothing, and the waitlist comparison leaves open that any engaging activity would produce the same gain. Over what period: the end of the training, or several weeks later, and immediate gains may not persist. Now add the unit question. If the headline says people will benefit, ask whether individual-level prediction was tested or whether a group mean moved. Each answer narrows the claim, and the narrowed claim is usually still interesting.',
    depth: {
      definitions:
        'A headline is a compressed claim, and its translation is a statement of the participants, measure, comparison and time period. An active control is a comparison condition that differs from the intervention only in the ingredient under test. Transfer is improvement on a task not used in training. Replication is the reproduction of a result in an independent study, and a group average is a summary across participants that need not describe any individual.',
      mechanism:
        'Compression removes four things a reader needs, and each omission has a characteristic consequence. Without the sample, a result cannot be extended to people who differ from those studied. Without the specific measure, a change on a narrow task is read as a change in a broad ability. Without the comparison, improvement from any engaging activity is attributed to the ingredient. Without the time period, a temporary shift is read as a durable one. Group averages add a fifth problem, because a mean difference can be produced by a subset of participants changing substantially while others do not change at all, so a claim about individual benefit requires a different analysis and usually a different study design.',
      secondExample:
        'Compare two training studies reported with the same headline. The first compared a training programme with a waitlist in a small sample of young adults, measured the trained task at the end of training, and reported a group mean improvement. The second compared the same programme with an active control in a larger sample, measured an untrained task after several weeks, and reported both group and individual outcomes. The headline could be identical. The second study supports a stronger claim about transfer and persistence, and the first supports only a claim about performance on the trained task at the end of training. Reading the two abstracts side by side makes the point: the adjectives in the headline cannot distinguish them, and only the four questions can.',
      mistake:
        'The mistake is to respond to a compressed claim either by accepting it or by dismissing science altogether. Both skip the translation step. A second error is to treat statistical significance as a statement about individuals, which a group average does not provide. A third is to treat a single study as established knowledge without checking for an independent replication, and a fourth is to let an impressive illustration stand in for a control condition.',
      application:
        'Keep a translation habit. For any claim, write one sentence in the form: in this sample, this measure changed by this much relative to this comparison, measured at this time, with this level of individual prediction. Then check the abstract against your sentence and note which parts you had to guess. If the abstract does not supply them, the claim is not yet established, and the honest report is that the information needed is missing rather than that the finding is false.',
      summary:
        'Judge a headline by translating it into participants, measure, comparison and time period, and require transfer, suitable controls and replication before accepting a broad improvement claim.',
    },
    readings: [
      {
        title: 'NCCIH, Know the Science',
        url: 'https://www.nccih.nih.gov/health/know-science',
        note:
          "This collection of plain-language resources explains how to find and evaluate health research claims, including why control groups, sample descriptions and replication matter. Read the sections on research studies, then apply this lesson's four questions to the first neuroscience headline you meet afterwards.",
      },
      {
        title: 'OpenStax, Psychology 2e: 2.1 Why Is Research Important?',
        url: 'https://openstax.org/books/psychology-2e/pages/2-1-why-is-research-important',
        note:
          'This section explains why systematic methods, control conditions and published methods matter for a claim about behaviour, which is the discipline the lesson asks you to apply to a headline. Read it for the general argument, then use the four translation questions on a specific report.',
      },
    ],
    visual: {
      title: 'Translate a headline into a checkable claim',
      description:
        'A fixed order of questions that converts a compressed claim into a statement you can verify or reject from the source.',
      steps: [
        'Write the claim as a sentence with no adjectives',
        'State who was studied, including sample size and how they were selected',
        'State what measure changed and by how much',
        'State the comparison condition and whether it was active or a waitlist',
        'State when the measurement was taken relative to the intervention',
        'State whether the claim is about a group average or about individuals, and mark which parts the source does not supply',
      ],
    },
  },
};
