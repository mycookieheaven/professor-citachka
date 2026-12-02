import type {LessonExpansion} from '../lesson-expansion';

export const subject = 'finance';

/**
 * Lessons 01 to 20, the original personal-finance level. Each expansion is built on
 * the claim the short lesson already made, so the lesson keeps its own argument and
 * gains the teaching around it. Readings point at free university textbooks, and the
 * note says what to read and what the lesson adds beyond it. Nothing here is
 * investment advice.
 */
export const expansions: Record<string, LessonExpansion> = {
  '01': {
    explanation:
      'Cash flow is the record of money actually arriving in and leaving an account over a stated period, kept in the order it happened rather than the order it was planned. It differs from income in a way that matters: income is what a period is expected to bring, while cash flow is what the account received and paid on specific dates. A monthly total can look healthy and still be useless as a guide to whether a payment will clear, because a total erases the dates that decide it. Rent, a card minimum and a subscription each fall due on their own day; a paycheck lands on another. Between the first payment and the paycheck the balance can be negative even when the month ends positive. This is why a cash flow record keeps three things per entry: the amount, the direction, and the date. Direction matters because a deposit and a withdrawal of the same size have opposite consequences for what is available to spend. Once the record carries dates, the question stops being whether the month worked out and becomes whether each obligation was covered when it was due.',
    example:
      'Suppose a paycheck of 1,400 arrives on the fifteenth and one of 1,400 arrives on the thirtieth. Rent of 1,600 is due on the first, a card minimum of 150 on the fifth, and utilities of 120 on the tenth. The month receives 2,800 and pays 1,870, so it ends with 930 more than it started. A totals-only view therefore reads as comfortable. The dated view reads differently. On the first the account must cover 1,600 before either paycheck has arrived, then 150, then 120, all from money carried over from the previous month. If the account held 900 on the last day of the prior month, the rent payment on the first is 700 short even though the month as a whole is clearly in surplus. The surplus belongs to the second half of the month; the obligation belongs to the first. That gap is the whole point of tracking timing, and it is invisible in any figure that reports only monthly income and monthly expense.',
    depth: {
      definitions:
        'Cash flow is the dated movement of money into and out of an account. A balance is what remains at one instant. Income is what a period is expected to earn, and expenditure is what it is expected to spend. Liquidity is the availability of money at the moment a payment falls due. A timing gap is a shortfall caused by the order of dates rather than by the size of the totals.',
      mechanism:
        'Payments and receipts are fixed to calendar dates by contracts, payroll cycles and billing cycles, and those cycles do not line up. A monthly salary arrives on one date while rent, utilities and card payments are spread across others. The account therefore experiences a sequence of balances through the month, and the lowest point in that sequence decides whether everything clears. Because a total sums across the sequence, it cannot report the lowest point. Two months with identical totals can have entirely different minimum balances, which is why the same income can feel stable in one month and tight in another.',
      secondExample:
        'Consider two people with the same monthly income and the same monthly expenses. The first is paid on the first and pays rent on the second. The second is paid on the fifteenth and pays rent on the first. Both report the same surplus for the year, and the first never thinks about timing at all, because receipts precede obligations. The second must carry enough money across the month boundary to cover rent before being paid. If the second person keeps no buffer, the rent payment fails, and a returned payment usually adds a fee and a mark that raises the cost of the next obligation. The difference between them is not discipline or income; it is the relative position of two dates.',
      mistake:
        'The common error is to treat a positive monthly total as proof that obligations will be met, and to conclude that a budget is adequate because income exceeds expenses. Totals answer whether a period was profitable; they do not answer whether a payment cleared. A second error is to average irregular receipts, such as freelance work or seasonal pay, into a smooth monthly figure and then plan payments against the average, when the actual date of receipt is what the account experiences.',
      application:
        'Write down every recurring obligation with its exact due date and every expected receipt with its expected date for one month. Running a balance forwards from today through those dates in order, note the lowest point. If that point is below zero, the shortfall is a timing problem and the fixes are ordering ones: move a due date, split a payment, or hold a buffer sized to the deepest gap. Record actual entries in date order for a month afterwards and compare the real low point with the predicted one. The comparison is what makes the next prediction trustworthy.',
      summary:
        'A cash flow record keeps amounts, direction and dates, because the lowest balance in the month decides what clears, and a total cannot report it.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 1.1 What Is Finance?',
        url: 'https://openstax.org/books/principles-finance/pages/1-1-what-is-finance',
        note: 'Read 1.1 for the distinction between the flow of funds over a period and the stock of value at a moment, which is the same distinction this lesson applies to a household account. This lesson adds the dated minimum-balance test and the worked rent-before-paycheck case; the chapter supplies the vocabulary the rest of the course relies on.',
      },
    ],
    visual: {
      title: 'Trace one month as dated entries and find the lowest balance',
      description:
        'A labelled sequence of the steps that turn a list of amounts into a dated cash flow forecast. Read in order; no information depends on colour.',
      steps: [
        'Start from the balance in the account today',
        'List every obligation with its exact due date, not just its amount',
        'List every expected receipt with its expected date',
        'Walk the dates forwards and subtract or add each entry as it occurs',
        'Record the lowest balance the walk reaches',
        'Compare that low point with zero: a shortfall is a timing gap, not a budget failure',
      ],
    },
  },
};
