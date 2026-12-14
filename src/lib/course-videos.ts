/**
 * Optional video for lessons where watching the motion teaches something the text cannot.
 *
 * Deliberately sparse. A video is added only when the lesson describes a procedure, a
 * physical transformation or a mechanism whose value is in seeing it happen: a flame
 * colour, an electrode, a titration curve forming, a chromatogram running, a decay
 * scheme, a membrane potential, a survival curve being read. Lessons whose content is
 * argument, arithmetic or interpretation get no video, because a talking head adds
 * nothing to a definition and would only pad the page.
 *
 * Every entry was checked against YouTube's oEmbed endpoint before being written here:
 * HTTP 200, author and title returned. Candidate IDs that returned 404 were discarded
 * rather than guessed at. Embeds use youtube-nocookie.com, so nothing is set on a
 * reader's device until they press play.
 */
export type LessonVideo = {
  /** The eleven character YouTube id. */
  id: string;
  /** A short label written for this course, not a copy of the uploaded title. */
  title: string;
  /** Who made it, so the reader can weigh the source. */
  channel: string;
  /** What to watch for, and why it is worth the minutes. */
  note: string;
};

export const lessonVideos: Record<string, LessonVideo[]> = {
  'chemistry/01': [
    {
      id: 'cBGTskrLn18',
      title: 'Flame tests of the metals, filmed in a lecture theatre',
      channel: 'Harvard Natural Sciences Lecture Demonstrations',
      note: 'Watch the colours appear one metal at a time. Each colour is an electron falling back to a lower energy level, which is the same physics that gives every element its own lines in a spectrum. This is why the periodic table can be read from light.',
    },
  ],
  'chemistry/32': [
    {
      id: 'inXgVjz1BDQ',
      title: 'Galvanic cells, with the electron path drawn out',
      channel: 'Khan Academy',
      note: 'Watch where the oxidation and reduction happen and why the electrons have to travel through the wire rather than meeting inside one beaker. Seeing the two half cells separated is the point that makes a cell voltage, rather than a reaction, the thing you measure.',
    },
  ],
  'chemistry/33': [
    {
      id: 'd1XTOsnNlgg',
      title: 'Titration curves built point by point',
      channel: 'Khan Academy Organic Chemistry',
      note: 'The curve only makes sense once you see it accumulate. Watch the shape near the equivalence point, where a small addition of base moves the pH a long way, and connect that to why one drop near the end changes the answer.',
    },
  ],
  'chemistry/34': [
    {
      id: 'xHQM4BbR040',
      title: 'Using a spectrophotometer on a real sample',
      channel: 'BioNetwork',
      note: 'Watch the cuvette handling, the blank, and the wavelength setting. The parts that ruin a measurement are the parts in the hands: fingerprints, bubbles and a blank that was read at the wrong moment.',
    },
  ],
  'chemistry/35': [
    {
      id: 'ZCzgQXGz9Tg',
      title: 'Paper chromatography, with the solvent front marked',
      channel: 'Lab Hamster',
      note: 'Watch the solvent front rise and the spots separate. The distance each spot travels relative to the front is the retention factor, which is the partition idea in this lesson made visible in about four minutes.',
    },
  ],
  'chemistry/78': [
    {
      id: 'KWAsz59F8gA',
      title: 'Radioactivity and the three decay modes',
      channel: 'CrashCourse',
      note: 'Watch the alpha, beta and gamma emissions drawn out. The difference in what each particle is, and therefore what stops it, is the whole reason one isotope is used for imaging and another for therapy.',
    },
  ],
  'statistics/16': [
    {
      id: 'vemZtEM63GY',
      title: 'What a p value is, and what it is not',
      channel: 'StatQuest with Josh Starmer',
      note: 'Watch the simulation of samples drawn from a known distribution. Seeing how often a result at least this extreme appears by chance is the cleanest cure for reading a p value as the probability that your hypothesis is wrong.',
    },
  ],
  'statistics/30': [
    {
      id: '4jRBRDbJemM',
      title: 'ROC curves and area under the curve',
      channel: 'StatQuest with Josh Starmer',
      note: 'Watch the threshold move and the point travel. This is the trade off in this lesson made mechanical: you cannot improve sensitivity without paying in specificity, and the curve is simply every threshold plotted at once.',
    },
  ],
  'statistics/36': [
    {
      id: 'lxoWsVco_iM',
      title: 'Kaplan-Meier curves and the log rank test',
      channel: 'zedstatistics',
      note: 'Watch the steps fall and the risk set shrink. Seeing censored subjects leave the denominator is what makes the handling of follow up time concrete rather than a rule to memorise.',
    },
  ],
  'statistics/54': [
    {
      id: 'R13BD8qKeTg',
      title: 'The base rate problem, demonstrated',
      channel: 'Veritasium',
      note: 'Watch the same evidence produce wildly different conclusions depending on the starting frequency. That is the prior, and it is why a good test in a low prevalence population produces so many false alarms.',
    },
  ],
  'statistics/72': [
    {
      id: 'ARfXDSkQf1Y',
      title: 'Odds, log odds and why the ratio is not a risk',
      channel: 'StatQuest with Josh Starmer',
      note: 'Watch odds grow faster than probability as the probability rises. That divergence is the reason an odds ratio of two is not a doubling of risk once the outcome is common.',
    },
  ],
  'statistics/74': [
    {
      id: 'vP06aMoz4v8',
      title: 'Sensitivity and specificity worked through a confusion matrix',
      channel: 'StatQuest with Josh Starmer',
      note: 'Watch the four cells fill in. Once sensitivity belongs to a column and predictive value to a row, the reason one changes with prevalence and the other does not becomes obvious.',
    },
  ],
  'neuroscience/04': [
    {
      id: 'MZz4OUOyFvg',
      title: 'The action potential, mechanism by mechanism',
      channel: 'khanacademymedicine',
      note: 'Watch the channels open in sequence and the membrane potential trace draw itself. The shape of that trace is a consequence of which channels are open when, which is exactly the causal story the text can only describe.',
    },
  ],
  'neuroscience/43': [
    {
      id: 'ouv-J_iYYG0',
      title: 'A lecture on reward prediction error from the researcher who defined it',
      channel: 'Cambridge Philosophical Society',
      note: 'Wolfram Schultz describes the experiments in which dopamine neurons fired to the unexpected reward rather than to the reward itself. Hearing the original result from its author is a better use of an hour than any summary, including mine.',
    },
  ],
  'chemistry/82': [
    {
      id: '7u2MkbsE_dw',
      title: 'Steady state and the Michaelis and Menten equation',
      channel: 'khanacademymedicine',
      note: 'Watch the steady state assumption being set up, because that assumption is what turns a mechanism into an equation you can fit. The half saturation constant means nothing without it, and this is the clearest short derivation available.',
    },
  ],
  'chemistry/84': [
    {
      id: 'NMeIyioVDUw',
      title: 'Metabolic acidosis, with the anion gap worked through',
      channel: 'MedCram - Medical Lectures Explained CLEARLY',
      note: 'Watch the cases go from a bicarbonate to a gap to a cause list. The calculation is a localising test, and seeing it used on real patterns is what makes it stick better than the formula alone.',
    },
  ],
  'statistics/81': [
    {
      id: 'KNPYUVmY3NM',
      title: 'Causal inference before statistics',
      channel: 'Richard McElreath',
      note: 'McElreath wrote Statistical Rethinking, and his argument here is exactly this lesson: the causal question comes first and the statistics serves it. Watch for the distinction between what you can observe and what you are asking about.',
    },
  ],
  'adhd-autism/14': [
    {
      id: 'NUQu-OPrzUc',
      title: 'Barkley on the executive and motivational account of ADHD',
      channel: 'UNC Learning Center',
      note: 'A lecture from the researcher whose model shaped the field. Watch the part on time and delayed consequences, then notice that he describes motivation and self regulation rather than a lack of attention. Long, so use the chapters.',
    },
  ],
  'adhd-autism/16': [
    {
      id: '3-zq8r-igAo',
      title: 'Damian Milton on the double empathy problem',
      channel: 'Studio 3',
      note: 'Milton developed the idea, and here he explains it without the simplification that often arrives second hand. Watch for the claim that misunderstanding is mutual, which is exactly the argument the lesson makes.',
    },
  ],
};
