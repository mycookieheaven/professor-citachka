import type {LessonExpansion} from '../lesson-expansion';

export const subject = 'finance';

/**
 * Lessons 02 to 20, the remainder of the original personal-finance level. Each
 * expansion keeps the claim the short lesson already made and builds the teaching
 * around it: what the terms mean, how the mechanism works, a second worked case,
 * the error the claim warns against, and what a household can do this month. The
 * readings are free pages that answer the same question, and the note says which
 * part to read. Every figure is recomputed and labelled with its assumption. Nothing
 * here is investment, tax, legal or insurance advice.
 */
export const expansions: Record<string, LessonExpansion> = {
  '02': {
    explanation:
      'A budget is a record of priorities made under constraint, not a statement about the moral worth of the person who keeps it. Essential obligations are the ones whose nonpayment produces a consequence that cannot be undone by paying later: loss of housing, a shutoff notice, a missed medicine, a vehicle that cannot reach work, a minimum payment that triggers a fee and a mark on a record. Flexible spending is the part that can be reduced this month without a consequence that outlives the month. Goals are the amounts set aside for something later, and they compete directly with both other groups. The judgement is not about the name of a category but about the role an expense plays and what happens if it is not paid. Circumstances differ, and they differ for defensible reasons: a household in a place without reliable transit may need a car to hold a job, while a household near a bus line may not. Treating every household as if it had identical needs produces budgets that either shame people or mislead them, and neither outcome helps anyone pay rent.',
    example:
      'Two households each receive 4,200 a month and each pays rent, buys food, and keeps the lights on. The first pays rent of 1,450, a transit pass of 90, groceries of 520, medicine of 60, utilities of 180, and a minimum debt payment of 120, so its essential commitments total 2,420 and 1,780 remains for flexible spending and goals. The second pays rent of 1,300, but it needs a car for work, so a loan payment of 310 plus fuel and insurance of 190 come to 500 for transport; groceries are 560, utilities 170, and it carries no debt payment. Its essential total is 2,530, which leaves 1,670. The second household commits 110 more to essentials than the first, not because it is less careful, but because its transport obligation is larger while its rent is smaller. A rule that classified the car payment as a luxury would produce a budget this household could not actually follow, and a budget that cannot be followed stops being used within a month or two.',
    depth: {
      definitions:
        'An essential obligation is a commitment whose nonpayment produces an immediate and hard to reverse consequence for the household. Flexible spending is spending that can be lowered in the current period without such a consequence. A goal is a future use of money that requires current setting aside. A priority is a rank order among claims on the same income. Circumstances are the concrete conditions of a household: location, health, dependants, work, and transport. A constraint is a limit the household cannot change within the period being planned.',
      mechanism:
        'Priority follows consequences and their timing. Some obligations fail immediately and visibly, such as rent or a card minimum that adds a fee the moment it is missed. Others fail slowly and invisibly, which is exactly why they are easy to defer: a skipped maintenance item becomes a larger repair, and a lapsed premium leaves a household exposed at the moment it can least afford to be. Ranking by consequence therefore asks two questions of every line, what happens if this is not paid this month, and how hard would that outcome be to reverse later. Irreversibility rather than size is what separates an essential obligation from a large flexible one.',
      secondExample:
        'Childcare is the clearest case where a category label misleads. Suppose one parent earns 1,900 a month and childcare costs 900. If the childcare is dropped to save money, the saving is not 900, because the job cannot be held without it: the household loses 1,900 of income and keeps 900, so its position worsens by 1,000 a month. Read backwards, that 900 is among the most essential lines in the budget even though an outside observer would list it as discretionary. The same test applies to a work phone, a uniform, or a professional licence. None of them is enjoyable, and all of them fund the income that pays for everything else.',
      mistake:
        'The recurring error is to rank by the reputation of a category rather than by the consequence of missing it. That produces two failures at once. It protects a large flexible expense because it is familiar and familiar things feel necessary, and it attacks a small essential one because it looks optional from outside. A second error is to treat an essential classification as permanent, when a car can become unnecessary after a move and childcare ends when a child starts school. A budget that never reopens its classification drifts away from the household it was written for, and the drift is invisible until a crisis exposes it.',
      application:
        'List every commitment for one month with the amount, the due date, and one sentence on the consequence of missing it. Sort the list by how hard the consequence is to reverse rather than by the size of the amount. The lines that survive at the top are the floor the household must cover before anything else, and the rest compete for what remains. Then test the list: for the three largest flexible items, write down what would actually change if they were halved this month. If the answer is nothing that outlasts the month, they are genuinely flexible and the household has room to move.',
      summary:
        'Priority is judged by the consequence of nonpayment in this household rather than by the reputation of a spending category, because context decides what is essential.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: Unexpected job loss',
        url: 'https://www.consumerfinance.gov/consumer-tools/unexpected-job-loss/',
        note: 'Read the sections on getting a handle on bills and on watching spending. They show the order in which obligations are dealt with once income stops, which is the same consequence test this lesson applies before a crisis rather than during one.',
      },
    ],
    visual: {
      title: 'Sort one month of commitments by consequence',
      description:
        'A text sequence for turning a flat list of expenses into a ranked floor, using only the amount, the date, and the consequence of missing the payment.',
      steps: [
        'Start from the balance available today rather than from the monthly total',
        'Write every commitment with its exact due date and its amount',
        'Beside each line, write what happens if it is not paid this month',
        'Mark each consequence as easy or hard to reverse later',
        'Move the hard to reverse lines to the top: that is the floor',
        'Test three flexible lines by asking what changes if they are halved',
      ],
    },
  },
  '03': {
    explanation:
      'A fixed cost is one that stays roughly the same within a relevant period regardless of how much the household uses; a variable cost changes with use, season, or circumstance. Neither label says anything on its own about whether the expense is necessary or whether it can be changed, because stability and necessity are separate dimensions and treating them as one produces two opposite mistakes. A subscription is fixed from month to month and can often be cancelled at will, so it is stable and changeable. Groceries are variable and remain necessary, so they are unstable and far from optional. The relevant period matters as much as the classification: rent is fixed for the term of a lease and variable over five years, because the lease ends and the household can move. A single bill can be both at once, with a standing connection charge plus a usage charge that moves with consumption. What the split is genuinely useful for is locating leverage: variability can be managed by changing habits this month, while fixed commitments change only through renegotiation, cancellation, or a renewal date.',
    example:
      'A household pays rent of 1,300, a loan payment of 320, insurance of 140, a streaming bundle of 45, and a connection charge of 18 on the electricity bill, so its fixed commitments are 1,823 a month. Groceries run at 480, electricity usage varies between 42 and 162 across the year, and fuel varies between 90 and 160. In the cheapest month the variable lines total 612 and the month costs 2,435; in the most expensive they total 802 and the month costs 2,625. The spread of 190 is entirely variable, which means it can be influenced by behaviour this month rather than by a decision at a renewal date. Cancelling the 45 bundle lowers the fixed side by 45, or 540 across a year if nothing replaces it, but nothing about that decision changes next month unless the household acts again. Notice that the electricity bill appears in both columns: 18 is fixed and the rest is not, which is why a single label per bill is usually wrong.',
    depth: {
      definitions:
        'A fixed cost is a cost that does not vary with usage inside a stated period. A variable cost changes with usage, price, or season. The relevant period is the window over which the classification is made, such as one month or one lease term. A committed cost is fixed and also costly to exit. A step cost jumps in blocks, as when an extra room has to be rented. An exit cost is the charge for ending a commitment early. A semi variable cost contains a fixed part and a usage part at the same time.',
      mechanism:
        'Contracts and usage produce the two behaviours. A lease, a loan agreement, or an annual subscription fixes an amount by promise, so the payment arrives whether or not the household uses the thing. Usage costs respond to quantity, so they move with weather, distance driven, and how many people eat at home. This is why the same household can change its variable spending overnight and cannot change its fixed spending without a negotiation or a renewal date. Step costs complicate the picture, because nothing changes until a threshold is crossed and then a whole block of cost appears, which is what makes a move or a new dependant so disruptive to a budget that looked stable.',
      secondExample:
        'A small business shows the same split with larger numbers. Rent of 2,000 a month is fixed and materials cost 6 per unit. At 100 units the business spends 2,600; at 300 units it spends 3,800. The rent did not move, so the average cost per unit fell from 26 to about 12.67 while the marginal cost of each extra unit stayed at 6. That fall is why volume matters to a business, and it is also why a household that pays a fixed rent and then adds a dependant sees average spending per person fall without feeling any richer. Average cost and the cost of the next unit are different measures, and only one of them responds to a decision at the margin.',
      mistake:
        'The common error is to read fixed as permanent and variable as optional. A fixed cost can be cancelled at a renewal or bought out of a contract, and a variable cost can be as necessary as rent, which is exactly the position of groceries and heating. A second error is to forget the relevant period and call rent variable because it could change next year. A third is to classify a whole bill when only part of it behaves one way, as with a utility that charges a standing fee plus usage. The test that avoids all three is to ask what would change if usage doubled this month and, separately, what it would take to end the commitment entirely.',
      application:
        'Write the month as two columns with an exit column beside them: the amount, whether it moves with use, and what it would take to stop it. Then run two small experiments. First, raise every usage number by a tenth and note which total moves and by how much. Second, take the three largest fixed lines and find the renewal date and the exit terms for each. The first experiment shows what behaviour can change this month, and the second shows what requires a decision and a date. A budget that records only totals hides both, and a household that knows only its fixed side tends to conclude that nothing can be done.',
      summary:
        'Fixed and variable describe stability within a period rather than necessity or permanence, so the split maps where a household can act quickly and where it must renegotiate.',
    },
    readings: [
      {
        title: 'Small Business Administration: Manage your finances',
        url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
        note: 'Read the cost benefit analysis section, which insists on separating recurring costs from one time costs before comparing a decision. The outdoor seating example prices the recurring permit apart from the one time furniture, which is the same fixed and variable split this lesson applies to a household.',
      },
    ],
    visual: {
      title: 'Split a bill into its fixed part and its usage part',
      description:
        'A text sequence for classifying a month of spending, including the bills that belong in both columns, and for finding which lines respond to behaviour and which need a negotiation.',
      steps: [
        'Write every monthly payment with its amount',
        'Mark each one as steady or moving with use',
        'Split bills that carry a standing charge and a usage charge',
        'Add the steady lines to get the fixed total',
        'Note the lowest and highest month for the moving lines',
        'Find the renewal date and exit terms for the three largest steady lines',
      ],
    },
  },
  '04': {
    explanation:
      'An emergency reserve is money set aside and kept accessible so that an unexpected cost or an interruption of income does not have to be funded by borrowing at the worst possible moment. Its size is a question about exposure rather than about virtue. The inputs are the essential monthly outflow, how variable the income is, how long replacing that income would take, what other support exists, and whether insurance already covers the large losses. A household with two stable salaries, shared housing costs, and health cover faces a different risk from a household with one variable income, dependants, and no cover, so no single number of months fits both. Copying a slogan produces either a target that cannot be reached or a buffer far too small for the exposure it was meant to absorb. The reserve is also not an investment: its job is availability on a specific day, so a form that fluctuates or that locks money away for a term defeats the purpose it was given. Once the reserve is spent it has to be rebuilt by a stated rule, or it quietly stops existing.',
    example:
      'A household lists its essential commitments at 2,850 a month: rent, utilities, food, transport for work, insurance premiums, and minimum debt payments. If both incomes are salaried and stable and the main large risks are covered, a two month reserve of 5,700 covers the plausible gap between a shock and the next pay cycle. If instead the income is variable, one earner supports two dependants, and replacing the income would take months, five months comes to 14,250. The difference between those targets is not discipline; it is the size of the exposure. Funding the smaller target by transferring 200 at the start of each month takes 29 transfers, since 28 transfers reach only 5,600. Raising the transfer to 350 reaches 5,700 in 17 months. The target and the monthly transfer are separate decisions, and only the second one is inside the control of the household.',
    depth: {
      definitions:
        'A reserve is money held for a purpose that is not yet known but is likely to arrive. Liquidity is the ability to turn a holding into spendable money quickly without a large loss of value. An income replacement horizon is the time needed to restore income after a job loss. An opportunity cost is what the reserve could have earned in another use. A replacement rate is the share of normal income that a benefit would cover. A reserve target is a stated amount or number of months, chosen from the exposure rather than from a slogan.',
      mechanism:
        'The reserve works by moving a cost across time. A shock that arrives in a month with no buffer has to be financed at once, usually by a card, a high cost short term loan, or a late fee, and each of those adds cost to a household already under strain. A buffer converts the same shock into an ordinary payment from money already saved. The economic reason households and firms hold cash is precautionary: some outflows are certain to occur but uncertain in date and size, and cash held against them avoids the forced sale of something else. The cost of holding it is the return given up, which is why the amount should follow the exposure rather than a preference for feeling safe.',
      secondExample:
        'Two households have the same 2,850 of essential outflow. The first has one earner in a permanent position, health cover through the job, and relatives who would help at short notice, so a reserve of one to two months leaves it a plausible path through most shocks and every further month saved costs it the return on that money. The second has contract work that renews quarterly, no cover for a health event, and no family support within reach, so the same two month target leaves it exposed to a gap it would have to fund at a high rate. The first household is not careless. The point is that one number can be prudent for one exposure and inadequate for another, which is why the target is written down beside its reasons.',
      mistake:
        'Three errors recur. The first is to adopt a universal number of months without examining the exposure, which is a slogan rather than a plan. The second is to place the reserve in something that can fall just when the money is needed, so the buffer becomes a second source of risk. The third is to count a credit limit as a reserve, when a limit is revocable, carries a cost, and tends to be reduced in exactly the conditions that make a household draw on one. A related slip is to spend the reserve on a planned expense without recording the decision, so the gap is discovered only when a real shock arrives.',
      application:
        'Compute the essential monthly outflow from dated commitments rather than from total spending. Then write three scenarios: income stops for two months, a single large repair arrives, and both happen in the same quarter. For each, note how the cost would be funded today. The smallest reserve that keeps all three out of borrowing is the target, and it belongs in an accessible account with a stated rebuild rule, such as a fixed transfer that resumes the month after any use. Review the target when the type of income changes, when dependants change, or when a large obligation ends, because those events move the exposure rather than the feeling of safety.',
      summary:
        'A reserve is sized by the exposure a household actually faces, kept where the money is available on the day it is needed, and rebuilt by a rule after it is used.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 19.3 Cash Management',
        url: 'https://openstax.org/books/principles-finance/pages/19-3-cash-management',
        note: 'Read the section on the motivations for holding cash, especially the precautionary motive. Balances are held against unexpected events rather than invested, which is the same reasoning that sets the size of a household reserve, and the page supplies the vocabulary this lesson relies on.',
      },
    ],
    visual: {
      title: 'Size a reserve from dated obligations and income risk',
      description:
        'A text sequence that turns a list of essential commitments and an income assessment into a target amount, a funding rate, and a rebuild rule.',
      steps: [
        'Add the essential monthly commitments with their dates',
        'Describe the income: how stable, how replaceable, how many depend on it',
        'List the large losses already covered by insurance',
        'Choose a number of months that matches that exposure',
        'Divide the target by the amount available to transfer each month',
        'Write the rule for what counts as an emergency and how the reserve is rebuilt',
      ],
    },
  },
  '05': {
    explanation:
      'An account is a contract, and its usefulness depends on four things at once: how easily the money can be reached, what it costs to hold and use, what protection applies if something goes wrong, and what conditions attach to the headline offer. Marketing describes first impressions and the contract carries the rest. A monthly fee waived only while a minimum balance is maintained is not the same product as an account with no minimum, and for a household that keeps a low balance the two can cost exactly the same. Access matters more than it seems: an account with no branch network and no free cash access charges at each withdrawal, and a household that deals in cash pays that charge repeatedly. Protection matters too, because deposit insurance has a limit with a per depositor, per institution structure, and because the process for disputing an unauthorised transaction depends on the account type and on how quickly it is reported. The names of accounts also differ between institutions and between jurisdictions, so the label on a product says much less than the fee schedule and the deposit agreement do.',
    example:
      'One institution advertises an account with no monthly fee, subject to a minimum daily balance of 1,500. Another advertises a simple account that charges 12 a month with no minimum. A household that keeps an average of 900 in the account pays 12 a month under the first offer as well, because it fails the condition, so both accounts cost 144 a year and the free label describes nothing. If the same household can hold 2,000 instead, the first account costs nothing and the second still costs 144, which is the whole difference for the year. Cash access changes the comparison again: three withdrawals at 34 each add 102, which is more than two thirds of the annual figure the household was comparing. The advertised fee was never the whole cost, and at a low balance it was not even the decisive part.',
    depth: {
      definitions:
        'A fee schedule is the document listing what an institution charges and on what trigger. A minimum balance condition requires a stated amount to stay in the account for a waiver to apply. An overdraft is a payment made with insufficient funds and is usually charged. Deposit insurance protects deposits up to a stated limit per depositor, institution, and ownership category. Error resolution is the process for disputing an unauthorised or incorrect transaction. An account agreement is the contract governing the relationship, and it can be changed with notice.',
      mechanism:
        'A headline fee is a statement about one case, and the account agreement defines which case applies to a particular household. Conditions convert prices: a waiver that depends on a balance turns the fee into a function of how much money is left idle, and a condition that depends on direct deposit ties the price to employment. Institutions set those conditions because balances and deposit relationships are worth money to them, which is why the cheapest offer usually requires something that costs the household in another way, such as keeping a buffer that could otherwise fund a reserve. Adding the per use charges to the monthly charge and multiplying by twelve is what turns a set of conditions into a yearly number that can be compared.',
      secondExample:
        'Consider an account with no monthly fee and no minimum, but no branch network and a charge for each cash withdrawal at another bank machine. A household that withdraws cash four times a month at 3 each pays 144 a year, exactly the annual cost of the 12 a month account it rejected. A household that withdraws cash twice a year pays 6. The product is identical and the ranking reverses, which is why the comparison has to be built from the behaviour of the household rather than from the fee schedule alone. The same logic applies to a savings account whose introductory rate ends after a few months, and to a young person account whose conditions end on a birthday.',
      mistake:
        'The frequent error is to compare the advertised headline and stop there, which is how a conditional waiver becomes an unconditional cost. A second is to assume that accounts sharing a name at different institutions behave the same way, when fees, access, and protection rules are set by the actual contract and the jurisdiction. A third is to ignore what the balance requirement costs, since money held to satisfy a minimum cannot sit in a reserve or pay down a debt, so the true price of a waived fee can exceed the fee it avoids. All three are diagnosed by writing the conditions beside the price and computing the annual cost at the balance the household actually keeps.',
      application:
        'Take the statements from the last three months and record the average balance, the number of cash withdrawals, the number of overdrafts, and the total of every charge. Then price two or three real alternatives using the same four numbers and multiply the monthly result by twelve. Read the fee schedule and the conditions in the deposit agreement for each, and check the protection terms, including the insurance limit and the dispute process. Choose on the yearly total rather than the headline, and keep a copy of the schedule from the day the account is opened so that a later change can be compared against what was agreed.',
      summary:
        'An account is judged by access, cost, protection, and the conditions attached to its offer, and the honest comparison is the annual cost at the balance a household actually keeps.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: A free checking account that turned out to have fees',
        url: 'https://www.consumerfinance.gov/ask-cfpb/i-opened-a-free-checking-account-but-there-are-fees-charged-on-my-account-can-my-bankcredit-union-do-that-en-961/',
        note: 'Read the answer about an account advertised as free that began producing charges. It explains that a fee free claim is a conditional statement and that the account agreement and fee schedule decide the outcome, which is exactly the check this lesson asks for.',
      },
    ],
    visual: {
      title: 'Price two accounts at the balance you actually hold',
      description:
        'A text sequence that converts two sets of account conditions into comparable annual costs using the household own behaviour rather than the advertising.',
      steps: [
        'Find the average balance from the last three statements',
        'Write the monthly fee and every condition attached to waiving it',
        'Count cash withdrawals, overdrafts, and transfer charges',
        'Price each account at the real balance and real usage',
        'Multiply by twelve to get the yearly cost of each',
        'Read the protection terms and the process for disputing a transaction',
      ],
    },
  },
  '06': {
    explanation:
      'Simple interest is calculated only on the original principal in every period, so each period adds the same amount. Compound interest is calculated on the principal plus the interest already credited, so each period adds a little more than the one before. The difference between the two is not a feature of the account name; it is the result of whether interest stays in the balance that earns. Three variables decide the size of the effect: the rate, how often interest is credited, and how long the money stays. Frequency has a real but modest effect at ordinary rates, while duration has a large one, because the extra amount from each period is itself earning in the periods that follow. The same mechanism works in reverse for a borrower, where interest added to a balance becomes part of the amount that later charges interest. Effective annual rates exist because a stated rate credited more than once a year does not equal the growth over the year, so two offers have to be converted to the same convention before they can be compared.',
    example:
      'Place 2,000 in an account that pays 5 percent a year. Under simple interest each of three years adds 100, so the balance reaches 2,300 and the total interest is 300. Under interest credited once a year and left in the account, the first year adds 100 and brings the balance to 2,100; the second adds 105 because the base is now larger; the third adds 110.25. The balance reaches 2,315.25 and the interest is 315.25, which is 15.25 more than the simple case. Nothing about the stated rate changed, and the extra 15.25 came entirely from applying the same 5 percent to a base that included earlier interest. Move the horizon out and the same effect grows: at 4 percent over ten years on 10,000, taking the 400 of interest out each year produces 4,000 of interest and a balance of 10,000, while leaving it in produces 4,802.44 of interest and a balance of 14,802.44.',
    depth: {
      definitions:
        'Principal is the amount on which interest is calculated. Simple interest applies the rate to principal only. Compound interest applies the rate to principal plus previously credited interest. The compounding period is the interval between credits. Interest on interest is the part of a later credit that arises from earlier credits rather than from principal. The effective annual rate converts a stated rate and a compounding convention into one comparable yearly figure.',
      mechanism:
        'Compounding is repeated multiplication. Each period multiplies the balance by one plus the periodic rate, so the base of the next multiplication is larger whenever the previous credit stayed in place, while simple interest is repeated addition to a fixed base. The gap widens with time because it is a product rather than a sum: at 5 percent the difference after three years is 15.25 on 2,000, and after twenty years the same rate produces 5,306.60 against 4,000 on a simple basis. Raising the frequency of credit lifts the effective rate by a smaller amount, because each additional credit applies to a base that has grown only slightly during a shorter interval.',
      secondExample:
        'The same arithmetic works against a borrower. A card balance of 2,000 at a stated 18 percent a year, with interest added monthly and no payments made, becomes 2,000 times 1.015 to the twelfth power after one year, or 2,391.24. The stated rate was 18 percent and the growth over the year was 19.56 percent, and the 391.24 of added balance is interest that will itself be charged in the following year. The mechanism that makes a savings schedule grow makes an unpaid balance grow faster than the stated rate suggests, which is why a minimum payment that covers little more than the monthly interest can leave a balance almost unchanged for years.',
      mistake:
        'The most common error is to believe that compounding is created by what the account is called. Renaming an account, or moving it to another institution, changes nothing unless the terms credit interest to a balance that includes earlier interest. A second error is to withdraw each interest payment and then describe the result as compounded, when the withdrawal removes the base that would have produced the next increase. A third is to compare a stated rate credited monthly with one credited annually without converting both to the same convention, which makes the offers appear further apart or closer together than they are. Writing the balance at the start of each period and the credit added to it diagnoses all three.',
      application:
        'For any account holding, write the rate, the compounding convention, the horizon, and what happens to interest that is credited. Compute the forward balance with one multiplication per period rather than with a single annual step, so that the growth is visible. Then ask the reverse question for a debt: if the balance is left unpaid, how much does it grow in a year under the stated convention. Keep the two answers side by side, because the same mechanism is a benefit in one case and a cost in the other, and a household that understands the first is in a position to recognise the second.',
      summary:
        'Compounding happens when interest stays in the base that earns it, so the account name is irrelevant while the rate, the frequency, and the time decide the result.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: How does compound interest work',
        url: 'https://www.consumerfinance.gov/ask-cfpb/how-does-compound-interest-work-en-1683/',
        note: 'Read the plain explanation of how interest is added to a balance so that later interest is calculated on a larger amount. The page states the mechanism this lesson makes explicit, and the worked figures here extend it to a comparison of simple interest, withdrawal, and debt.',
      },
    ],
    visual: {
      title: 'Follow one balance through three years of compounding',
      description:
        'A text sequence for making the growth visible period by period, and for checking whether a claim of compounding is supported by the terms of the account.',
      steps: [
        'Write the starting principal',
        'Find whether interest is credited on principal only or on the whole balance',
        'Compute the credit for the first period',
        'Add the credit to the balance before computing the next period',
        'Compare the total with the same rate applied to principal alone',
        'Check the stated rate against the growth over a full year',
      ],
    },
  },
  '07': {
    explanation:
      'The cost of borrowing is everything the contract requires the borrower to pay, which is interest plus the fees that are part of the deal, measured against the money actually received. A monthly payment is a convenient way to shop and a poor way to compare, because it can be lowered by extending the term, and every extra month adds interest. Two offers for the same amount can differ in the rate, the length, the fees, whether the fees are financed, and whether early repayment costs anything, and none of those differences appears in the installment. The comparison that answers the question is the total of all payments under each offer, together with the term over which they fall and the conditions attached to paying early. Disclosure rules require certain annualised measures, and the conventions behind them vary by product and by jurisdiction, so a stated rate should be read as one input rather than as the price itself. What the borrower obtains with a longer term is a smaller payment now in exchange for more total interest and a longer period of obligation.',
    example:
      'An offer of 12,000 at 7 percent over 36 months produces a payment of 370.53 and a total of 13,338.91. A second offer of 12,000 at 6 percent over 60 months, with a 300 fee added to the amount financed so that 12,300 is repaid, produces a payment of 237.79 and a total of 14,267.61. The second offer has both the lower rate and the lower payment, and it costs 928.70 more. The smaller payment is the visible gain and the extra two years of interest is the invisible cost. If the borrower can afford 370.53, the first offer clears the debt three years sooner and leaves 928.70 in the household. If a cash shortfall is the binding constraint, the second offer may still be the right choice, and it should be chosen for the cash flow reason rather than for the size of the payment.',
    depth: {
      definitions:
        'Interest is the price of using money for a period. A fee is a charge for arranging, servicing, or insuring a loan. The amount financed is what the borrower receives or owes after fees are added or deducted. The term is the length of the repayment period. Total cost of credit is the sum of all payments less the amount received. An annual percentage rate is a disclosure measure that folds certain charges into an annualised figure under rules that vary by product and jurisdiction. Amortisation is the schedule that splits each payment between interest and principal.',
      mechanism:
        'Interest is charged on the outstanding balance, so the amount of interest in each payment depends on how much principal remains. A longer term spreads repayment over more periods, which lowers the principal repaid in each one, keeps the balance higher for longer, and increases the interest paid across the life of the loan. That is the whole mechanism behind a payment that looks cheaper. Fees behave differently: they are charged once but they raise either the amount repaid or the amount paid up front, so they change the effective cost without appearing in the monthly figure at all. Combining the two into a total of payments answers a question the installment cannot, which is what the whole loan will have cost.',
      secondExample:
        'Two offers of 8,000 both at 9 percent, one over 24 months and one over 48 months, show the same effect with no fee to confuse it. The shorter schedule pays 365.51 a month and 8,772.24 in total; the longer one pays 199.13 a month and 9,558.24 in total. The rate is identical and the longer term costs 786.00 more. Now finance a 200 fee into the shorter offer, so that 8,200 is repaid, and its total rises to 8,991.34. That narrows the gap and shows how a fee can outweigh the interest saved, which is why the comparison has to be run on totals for each offer rather than assembled from separate judgements about rate and length.',
      mistake:
        'The error that costs the most is shopping on the installment, because it rewards exactly the terms that raise the total. A second is to ignore fees that are deducted from the amount received or added to the balance, which makes a comparison of stated rates describe two different transactions. A third is to accept a longer term for a lower payment without asking what will be done with the difference, when the same money applied to the shorter schedule would clear the debt sooner. A fourth is to overlook a prepayment penalty, which removes the option that could otherwise have made the longer term harmless. Writing the total, the term, the fees, and the early repayment terms beside each offer catches all four.',
      application:
        'For each offer, write the amount received, the term, every fee and whether it is financed, the payment, the total of payments, and the early repayment terms. Compute the difference in total cost and the difference in the monthly requirement, then state which one the household is actually constrained by. If the higher payment is affordable, the shorter schedule is cheaper by the difference in totals. If it is not, the longer schedule should be recorded as a decision about cash flow with the extra cost named, so that the choice is made with the price in view rather than through the payment alone.',
      summary:
        'Borrowing cost is every payment the contract requires measured against the money received, so a smaller installment can be the more expensive loan and the total, the term, and the fees decide.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: The difference between an interest rate and the APR',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loan-interest-rate-and-the-apr-en-733/',
        note: 'Read the answer that separates the interest rate from the annual percentage rate and explains which charges the wider measure includes. It is the disclosure side of the point this lesson makes, that the price of borrowing is more than the rate quoted.',
      },
      {
        title: 'Consumer Financial Protection Bureau: Comparing loan offers beyond the monthly payment',
        url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/',
        note: 'Read the list of items to compare besides the payment, which names the term, the total of payments, and the fees. It is a practical checklist for the total cost comparison worked out in this lesson.',
      },
    ],
    visual: {
      title: 'Compare two loans on totals rather than payments',
      description:
        'A text sequence for building a comparison from the amount received to the total repaid, including the fees and the early repayment conditions that the installment hides.',
      steps: [
        'Write the amount actually received after any fee is deducted',
        'Record the term in months and the stated rate',
        'Calculate the payment and multiply it by the number of months',
        'Add any fee that is paid separately',
        'Compare the totals, not the payments, across offers',
        'Read the terms for repaying early and for missing a payment',
      ],
    },
  },
  '08': {
    explanation:
      'A credit report is a record. It assembles information supplied by lenders and other furnishers about accounts, balances, payment history, inquiries, and collection or public items, and it is a factual history rather than a judgement. A credit score is a number produced by a model applied to information from a report, usually designed to estimate the chance that a borrower will fall behind on a new obligation. The two are related and not identical, which explains most of the confusion around them. Scores differ between models and between versions of the same model, so one report can produce different numbers for different lenders, and a lender may combine a score with income, existing obligations, and its own rules. A score is also narrow: it summarises selected credit information and says nothing about income stability, savings, or character, and describing a person as a number is a category mistake. Because the score is built from the report, an error in the record matters, and disputing inaccurate information addresses the cause rather than the symptom.',
    example:
      'A report shows a card with a limit of 4,000 and a balance of 3,600, which is a utilisation of 90 percent of that limit. Paying 2,400 brings the balance to 1,200, which is 30 percent. Nothing else in the report changed: the same accounts, the same payment history, the same age of the file. A model that weighs balances against limits will read the second report differently from the first, and a model that does not will read both the same way, which is why one person can see a large movement after an action that another model barely notices. Suppose instead that the report contains a collection item the household never owed. Correcting it changes the underlying record, and every model that reads that field responds, whereas paying down a balance changes one input that some models weight heavily and others do not.',
    depth: {
      definitions:
        'A credit report is a file of credit related information supplied by furnishers. A furnisher is an organisation that reports account information to a consumer reporting agency. A credit score is a number produced by a model applied to report data. A scoring model and its version define which fields are used and how they are weighted. Utilisation is the share of an available limit that is in use. A dispute is a request to correct information that is inaccurate, and an inquiry is a record that a report was requested.',
      mechanism:
        'The chain runs from behaviour to record to score. Lenders report accounts and payment history to agencies, agencies assemble files, and a model converts a file into a number using weights its developer chose for a stated purpose. Because every link is a simplification, two things follow. First, the same behaviour can produce different numbers under different models, so a score is a comparison tool for a lender rather than a verdict about a person. Second, the record is the part that can be inspected and corrected. A household that checks the report and disputes errors is working on the input that all models share, while a household that only watches the number is watching an output it cannot directly change.',
      secondExample:
        'Two applicants have the same score from the same model and different situations. The first has a long history, a small balance, and one recent inquiry for a car loan. The second has a shorter history, two recently opened accounts, and no inquiries. A lender that weighs length of history reads them differently from a lender that weighs recent account opening, so the same score can lead to different decisions and different prices. A third applicant has an error in the record, a closed account reported as open with a balance that was paid off. Until it is corrected every model that reads that field is working from a false input, and no amount of careful behaviour by that applicant changes the number.',
      mistake:
        'The serious error is to treat a score as a measure of personal worth or as a fixed destiny. A risk model has one narrow purpose and its output is a statement about a modelled probability, not about a person. A second error is to work only on the number and never on the report, which leaves errors in place and treats the symptom. A third is to assume that the score a household sees is the score a lender uses, when models, versions, and the data pulled at a moment all differ. A fourth is to take on new credit believing that more available credit always improves a file, when recent applications and opening dates can weigh in the other direction under some models.',
      application:
        'Obtain the reports from the official sources named by the consumer regulator rather than from a site that asks for payment, and read each one line by line against the records of the household. Dispute anything inaccurate in writing with the evidence attached, and keep a copy of the request. Then separate the two kinds of action available: correcting the record, which affects every model, and managing balances and new applications, which affects some models more than others. Ask any lender which model and version it used, because that answer explains differences the household cannot otherwise account for.',
      summary:
        'A report is a record and a score is one model reading of it, so the record is what can be inspected and corrected and the number measures modelled risk rather than the person.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: The difference between a credit report and a credit score',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-credit-report-and-a-credit-score-en-2069/',
        note: 'Read the comparison of the two, which keeps the record separate from the modelled number and notes that scoring models can differ. It is the distinction this lesson builds on, and it explains why the report is the part worth checking first.',
      },
      {
        title: 'Consumer Financial Protection Bureau: How to get a free copy of your credit reports',
        url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-a-free-copy-of-my-credit-reports-en-5/',
        note: 'Read where the reports can be obtained without paying and what the request involves. It supports the application step here, which starts from the record obtained through an official channel rather than from a service that charges for access.',
      },
    ],
    visual: {
      title: 'Separate the record from the model',
      description:
        'A text sequence for reading a credit file as data, identifying what can be corrected, and keeping the score in its proper place as one model output.',
      steps: [
        'Obtain the report through an official source',
        'Check every account for status, balance, and payment history',
        'Write down anything that is inaccurate or unfamiliar',
        'Dispute the inaccurate items in writing and keep the record',
        'Note the utilisation on each revolving account',
        'Ask which model and version any decision used',
      ],
    },
  },
  '09': {
    explanation:
      'Insurance exchanges a known premium for coverage of a loss that may or may not occur, and the contract decides what is actually covered. Four terms do most of that work. The premium is what the household pays whether or not a loss happens. The deductible is the first part of a covered loss the household absorbs. The limit is the most the insurer will pay. Exclusions and conditions define which events count, and they are where a broad product name fails: a policy sold as home cover may exclude the event that actually occurs, and a policy that covers water damage from a burst pipe may exclude water entering from outside. Coverage may also pay someone other than the policyholder, which is the case with mortgage insurance that protects the lender rather than the borrower. Reading a policy means reading what is excluded, what evidence is required after a loss, and what the household is still responsible for, because those three decide whether a claim results in money.',
    example:
      'A policy carries an annual premium of 780, a deductible of 1,200, and a limit of 25,000. A covered loss of 4,600 leaves the household paying the deductible and the insurer paying 3,400. A covered loss of 800 falls below the deductible, so the insurer pays nothing and the household pays the whole 800. A loss of any size caused by an excluded event pays nothing at all. Now suppose the household accepts a deductible of 2,500 in exchange for a premium of 610. It saves 170 a year, and in return its retained exposure on a covered loss rises by 1,300. That trades a certain 170 for a contingent 1,300, which is reasonable only if the household could produce 2,500 at short notice, so the deductible decision and the reserve decision are the same decision seen from two sides.',
    depth: {
      definitions:
        'A premium is the amount paid for coverage over a period. A deductible is the part of a covered loss the insured pays before the insurer pays. A limit is the maximum the insurer will pay for a covered loss. An exclusion is an event or cause the policy does not cover. A condition is a requirement the insured must meet, such as reporting a loss promptly. Coinsurance is a share of a covered loss the insured pays above the deductible. A beneficiary is the party the payment is made to, which may not be the policyholder.',
      mechanism:
        'Insurance works by pooling. Many policyholders pay premiums into a fund and the fund pays the few large losses, so a household converts an uncertain loss of a size it could not absorb into a certain cost it can budget for. The insurer prices the premium from the expected loss, its own expenses, and a margin, and it controls exposure with deductibles, limits, and exclusions. Those controls are not tricks: a deductible removes small claims that cost more to administer than to pay, and an exclusion removes a risk that cannot be measured or that would attract only the worst risks. The practical consequence is that insurance belongs on losses that would be unaffordable, while small certain costs are usually cheaper to absorb directly.',
      secondExample:
        'Mortgage insurance shows why the beneficiary matters. A borrower with a small down payment may be required to buy private mortgage insurance, and the borrower pays the premium. The coverage protects the lender against loss if the borrower stops paying. If the borrower defaults, the policy does not save the home and does not pay the borrower anything. The household has bought insurance in which it is the payer and not the payee, which can still be rational because the coverage is what made the loan available, but it is not protection for the household. Reading who is paid, rather than which category the product belongs to, is what makes the position clear.',
      mistake:
        'The common error is to assume that a product name establishes coverage, when the covered event, the exclusions, and the limit decide the claim. A second is to insure small certain costs while leaving a large unaffordable loss uncovered, which is the reverse of the purpose. A third is to choose the lowest premium without checking whether the deductible is an amount the household could produce at short notice, which converts a budget saving into a funding problem at the worst moment. A fourth is to let a policy lapse to save a small premium, so that the insured loss arrives during the gap. Writing the four numbers beside the policy and testing them against a plausible large loss addresses all four.',
      application:
        'List each policy with its premium, deductible, limit, and the exclusions that matter for the situation of the household, then test the largest plausible loss against the reserve and the policy together. If the deductible exceeds what the household could pay in a month, the coverage is partly theoretical and the reserve target should account for it. Read the claim conditions before a loss, because reporting deadlines and documentation requirements are what turn a covered event into a paid claim, and keep the documents where another member of the household could find them.',
      summary:
        'Insurance trades a premium for coverage of a specified loss, and the deductible, the limit, the exclusions, and the payee decide what is actually covered.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: What is private mortgage insurance',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-private-mortgage-insurance-en-122/',
        note: 'Read the explanation of private mortgage insurance, in which the borrower pays the premium and the lender receives the protection. It is the clearest example of why the beneficiary named in a policy matters more than the category the product is sold under.',
      },
    ],
    visual: {
      title: 'Test a policy against a plausible loss',
      description:
        'A text sequence for reading a policy as four numbers and a list of exclusions, and for checking that the amounts match what the household could actually pay.',
      steps: [
        'Write the annual premium and the period it covers',
        'Write the deductible and the maximum the insurer will pay',
        'List the exclusions that are plausible for this household',
        'Note who the payment is made to',
        'Apply a plausible large loss to the deductible and the limit',
        'Check the reporting deadline for making a claim',
      ],
    },
  },
  '10': {
    explanation:
      'A goal becomes actionable when it has a purpose, an amount, a date, and the constraints that apply to it. Without a date any amount is a wish, and without a purpose it is hard to know when the constraint binds. Those four elements then decide which tool is suitable, because the tool has to match two properties of the goal: how much liquidity it needs and how much loss it can absorb before the date arrives. Money required for a dated essential payment has almost no capacity for loss, since a fall in value would have to be recovered before that date and there may not be time. A discretionary goal many years away can accept variability, because a decline has years in which to reverse and the spending itself can often be postponed or resized. Choosing by recent return reverses this order, and the product with the best recent performance is often the one whose variability a near term goal cannot tolerate. The goal therefore comes before the investment.',
    example:
      'A household has a tuition installment of 3,600 due in twelve months and sets aside 300 a month, which equals the bill exactly at 300 times 12. Any decline in the amount set aside is a shortfall with no recovery period, so a holding that falls 5 percent after eight months leaves 180 less than the bill and four months to find it. The same household also saves for a discretionary goal of 30,000 in ten years, and 250 a month for 120 months reaches 30,000 with no return at all, so the plan does not depend on earning anything and a decline in year three is unpleasant rather than fatal because contributions continue for seven more years. Both goals are legitimate. The first cannot be funded with a holding that fluctuates and the second can, and neither conclusion came from a table of recent performance.',
    depth: {
      definitions:
        'A goal is a stated future use of money with a purpose and a date. The horizon is the time between today and the date the money is needed. Liquidity is the ability to convert a holding into spendable money quickly without a large loss. Capacity for loss is the ability to absorb a shortfall without failing the goal. Tolerance for loss is the willingness to accept a shortfall, which is a different question from capacity. A funding vehicle is the account or holding used to accumulate the money. Matching is aligning the vehicle to the horizon, the liquidity need, and the capacity for loss.',
      mechanism:
        'The horizon sets the recovery time available. A holding that can fall by a fifth needs a period in which to recover, and if the date arrives before the recovery the loss becomes a shortfall that no later gain repairs, because the money has already been spent. A short horizon therefore constrains variability while a long horizon allows it. The amount and the date together also set the required contribution, which is the part the household controls: dividing the amount by the number of months gives a floor, and the gap between that floor and what the household can afford is where the goal has to be resized rather than where a higher assumed return has to be found.',
      secondExample:
        'Move only the date and the picture changes. The same 3,600 due in twenty four months needs 150 a month instead of 300, and the smaller monthly requirement also means the household reaches the goal while keeping more of its income liquid for other obligations. Conversely, a 30,000 goal compressed into five years needs 500 a month with no return at all, which may be impossible on the current income, so the honest response is to extend the date, lower the amount, or label the goal as aspirational rather than to assume a return that closes the gap. A third option is to split one goal into a part needed early and a part needed late, and fund the two parts with holdings that match each date.',
      mistake:
        'The error that does real damage is choosing the holding first and the goal second, because the choice is then justified by recent performance and the horizon never enters the reasoning. A second error is to call an amount saved for a dated bill a long term investment. A third is to write a goal with no date, which makes every holding look suitable and removes the test that would have exposed a mismatch. A fourth is to assume a return in the arithmetic of a short horizon goal, so that the contributions fall short of the amount needed even if nothing goes wrong. Writing the purpose, amount, date, and constraint at the top of the page prevents all four, because the requirements are then stated before any product is discussed.',
      application:
        'For each goal write one sentence with the purpose, the amount, the date, and the constraint that could move either of the first two. Divide the amount by the number of months to find the required monthly contribution, and compare that with what the household can actually set aside. If the contribution is unaffordable, change the date or the amount rather than the assumed return. Then test the plan against a decline of a tenth in the value of whatever is held and check whether the date can still be met; if it cannot, the holding and the horizon are mismatched and the goal needs a holding with less variability.',
      summary:
        'A goal earns the name from a purpose, an amount, and a date, and those three decide how much liquidity and how much variability the tool funding it can accept.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: What is a certificate of deposit',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-certificate-of-deposit-cd-en-917/',
        note: 'Read the explanation of how a certificate of deposit works, including the term, the rate, and the penalty for withdrawing before the term ends. It is a concrete case of matching a holding to a date, since the penalty is the price of asking for money earlier than agreed.',
      },
    ],
    visual: {
      title: 'Turn a wish into a dated goal and match it to a holding',
      description:
        'A text sequence that states a goal in four parts and tests whether the intended holding can actually deliver the money on the date it is needed.',
      steps: [
        'Write the purpose of the money in one sentence',
        'Write the amount needed and the month it is needed',
        'Divide the amount by the months to get the required contribution',
        'List the constraints that could move the amount or the date',
        'Test the intended holding against a fall of a tenth near the date',
        'Choose a holding whose availability matches the date',
      ],
    },
  },
  '11': {
    explanation:
      'A nominal amount counts currency units, while a real amount counts purchasing power, which is what those units buy at a stated base date. Inflation is a general rise in the price level, measured by an index over a defined basket rather than by any single product, and because baskets differ no individual household experiences exactly the published rate. The two measures diverge in a way that matters for planning: a balance can rise every month in nominal terms and still lose buying power, and a fixed payment that never changes loses ground silently for as long as prices rise. The gap compounds, so a small annual difference becomes large over a horizon. Comparing a nominal return with an inflation rate by subtraction is a reasonable conversational approximation and an imprecise calculation, because the two rates interact. The rule that keeps a plan honest is a unit rule: choose nominal or real, label every amount with its convention, and use a rate that matches the choice.',
    example:
      'A balance of 5,000 earns 2 percent and ends the year at 5,100, so the nominal gain is 100. Assume prices rise by 3 percent over the same year. The basket of goods that cost 5,000 now costs 5,150, so measured at today prices the 5,100 is worth 5,100 divided by 1.03, which is 4,951.46. In purchasing power the household is behind by 48.54 even though the account grew. The real return is 1.02 divided by 1.03 minus one, or about minus 0.97 percent, which is smaller in magnitude than the one percentage point a subtraction would have suggested. Turn the same arithmetic on a fixed payment: 2,000 a month continued for ten years at an assumed 2.5 percent inflation buys as much as 1,562.40 buys today, a reduction of about 22 percent with no change in the contract.',
    depth: {
      definitions:
        'A nominal amount is stated in the currency units of the date it is received. A real amount is restated in the purchasing power of a chosen base date. A price index measures the change in the price of a defined basket over time. Deflating is dividing a nominal amount by a cumulative index to express it in base date money. The real interest rate is the nominal rate adjusted for inflation. Purchasing power is the quantity of goods and services an amount can buy. Expected inflation is an assumption about the future while realised inflation is measured afterwards.',
      mechanism:
        'Price changes compound because each year price level is applied to the level of the year before, so the loss of purchasing power is not linear in time. At 2.5 percent a year, twenty years of holding a balance that earns nothing leaves it worth 61.03 percent of its original buying power, a loss of almost 39 percent produced without a single negative balance. The same compounding applies to an income fixed in nominal terms: the contract holds the number constant while the denominator grows. This is the mechanism behind indexation clauses, which exist precisely because a nominal commitment does not hold its real value on its own, and it is why a long horizon plan that mixes nominal receipts with a real rate is internally inconsistent even when every number in it is arithmetically correct.',
      secondExample:
        'The direction of the error can also run the other way. A deposit paying a nominal 4 percent while an assumed inflation rate runs at 2 percent has a real return of 1.04 divided by 1.02 minus one, or about 1.96 percent, and a household that subtracts the two rates and reports 2 percent is overstating the gain by a small amount that grows with the horizon. On a 10,000 balance over twenty five years, growing at 1.96 percent instead of 2 percent leaves the balance about 1.0 percent lower, which is small enough to ignore in a conversation and large enough to matter when the result is compared against a goal. The approximation is not wrong in direction; it is wrong in a way that is invisible in one year and visible across a horizon.',
      mistake:
        'The usual error is to compare a nominal balance with a real goal, so a target of a round number in twenty years is treated as if it had today buying power. A second is to assume that a wage, a pension, or a rent will keep pace with prices automatically, when indexation exists precisely because it does not. A third is to treat one published index as the household own rate, since baskets differ and the components a particular household spends most on can move differently from the headline figure. A fourth is to deflate some figures in a plan and leave others nominal, which produces a comparison between two different units. The diagnosis is mechanical: write the base date beside every amount, and any amount without one is not yet usable.',
      application:
        'Restate one long horizon goal in base date money and write the assumed inflation path beside it, labelled as an assumption. Convert the goal into the nominal amount for its own year so that the target and the contributions are expressed in the same units, and keep the two versions side by side rather than substituting one for the other. Review the assumption when a new index reading appears rather than assuming the old path continues. For a fixed payment such as a pension or a lease, compute what it buys at the end of its term, because that number rather than the contractual number is what the household will live on.',
      summary:
        'Nominal counts units and real counts what they buy, so a plan spanning years must choose one unit, label every amount, and use a rate that matches the choice.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 12.2 Historical Picture of Inflation',
        url: 'https://openstax.org/books/principles-finance/pages/12-2-historical-picture-of-inflation',
        note: 'Read the section on inflation, including the comparison of nominal with inflation adjusted returns and the point that expected and actual inflation are measured differently. It supplies the index based vocabulary this lesson uses to separate a rising balance from rising purchasing power.',
      },
    ],
    visual: {
      title: 'Convert a balance into what it buys',
      description:
        'A text sequence for expressing one amount in two units and checking that the rate used in a plan matches the unit of the amounts in it.',
      steps: [
        'Write the nominal amount and the date it belongs to',
        'Write the assumed inflation rate and label it as an assumption',
        'Divide the amount by the cumulative price factor to get base date money',
        'Compute the real return from the nominal return and the inflation rate',
        'Check that every amount in the plan carries the same unit',
        'Apply the same arithmetic to any fixed payment in the plan',
      ],
    },
  },
  '12': {
    explanation:
      'An asset class groups claims that behave similarly because of what they are claims on. A stock is an ownership claim: the holder owns a share of the residual, which is whatever remains after every obligation has been paid, so the return depends on business outcomes and on what other buyers will pay for that share. A bond is generally a contractual debt claim: the issuer promises stated payments on stated dates, the holder ranks ahead of the owners for the amounts promised, and the return is capped by the contract while the risk of default and of price change before maturity remains. Cash and near cash holdings are claims on a fixed number of currency units with high availability and a low expected return, which is one kind of safety and also an exposure to inflation. Real assets such as property are claims on something that produces goods or services. None of these labels establishes safety, liquidity, or a fair price, because each of those depends on the issuer, on the price paid, and on the market in which the claim has to be sold.',
    example:
      'A simple firm shows the difference. Suppose the firm owes 500 to its lenders, due in one year, and has no other obligations. In the first outcome the assets produce 320, so the lenders receive 320 and the owners receive nothing: the debt claim is impaired and the residual is zero. In the second outcome the assets produce exactly 500, so the lenders are paid in full and the owners again receive nothing. In the third outcome the assets produce 900, so the lenders receive their 500 and the owners keep 400. The lenders lost money in one outcome of three and never gained more than the amount promised, while the owners gained in only one outcome and gained the entire surplus. Both claims are on the same firm, and they behave differently in every state, which is what makes them different asset classes rather than different names for the same risk.',
    depth: {
      definitions:
        'A stock is an ownership claim on the residual value of a business. A bond is a contractual claim to stated payments on stated dates. The residual is what remains after prior claims are satisfied. A coupon is the interest the bond contract promises and the face amount is what is repayable at maturity. Default is a failure to make a promised payment. Liquidity is the ease of selling a claim at or near its recent price. An asset class is a group of claims that respond to similar economic forces.',
      mechanism:
        'The ordering of claims produces the difference in behaviour. Promised payments are fixed in amount and rank first, so a shortfall in firm value falls entirely on the owners until the owners are wiped out, after which it falls on the lenders. That is why the debt claim is described as safer in the ordinary case and still carries default risk in a bad one. Price adds a second layer: a bond bought above or below its face amount can lose value if the holder must sell before maturity, because the market price reflects the yields available on new issues rather than the payments in the contract. The asset class tells the holder what kind of claim is held and what it depends on, and nothing more.',
      secondExample:
        'Two holdings can share a label and behave differently. Consider two bonds with the same coupon and the same maturity, one issued by a borrower with stable revenue and one by a borrower whose revenue depends on a single volatile commodity. The contracts look alike and the default risk does not, and the second bond must offer a higher yield to be bought at all. Now consider a savings account and a long dated government bond: both are commonly described as safe, and the account promises a fixed number of units available at any time while the bond promises fixed payments years away whose market price falls if yields rise. The word safe has described two different properties, availability and certainty of a nominal payment, and neither of them protects purchasing power.',
      mistake:
        'The classic error is to conclude that debt is risk free because it is a promise, when a promise is only as good as the ability and willingness of the issuer to keep it. The mirror error is to conclude that ownership is always the better claim because it has unlimited upside, when the upside is real only if the obligations ahead of it are covered. A third error is to treat cash as free of risk, when cash is free of price volatility and fully exposed to the loss of purchasing power. A fourth is to assume that a label used in marketing describes the claim, since a product name can describe a strategy rather than an asset. The question that resolves all four is what the holding is a claim on and who is paid first when money is short.',
      application:
        'For each holding, write what it is a claim on, whether the payments are promised or residual, who ranks ahead, and what has to happen for the holder to receive money. Then group the holdings by what they depend on rather than by the names on the statements, and note where two labels sit on the same underlying exposure. Check what fraction of the household total is in claims whose payments are promised and what fraction depends on business outcomes, and compare that with the dates on which the money will be needed. The classification is descriptive and does not by itself recommend an allocation.',
      summary:
        'A stock is a residual ownership claim and a bond is a promised debt claim, so the label describes what the holder depends on rather than how safe or fairly priced the holding is.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 1.7 Financial Instruments',
        url: 'https://openstax.org/books/principles-finance/pages/1-7-financial-instruments',
        note: 'Read the overview of money market and capital market instruments, which lists the instruments in each market and what the claims actually are. It supplies the vocabulary this lesson uses to separate ownership claims from promised debt claims and cash equivalents.',
      },
    ],
    visual: {
      title: 'Classify a holding by what it is a claim on',
      description:
        'A text sequence for reading any statement line as a claim, identifying who is paid first, and separating the label on the product from the exposure behind it.',
      steps: [
        'Write each holding and the amount in it',
        'State whether the holding is ownership or a promised payment',
        'Identify who ranks ahead of the holder if money runs short',
        'Note what has to happen for the holder to receive money',
        'Group the holdings by the driver they depend on',
        'Compare the grouped exposures with the dates the money is needed',
      ],
    },
  },
  '13': {
    explanation:
      'Diversification reduces exposure to any single risk by spreading money across exposures that do not move perfectly together. The key phrase is not perfectly together, because the benefit comes from the relationship between holdings rather than from the count of them. If two holdings always moved in the same direction by proportional amounts, combining them would produce the same variability as either one alone, weighted by size. When movements partly offset, the combined variability falls below the weighted average of the parts. What diversification cannot do is remove the risk that comes from everything moving together, since a broad market decline reaches all holdings in that market at once. It also cannot fix concentration hidden inside the holdings: ten funds that each hold the same eight companies are one exposure with ten statements. Nor does it cover the exposure in a salary that depends on the same industry, which is a concentration outside the account entirely.',
    example:
      'Take a portfolio of 60 percent in a holding with annual volatility of 24 percent and 40 percent in one with volatility of 12 percent. A simple weighted average of the two volatilities is 19.2 percent. If the two move with a correlation of 1.0, the portfolio volatility is exactly that 19.2 percent and spreading the money has achieved nothing. At a correlation of 0.2 the portfolio variance is 0.6 squared times 0.24 squared, plus 0.4 squared times 0.12 squared, plus twice 0.6 times 0.4 times 0.24 times 0.12 times 0.2, which comes to 0.025805, so the volatility is about 16.06 percent. At a correlation of zero it falls to about 15.18 percent. The weights and the component volatilities are identical in all three cases; only the relationship changed, and that relationship produced the whole reduction.',
    depth: {
      definitions:
        'Diversification is spreading exposure across risks that do not move perfectly together. Correlation measures how two series move together on a scale from minus one to plus one. Covariance is the unstandardised version of the same relationship. Idiosyncratic risk is specific to one firm or activity. Systematic risk affects a whole market or economy. Concentration is the share of a total that depends on one exposure. A portfolio is the combined set of holdings considered as one position, and weights are the shares of total value in each.',
      mechanism:
        'The formula for the variance of a two holding portfolio contains each weighted variance plus a cross term built from the correlation. When correlation is high the cross term is large and the total approaches the weighted average; when correlation is low or negative the cross term shrinks or subtracts and the total falls. This is arithmetic rather than a promise, because the correlation used is an estimate from a past period and it can rise during a crisis, which is exactly when the benefit is wanted. The practical consequence is that the number of holdings is a weak measure and the number of distinct drivers is a strong one, which is why a review looks through funds to the underlying companies, currencies, and industries rather than counting positions.',
      secondExample:
        'Consider ten technology companies held in equal amounts. The count is ten and the exposure is close to one, because the same customers, the same suppliers, and the same sensitivity to interest rates drive all ten. Suppose instead that the same money is split between a broad equity fund, a government bond fund, and a cash balance. The count is three and the drivers are different: business profits, interest rates, and the availability of money on demand. The ten company portfolio can fall by a third when its sector falls, while the three holding portfolio moves less because its components respond to different forces. The comparison shows why counting holdings tells a household almost nothing about how diversified it is.',
      mistake:
        'The mistake that appears most often is to equate the number of holdings with diversification, so a portfolio of many similar funds is treated as safe. A second is to believe that diversification eliminates risk rather than redistributing it, when broad market declines reach every holding at once. A third is to ignore the correlation estimate itself, treating a low past correlation as a permanent law when it was measured over a particular period and can change. A fourth is to leave the largest exposure out of the analysis entirely, which is usually the household income and the industry that pays it. The diagnostic question is not how many positions exist but what each one depends on and how many distinct dependencies the household actually has.',
      application:
        'Write the exposures as a list of drivers rather than products: employer, industry, currency, property, and market. Look through each fund to its largest holdings and note where they overlap, because overlap is how ten statements become one position. Compare the size of the financial holdings with the size of any income exposure to the same industry, since both fail together in the same downturn. Keep money that is needed on a date outside this analysis altogether, and record what fraction of the total each driver represents so that a later change can be compared with today rather than recalled.',
      summary:
        'Diversification comes from combining exposures that do not move perfectly together, so counting holdings proves nothing while counting the distinct risks behind them shows what is actually spread.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 15.2 Risk and Return to Multiple Assets',
        url: 'https://openstax.org/books/principles-finance/pages/15-2-risk-and-return-to-multiple-assets',
        note: 'Read the discussion of diversification, which moves from a single stock to a portfolio and separates firm specific risk from systematic risk. It is the source of the framing this lesson turns into arithmetic with a correlation term.',
      },
    ],
    visual: {
      title: 'Count the risks behind the holdings',
      description:
        'A text sequence for measuring portfolio concentration by driver rather than by position count, including the holdings that sit inside a fund.',
      steps: [
        'List every holding with its value and weight',
        'Look through each fund to its largest underlying holdings',
        'Mark positions that depend on the same industry or employer',
        'Add the weights that share one driver',
        'Note which drivers move together in a downturn',
        'Compare the exposures with the cash needed on a date',
      ],
    },
  },
  '14': {
    explanation:
      'A fund pools money from many investors and buys a set of assets under a stated strategy, so the investor holds a claim on the pool rather than on the individual securities. Pooling buys diversification and administration that most households could not assemble alone, and it charges for both. The charges arrive in several forms: an ongoing management or expense ratio taken from the pool, transaction costs generated when the fund trades, sales charges or platform fees outside the fund, and sometimes a share of gains distributed in a way that creates a tax cost. What matters for the investor is the net result after those charges rather than the gross performance of the strategy. Structure matters too, because an open end fund is bought and sold at a price set at the end of the day while an exchange traded fund trades during the day at a market price, and each structure has costs and frictions of its own. A broad label such as index does not make two funds equivalent, since they may track different indexes, hold different numbers of securities, and trade at different rates.',
    example:
      'Compare two funds that both report a gross return of 6.0 percent a year for twenty years. Fund A charges 0.05 percent and Fund B charges 1.05 percent, taken from the pool, so the investor experiences 5.95 percent and 4.95 percent. On 10,000 the ending values are 31,770.15 and 26,281.42, a difference of 5,488.72, and neither fund did anything different with the money before charges. In the first year the charge costs 5 in Fund A and 105 in Fund B, which is why a household comparing the two across a single year can easily conclude that the difference does not matter. The percentage is small and the currency amount is not, because the charge is taken from a balance that would otherwise have grown, and the growth it prevented is never recovered later.',
    depth: {
      definitions:
        'A fund is a pooled vehicle that holds assets and issues claims on the pool. The expense ratio is the annual charge expressed as a percentage of assets. Turnover measures how much of the portfolio is traded in a period and generates transaction costs. A sales charge or load is a fee paid when buying or selling. Net asset value is the per share value of the holdings in the pool. Tracking difference is the gap between a fund return and the return of its index. A platform fee is charged by the account provider rather than by the fund.',
      mechanism:
        'Charges are subtracted from the pool, so they reduce the base for every later period, which means their effect compounds in the same way as a return does. That is why a difference of one percentage point a year, which sounds negligible, becomes thousands of currency units over decades on a modest balance. Turnover adds a second cost that does not appear in the expense ratio: every trade pays a spread and a commission inside the fund, and frequent trading can also realise gains that are distributed to holders. Costs outside the fund, such as a platform or advisory fee, are subtracted from the account rather than the pool and compound identically. A total cost figure that omits any of these understates what the investor actually pays.',
      secondExample:
        'Two funds that both call themselves index funds can still differ. The first tracks a broad index of several thousand securities and charges 0.04 percent; the second tracks a narrower index of one hundred large companies, charges 0.20 percent, and holds a sample of the index rather than all of it. Over a decade of similar market returns the second fund gives up more to charges and can diverge from its own index because of the sampling. A third structure, an exchange traded fund, may charge less but trade at a price slightly away from the value of its holdings, and a household that buys and sells often pays that difference repeatedly. The label was identical in all three cases and the costs and exposures were not.',
      mistake:
        'The frequent error is to compare funds by the returns published for the last period, which are already net of different charges and reflect different exposures, so the comparison mixes costs with strategy. A second is to treat the word index as a guarantee of equivalence between funds. A third is to read the fund expense ratio and miss the platform, advisory, or sales charges outside it, which can exceed the fund charge. A fourth is to ignore turnover, which costs money inside the fund and never appears in the ratio. The check that catches all four is to write every recurring charge as one percentage, convert it into a currency amount per year on the actual balance, and consider the horizon over which it will be paid.',
      application:
        'Collect the fee table for each candidate fund, add the platform and advisory charges from the account, and write the total as one percentage. Multiply by the balance to see the annual currency cost, then check the holdings and the index to see what is actually owned. Read the turnover figure, because trading inside a fund is a cost the investor pays without an invoice. Compare net results rather than gross strategies, and record the decision with the total cost, so that a later choice to switch can be evaluated against the number that was accepted rather than against the sales material.',
      summary:
        'A fund is a pooled claim whose net result depends on charges taken from the pool, so the comparison that matters is total recurring cost and actual exposure.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: How much do 529 plans cost',
        url: 'https://www.consumerfinance.gov/ask-cfpb/how-much-do-529-plans-cost-en-2080/',
        note: 'Read the list of plan fees, which separates the annual maintenance fee, the administration fee, and the underlying fund expenses that vary with the funds selected. It states plainly that every unit paid in fees is a unit that does not stay invested, which is the point this lesson quantifies.',
      },
    ],
    visual: {
      title: 'Add up every recurring charge on a fund',
      description:
        'A text sequence for building a total cost figure from the parts a household is actually charged, and for comparing two funds on the result.',
      steps: [
        'Write the fund expense ratio from the fee table',
        'Add the platform or account fee as a percentage',
        'Add any sales charge or advisory fee',
        'Multiply the total percentage by the balance for a yearly cost',
        'Check the turnover figure for costs inside the fund',
        'Compare net outcomes rather than published gross returns',
      ],
    },
  },
  '15': {
    explanation:
      'Volatility describes how much a value fluctuates. Permanent loss describes value that is not recovered, either as capital that is gone or as purchasing power that never returns. The two overlap on the downside and are not the same thing, and the difference is decided partly by the holder rather than by the asset. A holding that falls and recovers has delivered volatility without permanent loss to anyone who did not sell; the same fall becomes a permanent loss for a holder who must sell at the bottom to meet a date. That is why a cash need inside the horizon changes the meaning of fluctuation. Planning cannot stop prices from falling, and it does not need to: it can reduce the chance that a decline coincides with an obligation, by holding the money needed soon in a form whose value does not move. The reverse direction matters as well, because a holding with no visible fluctuation can lose purchasing power permanently while its stated balance never falls.',
    example:
      'A household holds 20,000 for a tuition payment due in eight months. Three months before the date the holding falls 22 percent and leaves 15,600. Meeting the 20,000 from that balance now requires a gain of 20,000 divided by 15,600 minus one, or 28.21 percent, in the five months that remain, which is not something the household can count on. Had the money been held in a form that does not move, the payment would have been available on the date, and the household would have given up the possibility of a gain while keeping the certainty of paying. The loss here is not the 22 percent. It is the 4,400 of the bill that now has to be found elsewhere, permanently, because the date did not move. Volatility was temporary in the market and permanent in the plan.',
    depth: {
      definitions:
        'Volatility is the degree to which a value fluctuates over a period, often summarised by standard deviation. A permanent loss is value that is not recovered. An unrealised loss is a decline in market value that has not been locked in by a sale, and a realised loss occurs when the holding is sold at a lower value. The horizon is the time until the money is needed. A forced sale is a sale made to meet an obligation rather than by choice. Purchasing power loss is a decline in what a fixed nominal amount can buy.',
      mechanism:
        'Two mechanisms produce loss. The first is the arithmetic of recovery: a fall of a given percentage requires a larger percentage gain to restore the original value, and the gap widens as the fall deepens, so a 20 percent fall needs 25 percent and a 50 percent fall needs 100 percent. The second is the coincidence of a fall with a date. When money is needed on a fixed date the holder has no choice about timing, and the market price at that moment becomes the realised value, which converts fluctuation into a shortfall. Holding cash against a dated obligation removes both mechanisms from that portion of the money at the cost of the return it would have earned, which is a price a household can compute.',
      secondExample:
        'The reverse case deserves equal attention. A household keeps 100,000 in an account that always shows the same balance and pays nothing, while prices rise by an assumed 2.5 percent a year. After twenty years the balance is still 100,000 and buys what 61,027 buys today, a permanent loss of about 39 percent of purchasing power with no fluctuation at all. Nothing in the statement ever showed a decline. Compare that with a holding that fluctuated and ended twenty years higher: the household experienced the visible swings and no permanent loss. The pair shows that volatility and permanent loss are separate measurements, and a plan that looks only for the first will miss the second entirely.',
      mistake:
        'The common error is to treat volatility as the maximum possible loss, when a standard deviation says nothing about the worst outcome. A second is to assume that any decline is temporary, which is true only if the holder can wait, and waiting is exactly what a dated obligation removes. A third is to assume that a stable nominal balance is safe, which confuses a fixed number of units with a fixed amount of purchasing power. A fourth is to sell during a decline to stop the discomfort and thereby convert a fluctuation into a permanent loss by choice. Each of these is a question about the holder rather than the asset: when is the money needed, what else is available, and what would force a sale.',
      application:
        'Split the money by date before choosing holdings: money needed within the year, money needed in one to five years, and money that has no date. Fund each group with something that matches the tolerance of that group rather than with one allocation applied to everything. Then write down, for each holding, what would have to happen for a sale to be forced, and whether that event is plausible. If it is plausible, the exposure is a planning problem rather than a market problem. Record the purchasing power question beside the volatility question, because a plan that monitors only balances can lose real value while appearing perfectly calm.',
      summary:
        'Volatility is movement and permanent loss is value that never returns, so a dated obligation turns temporary movement into a lasting shortfall unless the money needed soon cannot fall.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 15.1 Risk and Return to an Individual Asset',
        url: 'https://openstax.org/books/principles-finance/pages/15-1-risk-and-return-to-an-individual-asset',
        note: 'Read the treatment of realized return, average return, and volatility, including the discussion of firm specific risk. It shows how a return series is summarised and why a volatility figure describes dispersion rather than a worst case, which is the distinction this lesson turns into a planning question.',
      },
    ],
    visual: {
      title: 'Separate money by the date it is needed',
      description:
        'A text sequence for sorting holdings by horizon before judging how much movement each part of the money can tolerate.',
      steps: [
        'Write each holding and the date its money is needed',
        'Sort the amounts into near, medium, and undated groups',
        'Ask what would force a sale in each group',
        'Check the recovery time a fall would need',
        'Move dated money into a form whose value does not move',
        'Record the purchasing power question beside the volatility question',
      ],
    },
  },
  '16': {
    explanation:
      'A conventional fixed rate bond pays a coupon that the contract fixes at issue and repays a face amount at maturity. The market price of that bond is not fixed: it is the present value of the remaining payments discounted at the yields currently available on comparable bonds. When market yields rise, the same promised payments are worth less today, so the price falls. When yields fall, the price rises. The coupon itself never changes, which is why a household that expects the coupon to rise in a rising market will be disappointed. Duration summarises the sensitivity: it is roughly the weighted average time until the payments arrive, and a bond with duration near three years loses roughly three percent of value for each one percentage point rise in yields, as a first approximation. Duration is not a guarantee, because the actual move depends on the shape of yields across maturities and on the size of the change, but it is the right quantity to check before buying a bond that might have to be sold early.',
    example:
      'A three year bond with a face amount of 1,000 and a 4 percent annual coupon is priced at par, 1,000, when the market yield is also 4 percent. If the yield on comparable bonds rises to 6 percent, the price falls to 946.54, a loss of 5.35 percent on a bond whose payments never changed. If instead the yield falls to 3 percent, the price rises to 1,028.29, a gain of 2.83 percent. Now take a ten year bond with the same 4 percent coupon and the same starting yield: at 6 percent its price falls to 852.80, a loss of 14.72 percent, which is about two and three quarter times the fall of the three year bond. The coupon and the issuer are the same in both cases; only the time until the payments arrive changed, and that is what duration measures.',
    depth: {
      definitions:
        'A coupon is the interest the bond contract promises and the face amount is what is repaid at maturity. Yield to maturity is the discount rate that makes the present value of the remaining payments equal the price. Duration is a weighted average time to the payments, used as a measure of price sensitivity to yields. Price risk is the risk that the price falls before the holder sells. Reinvestment risk is the risk that coupons are reinvested at lower yields. Default risk is the risk that the issuer does not pay. Par value is a price equal to the face amount.',
      mechanism:
        'A bond price is a sum of future payments each divided by a discount factor, so a change in the discount rate changes every term and the total moves in the opposite direction to the rate. The longer the remaining payments, the more of the price sits in distant terms and the more sensitive the total is to the rate, which is why duration rises with maturity for a given coupon. Holding to maturity removes price risk for a holder who can wait, because the contractual payments arrive as promised provided the issuer pays, but it substitutes reinvestment risk, since coupons received along the way have to be put to work at whatever rates then exist. Selling before maturity does the reverse.',
      secondExample:
        'Two holders can own the same bond and experience different outcomes. The first holds it to maturity and receives the coupons and the face amount on schedule, so a fall in price after purchase is an unrealised mark rather than a loss, unless the issuer defaults. The second must sell after two years to meet a commitment and receives the market price at that moment, which may be below what was paid. Both held the same contract and both were exposed to the same issuer, and the difference is the date of the sale. That is the same point that governs the meaning of volatility for any holding, and it is why the maturity of a bond should be compared with the date the money is needed rather than only with the yield offered.',
      mistake:
        'The error that follows directly from the contract is to expect the coupon to rise when yields rise, when the coupon is fixed by the agreement and the price is what adjusts. A second is to read a fall in price as a sign of default, when it is usually a response to market yields. A third is to buy a long dated bond for a short dated need and assume that repayment at maturity protects the value in the meantime. A fourth is to compare two bonds by their yields without comparing their durations, which compares two different amounts of price sensitivity. Writing the coupon, the maturity, the duration, and the date the money is needed beside each other makes all four visible before the purchase rather than after the sale.',
      application:
        'For any bond holding, record the coupon, the yield at purchase, the maturity date, and the duration, then compare the maturity with the date the money will be needed. If the money is needed before maturity, the price at that date is what matters and duration is the relevant sensitivity. Compute what a one percentage point rise in yields would do to the price in currency terms on the amount actually held, so that the risk has a size rather than a label. Confirm what happens if the issuer does not pay, and check whether the amount held with a single issuer is more than the household would want to lose.',
      summary:
        'A fixed coupon does not adjust and the market price does, moving opposite to yields, so duration and the date the money is needed decide what a bond is worth to its holder.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 10.4 Risks of Interest Rates and Default',
        url: 'https://openstax.org/books/principles-finance/pages/10-4-risks-of-interest-rates-and-default',
        note: 'Read the section on interest rate risk and default risk, which explains why a bond price moves when yields change and keeps that separate from the risk that the issuer fails to pay. That separation is the core of this lesson, and the chapter supplies the vocabulary of duration and reinvestment.',
      },
    ],
    visual: {
      title: 'Trace a bond price through a yield change',
      description:
        'A text sequence for computing what a fixed coupon bond is worth at two different market yields and for reading the result as sensitivity rather than as a prediction.',
      steps: [
        'Write the coupon, the face amount, and the years to maturity',
        'Discount each remaining payment at the current market yield',
        'Add the present values to get the price',
        'Repeat with a yield one percentage point higher',
        'Compare the two prices and divide by the maturity profile',
        'Check the maturity date against the date the money is needed',
      ],
    },
  },
  '17': {
    explanation:
      'Price is the amount a market is currently willing to exchange for an asset, and it is an observation. Value is an estimate of what the asset is worth, built from assumptions about the future benefits it will produce, the risk attached to them, and what alternatives are available. Because the second is an estimate it can be wrong, and because the first is an observation it is not automatically more correct: a price can be set by the last trade of a single participant on a day when few others were present. Valuation is useful not because it produces a true number but because it forces the assumptions into view. A valuation that states its inputs can be checked, argued with, and rerun under different assumptions, and a disagreement between two analysts is then located in the assumptions rather than in the arithmetic. A model that produces a figure to four decimal places without stating those inputs has not become more accurate; it has only become harder to question.',
    example:
      'A simple valuation of a share assumes a dividend of 2.40 next year, a long run growth rate of 3 percent, and a required return of 8 percent, and produces a value of 2.40 divided by 0.08 minus 0.03, which is 48.00. If the market price is 52, the share looks expensive relative to that estimate. Raise the assumed growth rate by one percentage point to 4 percent and the value becomes 60.00, so the same share at the same price now looks cheap. Leave growth at 3 percent and raise the required return to 9 percent and the value becomes 40.00, so the share looks expensive by a wider margin. Three answers, one price, and no arithmetic error in any of them. The disagreement is entirely about two assumptions, which is why a valuation discussion that examines only the final number has examined the least informative part of the work.',
    depth: {
      definitions:
        'Price is the amount at which a market exchange currently occurs. Value is an estimate of worth from stated assumptions. A valuation model is a structure that converts assumptions into a value. The discount rate is the return required for the risk of the cash flows being valued. Growth is an assumption about how fast the benefits increase. Sensitivity is the change in a result when one assumption moves. A margin of safety is the gap between an estimate of value and a price, used as an allowance for error.',
      mechanism:
        'Valuation works by forecasting benefits and discounting them back to today, or by comparing the asset with the price of similar assets. Both routes are sensitive to inputs in a way that is not proportional, because a small change in a growth rate or a discount rate changes the denominator of the calculation, and the denominator appears raised to a power when the benefits extend over many years. That is why two analysts with the same data can differ by a third without either making a mistake, and why the honest output of a valuation is a range with a statement of which assumption moves the result most. Price, by contrast, is produced continuously by trading and reflects the agreements of whoever happened to be present.',
      secondExample:
        'Consider two analysts valuing the same company after a year of falling revenue. The first assumes the decline continues for one more year and then a recovery to 3 percent growth, and arrives at a value below the current price. The second assumes the decline has already ended and applies a 4 percent growth rate from next year, and arrives at a value well above the price. Their arithmetic may be identical. What differs is a judgement about the durability of the business, and that judgement is what a reader needs in order to evaluate either conclusion. A third analyst who publishes a single figure with no stated assumptions has supplied the least useful of the three, because the reader cannot tell which of these judgements sits inside the number.',
      mistake:
        'The characteristic error is to treat a precise number as an accurate one, which confuses the resolution of a calculation with the reliability of its inputs. A second is to anchor on the current price and treat any valuation that differs from it as an error, when the price is one input rather than a standard of correctness. A third is to run the model once and never test the assumption that matters most, which leaves the reader unable to tell whether the conclusion survives reasonable changes. A fourth is to believe that a model removes judgement rather than exposing it. Writing the assumptions above the result, and recomputing with the most important one moved, addresses all four and takes only a few minutes.',
      application:
        'Write the assumptions first: the forecast benefits, the growth path, the discount rate, and the comparison asset. Compute a value, then recompute with the assumption that seems least certain moved in both directions, so the result is a range rather than a point. State which input the conclusion depends on, and describe what evidence would change it. Keep the price beside the range and ask whether the gap is large enough to be interesting once the uncertainty is accounted for. If the answer is no, the honest conclusion is that the asset is not obviously mispriced rather than that it is fairly valued.',
      summary:
        'Price is what a market exchanges today and value is an estimate from assumptions, so a valuation is only as trustworthy as the inputs it states and the sensitivity it reports.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 11.1 Multiple Approaches to Stock Valuation',
        url: 'https://openstax.org/books/principles-finance/pages/11-1-multiple-approaches-to-stock-valuation',
        note: 'Read the overview of approaches to stock valuation, which sets out the model families and the inputs each one requires. It is the source of the structure this lesson applies, that a valuation is a set of assumptions about future benefits, risk, and alternatives.',
      },
    ],
    visual: {
      title: 'Write the assumptions before the number',
      description:
        'A text sequence for producing a valuation as a range with a named dependency rather than a single precise figure.',
      steps: [
        'Write the forecast benefit for the next period',
        'Write the growth assumption and where it came from',
        'Write the required return and the alternative it represents',
        'Compute a value from those three inputs',
        'Recompute with the least certain input moved both ways',
        'Set the price beside the range and state the gap',
      ],
    },
  },
  '18': {
    explanation:
      'The tax result of a financial decision depends on four things at once: the jurisdiction, the type of account, the kind of transaction, and the personal circumstances of the person involved. A rule quoted for one of those combinations is not a rule for another. Account rules add a second layer that has little to do with the tax rate itself: contribution limits, eligibility conditions, withdrawal conditions, charges for early or ineligible use, and reporting obligations. A benefit described online, however accurately, establishes only that the benefit exists for some set of conditions, and it does not establish that the reader satisfies them. Educational material can explain the structure of these rules and the questions to ask, and it cannot substitute for personalised advice, because the same transaction can produce different after tax outcomes for two people whose circumstances differ. Rules also change, so a figure that was accurate when a page was written may no longer be current, which makes the source and its date part of the check.',
    example:
      'Suppose a hypothetical account allows 6,500 of contributions in a year and the household contributes 4,000, which leaves 2,500 of room. A further contribution of 3,000 would exceed the limit by 500. Now compare two ways of taking money out, using hypothetical rates only for illustration. A withdrawal of 10,000 from an account where 20 percent is owed leaves 8,000. If the same withdrawal also fails a condition of the account, an additional charge of 10 percent on the 10,000 would remove 1,000 more and leave 7,000, so the combined reduction is 3,000 rather than 2,000. The point of the comparison is not the rates, which are assumptions rather than statements of law. It is that the account type and the withdrawal conditions change the arithmetic of the same amount.',
    depth: {
      definitions:
        'Jurisdiction is the legal territory whose rules apply. An account type is a category defined by law with its own treatment, limits, and conditions. A contribution limit is the maximum that may be added in a period. Eligibility is whether a person meets the conditions to use an account or a benefit. A withdrawal condition is a rule about when money may be taken out. A charge or penalty is an additional amount payable for taking money in a way the rules do not allow. A taxable event is the transaction that triggers a tax.',
      mechanism:
        'Tax rules change the arithmetic of a decision by moving when an amount is taxed and at what base. Deferral works by leaving the whole amount invested until a later date, so the growth in between is taxed at the end rather than year by year, which is worth more when the horizon is long and an annual tax would otherwise remove part of the base. An exemption removes an amount from tax entirely, and a charge for ineligible use adds a cost for taking money outside the conditions. Eligibility rules exist because a benefit is targeted, and they commonly attach to residence, income, purpose, or age. Because each of these is defined in law rather than in arithmetic, the structure can be described generally while the numbers must be looked up for a specific jurisdiction and date.',
      secondExample:
        'Two people take the same action and receive different results. The first uses an account whose conditions they satisfy and withdraws for a purpose the rules define as eligible, so no additional charge applies. The second uses the same kind of account while their circumstances differ, perhaps by residence or by another account they already hold, and discovers at the point of withdrawal that the use does not meet the conditions, so a charge is added on top of the tax. The transaction was identical and the outcome was not, which is why a description of a benefit without its conditions is not information a household can act on. The second case is also the one that is invisible in a page written for the first.',
      mistake:
        'The frequent error is to rely on the experience of another person, or on a page written for another jurisdiction, and to treat it as a rule that applies to the reader. A second is to read the benefit and skip the conditions, so that a contribution limit, an eligibility test, or a withdrawal rule is discovered only after it has been breached. A third is to treat educational material as personalised advice, when the subject depends on circumstances that a course cannot see. A fourth is to rely on a rule that has since changed, which is why the date of a source matters as much as its publisher. The check that addresses all four is to identify the account type and the transaction, then confirm the current rule with an authoritative source.',
      application:
        'Before relying on any benefit, write four lines: the account type, the transaction being considered, the jurisdiction, and the personal condition that could disqualify the household. Confirm the current rule with the authority that maintains it, and note the date on which it was checked. Compute the after tax difference for the household using its own rate rather than an illustrative one, and compare that with the cost of the conditions, such as money that cannot be withdrawn without a charge. If the answer depends on a circumstance the household cannot confirm, the honest step is to ask a qualified professional rather than to assume the favourable case.',
      summary:
        'Tax treatment follows the jurisdiction, the account, the transaction, and the person, so a benefit is usable only once the current rule and the individual eligibility have both been checked.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: The differences between 529 plans',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-are-the-differences-between-529-plans-en-2078/',
        note: 'Read the comparison of the two plan types, including the residence requirements, the age or grade limits, and the fact that not every state offers the same product. It is a concrete case of eligibility conditions that differ from person to person and cannot be assumed from a general description.',
      },
      {
        title: 'Consumer Financial Protection Bureau: Guide to filing your taxes',
        url: 'https://www.consumerfinance.gov/consumer-tools/guide-to-filing-your-taxes/',
        note: 'Read the guide for the current filing season, which shows how much of the practical detail, from deadlines to forms, changes from year to year. It supports the application step here, that a rule is only usable with its source and the date it was checked.',
      },
    ],
    visual: {
      title: 'Check a benefit against four conditions',
      description:
        'A text sequence for testing whether a described account benefit actually applies to a particular household before any money is committed to it.',
      steps: [
        'Write the account type and the exact transaction',
        'Write the jurisdiction whose rules apply',
        'List the eligibility conditions that could disqualify the household',
        'Find the current rule from the authority that maintains it',
        'Note the date on which the rule was checked',
        'Compute the after tax result for the household own rate',
      ],
    },
  },
  '19': {
    explanation:
      'Fraud in finance usually does not look like a crime; it looks like an opportunity with a deadline. Four features recur. A return is described as guaranteed or as unusually high for the risk described, which is a claim no market can honour, because return is compensation for risk. A deadline is imposed that is short enough to prevent verification. Secrecy or exclusivity is used to explain why the offer cannot be checked with anyone outside the promoter. And the request for money uses a method that is difficult to reverse, such as a transfer or a card that cannot be charged back. Incentives explain why the pressure exists: a promoter may be paid on the amount raised rather than on the outcome for the investor, and the person recommending a product may not be required to act in the interest of the buyer. Verification is therefore a separate step, done through an official channel the buyer locates independently, because a link or a number supplied by the promoter verifies only that the promoter can build a page.',
    example:
      'A stranger offers 12 percent a year described as guaranteed, with a minimum of 10,000, and says the window closes in 48 hours. Two checks are available and neither requires expertise. The first is arithmetic: a deposit type holding pays around 4 percent without risk of loss, so a promise of 12 percent guaranteed is claiming three times that return with no additional risk, which is a claim about the world rather than about the offer. The second is recovery: a loss of 40 percent requires a gain of 66.67 percent to return to the starting amount, so the downside is larger than it appears and the promised upside has to be weighed against a loss that is difficult to repair. Neither check proves fraud. Both make the case for verification before the deadline, and the deadline exists to prevent exactly that.',
    depth: {
      definitions:
        'Fraud is deception used to obtain money. A guaranteed return is a promise of an outcome that a risky investment cannot make. Registration is an authorisation to offer or sell investments, granted by a regulator. A prospectus or offering document is the disclosure that describes the investment and its risks. A fiduciary is a person required to act in the interest of another. Due diligence is the verification carried out before committing money. A payment method that cannot be reversed is one that cannot be recalled after the fact.',
      mechanism:
        'Urgency removes the time in which verification happens, and verification is the step that separates a real offer from a false one. Secrecy removes the second opinion, and a second opinion is the cheapest check available. A guarantee removes the connection between risk and return, which is the relationship that holds across markets: an offer claiming a high return with no risk is either misdescribing the risk or misdescribing the return. Affinity and authority remove scepticism, because a recommendation from someone trusted or someone titled is accepted without inspection. Each mechanism works by disabling a different check, which is why they so often appear together rather than one at a time.',
      secondExample:
        'Compare two pitches that describe the same strategy. The first names the entity, states that it is registered, supplies an offering document, describes the fees, and does not object to the buyer calling a regulator. The second names an opportunity rather than an entity, declines to provide documents before payment, describes the principals only by first name, and warns that involving anyone else would forfeit the opportunity. The second pitch may still be legal and the first may still be a poor investment, and the difference that matters here is verifiability. The first can be checked in an afternoon. The second is designed so that it cannot be checked at all, and the inability to check is the finding, whatever the returns would have been.',
      mistake:
        'The common error is to treat a professional looking website, a polished document, or a friend endorsement as verification, when none of those establish who is registered or where the money goes. A second is to allow the promoter to supply the means of verification, so the check runs through a page or a number controlled by the seller. A third is to accept a guarantee as reassurance rather than as a warning sign. A fourth is to send money by a method that cannot be reversed while the questions are still open. A fifth is to keep quiet about a loss out of embarrassment, which removes the one action that can still help, which is reporting it to the relevant authority and to the institution that moved the money.',
      application:
        'Write the offer down in plain language: who receives the money, what they promise, what the buyer owns, how the money is used, and what happens if the promise fails. Verify the entity and the person through the registry maintained by the relevant financial regulator, using a search performed independently, and call the number published there rather than one supplied by the promoter. Ask for the disclosure document before paying anything, and get a second opinion from someone with no financial interest in the answer. If any of these steps is refused or discouraged, treat the refusal as the answer and stop.',
      summary:
        'Guarantees, deadlines, secrecy, and pressure to avoid advice are patterns that disable verification, so the protective response is to pause and check registration and the payment destination independently.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau: Classic warning signs of fraud and scams',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-are-some-classic-warning-signs-of-possible-fraud-and-scams-en-2094/',
        note: 'Read the list of warning signs, which names the pressure tactics and the payment requests that appear again and again. It is the checklist this lesson explains, and it is worth comparing a specific offer against it before any money moves.',
      },
    ],
    visual: {
      title: 'Test an offer against the four warning features',
      description:
        'A text sequence for slowing an offer down and checking it through channels the buyer chooses rather than the ones the seller supplies.',
      steps: [
        'Write who receives the money and what is promised',
        'Note whether any deadline was imposed and why',
        'Check whether verification is discouraged or refused',
        'Look up the entity in the official registry yourself',
        'Ask for the disclosure document before paying anything',
        'Get a second opinion from someone with no stake in the answer',
      ],
    },
  },
  '20': {
    explanation:
      'A written investment policy states the goal, the horizon, the capacity to absorb loss, the intended mix of holdings expressed as ranges, the costs that will be accepted, and the rules for reviewing the whole thing. Its purpose is not to predict markets; it is to fix the reasoning at a moment when the household is calm, so that a decision taken during a frightening week can be compared against it. Without such a document every decision is made under the influence of whatever happened most recently, and the same household can find itself selling after a fall and buying after a rise while describing both as careful. A policy also has to be able to change, because circumstances change: income stops, dependants appear, a date moves closer, health changes. The distinction it must make is between a change in the world and a change in the news, and the way to make that distinction is to name the events that trigger a review before they occur, and to schedule a review at fixed intervals so that no trigger is required at all.',
    example:
      'A household writes three sections. The goals: a reserve of 9,000 by month twelve, funded at 750 a month, and a discretionary goal of 60,000 in twenty years, funded at 250 a month, which reaches the amount on contributions alone with no return assumed. The allocation: between 70 and 80 percent in broad equity funds and between 20 and 30 percent in bonds and cash, with the range chosen so that ordinary market movement does not require a trade. The review rules: a scheduled review each year, plus a review if income stops for more than a month, if a dependant is added, or if a goal date moves by more than a year. Now suppose the equity portion falls 20 percent. On 50,000 split 40,000 and 10,000, the equity side becomes 32,000 and the total 42,000, which is 76.19 percent equity, still inside the range, so no action is required and no decision has to be made under pressure.',
    depth: {
      definitions:
        'An investment policy is a written statement of goals, constraints, allocations, costs, and review rules. The horizon is the time until the money is needed. Capacity for loss is the ability to absorb a shortfall without failing an obligation. An allocation range is a band within which the mix may move without action. Rebalancing is the adjustment of holdings back toward the intended mix. A review trigger is an observable event requiring reassessment. A cost budget is the maximum recurring charge the policy accepts, and a scheduled review is a fixed date on which the policy is examined regardless of events.',
      mechanism:
        'Pre commitment works by moving the decision before the event that would distort it. A household that has already written what it will do in a decline does not have to construct a judgement while frightened, and a household that has already written which events matter does not have to decide in the moment whether a headline qualifies. Ranges do the same work at a finer grain: by setting a band, the policy converts small movements into no decision at all, which avoids the cost and error of frequent trading, and reserves action for movements large enough to matter. Rebalancing then restores the intended mix after a large move, and that restoration keeps the risk of the portfolio from drifting upward after a rise or downward after a fall.',
      secondExample:
        'Two households hold the same allocation and face the same headline. The first has a policy that schedules a review each year and triggers one on a loss of income, a new dependant, or a goal date moving by more than a year. It reads the headline, finds that none of those events has occurred, and does nothing. The second has no policy and a promise to reconsider if things change, which is not an operational rule, so the headline is the only input and the household sells part of the equity holding. Suppose the sale is 10 percent of a 40,000 equity position, which is 4,000, and prices later recover by 12 percent. The 4,000 that was sold would have been worth 4,480, so the cost of the decision was 480 plus whatever the proceeds earned elsewhere. The first household did not predict the recovery; it simply had no rule that made the headline actionable.',
      mistake:
        'The common failure is a review rule written as a vague intention, such as reconsidering if things change, which cannot be acted on and cannot be audited. A second is a policy so rigid that a genuine change, such as a job loss or a new obligation, is treated as noise. A third is to write the allocation as a single number rather than a range, so that every small movement becomes a decision. A fourth is to leave costs out of the document, which allows a household to drift into charges it never agreed to. A fifth is to keep the policy in the head of one household member, where it cannot be checked by anyone else and is easily rewritten afterwards to fit what was done.',
      application:
        'Write one page with seven lines: the goals with amounts and dates, the horizon, the capacity for loss, the allocation as ranges, the maximum recurring cost accepted, the scheduled review date, and the events that trigger an extra review. Store it with the account statements rather than in a drawer of its own, and give a copy to anyone who would have to act if the household could not. At each review, compare the actual mix with the ranges and record what was decided and why, including the decision to do nothing. Reading the previous decisions before making a new one is what turns a document into a discipline.',
      summary:
        'A policy fixes goals, horizon, ranges, costs, and review rules in advance, which limits reaction to noise while leaving an explicit route for genuine changes in circumstances.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 12.4 Historical Picture of Returns to Stocks',
        url: 'https://openstax.org/books/principles-finance/pages/12-4-historical-picture-of-returns-to-stocks',
        note: 'Read the section on long run behaviour of equity markets, including the point that allocation across asset classes has been emphasised ahead of individual security selection. The record it presents is why a policy is written in advance rather than rebuilt around each recent month.',
      },
    ],
    visual: {
      title: 'Write a one page policy with review triggers',
      description:
        'A text sequence for producing a policy that constrains impulsive change while naming the circumstances that genuinely justify a revision.',
      steps: [
        'Write each goal with its amount and its date',
        'State the horizon and the capacity to absorb a fall',
        'Write the allocation as a range rather than one number',
        'Set the maximum recurring cost that will be accepted',
        'Fix the date of the scheduled review',
        'Name the observable events that trigger an extra review',
      ],
    },
  },
};
