import type {ProfessorTip} from '../lesson-extras';

/**
 * Professor Citachka notes for Finance.
 *
 * Keyed by lesson id alone, because the subject is the file. One entry per lesson,
 * written against that lesson's own rule, worked example, distractor and correction
 * rather than in general terms, so a note can only be true of the lesson it sits in.
 */
export const subject = 'finance';

export const tips: Record<string, ProfessorTip[]> = {
  '01': [
    {
      kind: 'key',
      text: 'A budget is a claim about the future, not a record of the past. The moment you write a number down you have made a prediction, and the only useful question is what would have to be true for it to hold.',
    },
    {
      kind: 'relevance',
      text: 'Nearly every financial argument you will have, with a partner, a landlord or a bank, is really about whose forecast is being trusted. Being able to say which assumption you are disputing puts you in a much stronger position than saying the number feels wrong.',
    },
    {
      kind: 'warning',
      text: 'A budget that balances only because one line is optimistic is not a balanced budget. It is a plan with a hidden loan in it, and the loan is taken from next month.',
    },
  ],
  '02': [
    {
      kind: 'key',
      text: 'Money you can spend, money you have promised, and money you owe are three different quantities. Confusing the first with the second is how people feel solvent right up to the moment they are not.',
    },
    {
      kind: 'fun',
      text: 'The word budget comes from the Old French bougette, a small leather bag. The mental image is worth keeping: a purse has a shape, and it does not stretch because you would like it to.',
    },
    {
      kind: 'relevance',
      text: 'This distinction is the same one a business calls cash flow versus profit. An individual and a company can both be profitable on paper and unable to pay for anything, for exactly the same reason.',
    },
  ],
  '31': [
    {
      kind: 'key',
      text: 'Doubling time is set by the rate alone, not by the amount you start with. A 500 dollar balance and a 500,000 dollar balance both take about twelve years to double at 6%, which is why the shortcut is worth keeping in your head.',
    },
    {
      kind: 'fun',
      text: 'The Rule of 72 works because the natural logarithm of two is roughly 0.693, so rate times doubling time comes to about 69.3. We use 72 because it divides evenly by 2, 3, 4, 6, 8, 9 and 12, and a rule you can do in your head beats a more precise one you cannot.',
    },
    {
      kind: 'relevance',
      text: 'Every long projection you are ever shown, from a pension statement to a fund factsheet, rests on a compounding convention that is often left unstated. Asking which convention produced a figure is the whole difference between reading a projection and believing one.',
    },
    {
      kind: 'warning',
      text: 'Compounding more often is not a higher rate. The same stated 6% applied monthly credits interest on a slightly larger base each time, so a nominal 6% compounded monthly is an effective 6.17% a year. Never compare two quoted rates without their conventions.',
    },
  ],
};
