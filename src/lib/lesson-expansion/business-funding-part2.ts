import type {LessonExpansion} from '../lesson-expansion';

export const subject = 'business-funding';

/**
 * Lessons 18 to 34, the credit, cash-flow and file-integrity band of the
 * business funding course. Each expansion keeps the claim the short lesson
 * already made and the terms it used, then carries the teaching around it:
 * the arithmetic, the document that proves it, and the point at which the
 * arrangement stops working. Money appears as plain figures with the USD label
 * rather than as a symbol, so every figure reads the same way in a calculation.
 * Readings are free public pages, and each note says what to read and what the
 * lesson adds beyond it. Nothing here is an offer, a disclosure or advice.
 */
export const expansions: Record<string, LessonExpansion> = {
  '18': {
    explanation:
      'Credit repair is the process of finding and correcting information in a credit file that is inaccurate, incomplete or cannot be verified. A credit repair company and the consumer have the same basic tool: a dispute sent to the reporting company, with evidence, asking that an item be investigated. What neither has is a way to delete an entry that is accurate and timely reported. An accurate late payment stays on the file for its reporting period no matter how many letters are sent, and a paid collection does not become a deletion because it was inconvenient. The mechanics of a false claim are where harm enters. A credit privacy number, an employer identification number used in place of a personal identifier, or an invented identity-theft report can look like a fresh file, and that appearance is fraud rather than repair. The workable path is narrower and slower: pull the reports, identify a specific item that is wrong, gather dated evidence such as a payment receipt or a statement, dispute that item, and read the response. No script, no salesperson and no broker can guarantee a score increase or a funding approval, because the score and the decision belong to other parties. The honest promise is a documented attempt at correction.',
    example:
      'A fictional owner applies for working capital and is told the file carries a payment reported late fourteen months ago. The owner has a bank statement showing the payment cleared two days before the stated due date, and a receipt showing the transfer confirmation number. That is a genuine error of reporting, and the evidence is dated, itemized and independent of the owner narrative. The right next step is a written dispute to the reporting company that names the account, the date, the amount and attaches both documents. A second owner in the same conversation has a delinquency from five months ago that really happened, with no dispute about the amount or the timing. If that owner files an identity-theft claim to remove it, the claim is false, and a false claim is a different act with a different consequence than a correction. Both owners want the same outcome, and only one has a path to it. The broker role is to distinguish the two cases, ask for evidence rather than assertion, and never describe a fabricated identity as the faster route.',
    depth: {
      definitions:
        'A dispute is a written request that a reporting company investigate a specific item and correct it if it cannot be verified. An accurate negative item is information that is true and was reported within the applicable rules. A credit privacy number is a nine-digit number sold as a substitute for a Social Security number; it is not a legal identifier and using it to obtain credit is a false statement. An employer identification number identifies a business entity and is not a personal identifier. A guarantee is a promise about a future outcome that the party making the promise does not control.',
      mechanism:
        'Repair works through a documented challenge rather than a negotiation. The consumer or the company sends a dispute that identifies the account, the item, the reason and the evidence. The reporting company must then conduct a reinvestigation and respond, either correcting the item, confirming it, or asking for more information. The clock and the required steps exist so that a claim of error is tested against records rather than accepted or refused on assertion. If the response confirms the item and the consumer disagrees, there is a further step of adding a statement of dispute to the file. None of this changes a true item, because the mechanism tests accuracy, not preference.',
      secondExample:
        'A fictional broker is asked to help an owner whose file shows four late payments in one year. Two of the four fall on dates when the owner was traveling and the payment posted three days past the grace period, which the statements confirm. The other two posted after the owner had received a hardship accommodation letter agreeing to a modified due date. The evidence for the second pair is the accommodation letter itself, which makes the reported late status arguably wrong on its face. All four are documented errors rather than preferences, and each dispute names one item and one exhibit. The broker writes a short log of what was disputed, when, and what came back. That log is what allows a truthful answer later if a lender asks whether the file has been disputed.',
      mistake:
        'The common mistake is treating a sales promise as a process. An owner hears that a company can remove accurate negatives and guarantee a score, and the conversation moves to price instead of to evidence. The correction is to ask three questions in order: which specific item is wrong, what dated document proves it, and what happens if the investigation confirms it. A second mistake is to accept a substitute identifier as a harmless workaround, when it is a false statement on an application and it can follow the owner into a fraud review. A third mistake is to dispute everything at once, which buries the one good item that has real evidence and invites a mass confirmation.',
      application:
        'In practice, the advisor separates three requests that sound alike. A request to correct an error gets help with evidence and process. A request to remove a true item gets a plain no, with the reason stated once. A request for a guaranteed score or approval gets a correction of the premise, because a guarantee about another party decision is not something an advisor can sell. Nothing in this course asks for credit reports or collects them; the teaching point is how to describe the boundary out loud and without embarrassment. If an owner is working with a repair company, the advisor can ask what evidence the company will use and whether the company charges before any result, and leave the choice with the owner.',
      summary:
        'Repair corrects errors with dated evidence through a dispute; it cannot delete accurate history, and invented identities are fraud rather than repair.',
    },
    readings: [
      {
        title: 'CFPB: How do I dispute an error on my credit report?',
        url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/',
        note: 'Read the steps for filing a dispute directly with a reporting company and with the furnisher. Compare those steps with what a repair company would do for a fee, and notice that the consumer route needs no intermediary.',
      },
      {
        title: 'CFPB: What if I disagree with the results of my credit report dispute?',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-can-i-do-if-i-disagree-with-the-results-of-a-credit-report-dispute-en-1327/',
        note: 'This is the page for the case where an investigation confirms the item the consumer believes is wrong. It shows the remaining options, including adding a statement, which is what an advisor should describe instead of promising deletion.',
      },
    ],
    visual: {
      title: 'Separate an error from a preference',
      description: 'A four-step intake that keeps a credit conversation on evidence and stops an invented identity from entering the file.',
      steps: [
        'Name the specific reported item with account, date and amount, not the general complaint.',
        'Ask for a dated document that proves the item is wrong, such as a receipt or a cleared payment record.',
        'State the boundary out loud: if the investigation confirms the item, it stays, and no score or approval can be guaranteed.',
        'Log what was disputed, when it was sent and what came back, so a later lender question can be answered truthfully.',
      ],
    },
  },
  '19': {
    explanation:
      'A consolidation loan is new borrowing used to pay off several existing obligations, leaving one replacement schedule in place of several. The structure is simple; the arithmetic is not, because three numbers move in different directions. The periodic payment usually falls, the number of periods usually rises, and the total of all future payments can rise even while the first two changes feel like progress. Consumer-facing CFPB guidance makes the point for household debt: extending the term lowers the monthly figure and can increase what is paid overall once fees and the longer schedule are counted. That guidance addresses consumers, so treat it as a transferable arithmetic lesson rather than a claim that consumer protections govern a commercial transaction. The practical work is verification rather than estimation. Obtain current payoff quotes for each obligation being retired, check that each quoted figure is good through the funding date, and confirm in writing how the old debits stop. A consolidation described without payoff confirmations is a plan, not a completed replacement, and an old daily debit that keeps drafting after funding turns the intended single payment into a second one.',
    example:
      'Harbor carries three obligations with a combined weekly debit of 3,000 USD and twelve weeks remaining, so 36,000 USD is still to be paid on those schedules. A replacement facility would pay them off and ask for 1,500 USD weekly across twenty-eight weeks, which totals 42,000 USD. The weekly figure falls by half, which is the number the owner feels; the total rises by 6,000 USD, which is the number the owner will live with for another sixteen weeks. Neither number decides the question alone. The relevant test is whether the smaller weekly figure produces enough headroom to survive a slow month while the total remains affordable over the longer period. If the owner also pays a payoff fee or an origination deduction, both totals move, and the comparison has to include them rather than compare a clean replacement against a fee-laden one. The example assumes the replacement fully retires the old obligations and that no other costs exist, which the file must prove rather than assume.',
    depth: {
      definitions:
        'A payoff quote is a written statement of the amount required to satisfy an obligation on a stated date, usually with a per diem or expiration. A consolidation loan is new credit whose proceeds retire existing obligations. The term is the number of periods over which the replacement is repaid. Total outlay is every future payment required by the replacement, including fees and the final payment. A release is the provider confirmation that a satisfied obligation is closed and no further debits will occur.',
      mechanism:
        'Consolidation changes three variables at once, which is why a single figure cannot describe it. Spreading a balance across more periods lowers each payment because each payment carries less principal, and raises the sum of payments because more periods are charged. Any fee deducted at funding either reduces the amount that reaches the old creditors, forcing additional cash from the owner, or it is added to the balance and paid with the same spread. The old obligations end only when the creditor receives payment and records it and the provider stops drafting. Until a release exists, the old schedule remains a live claim, and a failed or late payoff leaves the owner servicing both the replacement and the obligation it was meant to retire.',
      secondExample:
        'A fictional owner has two advances and a card balance. The first advance requires 1,100 USD weekly for nine more weeks, the second requires 700 USD weekly for fifteen weeks, and the card minimum is 450 USD monthly. Keeping the schedules costs roughly 1,800 USD weekly for nine weeks, then 700 USD weekly for six more. A replacement of 1,700 USD weekly for twenty-two weeks costs less in the early weeks and more in the late weeks, and its total exceeds the sum of the remaining old payments. The schedule shape matters as much as the level, because the early weeks are the ones with the payroll crunch. The advisor builds both calendars rather than comparing averages, and states which weeks are better and which are worse under each option.',
      mistake:
        'The error is to accept the payment change as proof of the cost change. A lower payment is a cash-timing fact and says nothing about the total. A second error is to describe the replacement as complete at signature, when completion requires the old creditor to receive funds and the old debits to stop. A third error is to double count: listing an old obligation both inside the payoff amount and again as a separate future debit overstates the old cost and flatters the replacement. The discipline is one list of obligations, marked paid or still owed, with a quote date and an expiration on each, and a total that a reader can rebuild.',
      application:
        'Use this lesson when an owner brings an offer that advertises a lower weekly figure. First list every obligation being retired with its remaining schedule and its payoff quote, and mark which quotes expire before the likely funding date. Second, build the replacement calendar week by week and place payroll and tax dates on it. Third, compare total future outflows from today, not the historical cost of the original borrowing. Fourth, describe honestly what the replacement does not fix, such as the longer commitment. If the arithmetic works only when the old debits are assumed to stop without a release, the answer is that the file is incomplete rather than that the deal is good.',
      summary:
        'A consolidation lowers the payment by extending the schedule; verify payoff quotes and releases, and compare total outlay before calling it a saving.',
    },
    readings: [
      {
        title: 'CFPB: What do I need to know about consolidating my credit card debt?',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-do-i-need-to-know-if-im-thinking-about-consolidating-my-credit-card-debt-en-1861/',
        note: 'Read the comparison of consolidation options and the cautions about longer terms and added fees. The setting is consumer cards, so use the arithmetic and the questions, not the specific protections, for a business file.',
      },
      {
        title: 'CFPB: Credit counseling',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-credit-counseling-en-1451/',
        note: 'Useful for the part of the conversation that is not arithmetic: what a third-party review of a debt load typically covers, and why a plan built by someone who does not sell the loan differs from one built by the seller.',
      },
    ],
    visual: {
      title: 'Consolidation verification sequence',
      description: 'A sequence that replaces assumption with quotes, a week-by-week calendar and a written stopping procedure for the old debits.',
      steps: [
        'List every obligation to be retired with its remaining schedule and its current payoff quote, marking each quote expiration date.',
        'Build the replacement calendar week by week and place payroll, tax and rent dates on the same calendar.',
        'Compare total future outflow, not the historical cost of the original borrowing, and state which weeks improve and which worsen.',
        'Obtain the written stopping procedure and a release confirmation before describing the replacement as complete.',
      ],
    },
  },
  '20': {
    explanation:
      'Reverse consolidation is a marketing label rather than a defined product. The primary authorities used elsewhere in this course do not establish it as a category with fixed features, and no rule requires an offer with that name to do any particular thing. What the label usually describes, in the industry usage the course cites, is a new obligation whose disbursements arrive on a recurring schedule and are timed to help meet existing advances that remain in force. That is evidence of how the term is sold, not evidence of a regulated structure or a promise about how any given contract will behave. The consequence for an advisor is that the name carries no information a file can rely on. Two offers described as reverse consolidation can differ in whether the old positions are paid off, whether the new money is conditional, whether disbursements can stop, and whether the owner is signing a personal guarantee. The work is therefore inspection. Read the disbursement schedule, read what condition can halt it, and read whether any old provider receives a payoff at closing or continues to draft from the same account.',
    example:
      'An owner is told the new program will produce one smaller payment. The paperwork shows three facts that matter more than the label. First, the two existing providers receive no payoff at closing, and their debits continue on the same account. Second, the new funder sends weekly deposits, each conditional on the account remaining open and on receipts continuing to arrive. Third, the new agreement adds its own collection obligation on top of those deposits. On those facts the arrangement is layered funding with a conditional inflow, not a payoff. If a deposit is delayed or terminated because a condition fails, the old debits and the new obligation both remain and the inflow that was supposed to offset them is gone. Asking what happens at that moment is the question the label was designed to avoid, and it is the first question the file must answer with a schedule rather than a sentence.',
    depth: {
      definitions:
        'A marketing label is a name used to sell a product whose features are set by the contract rather than by the name. A conditional disbursement is a payment the funder may withhold or stop if a stated condition is not met. A surviving obligation is an existing contract that remains in force after the new arrangement funds. Overlap is a period in which old debits and new collections both draw on the same account. Payoff proof is the provider confirmation that an obligation was satisfied.',
      mechanism:
        'The structure works by changing where money comes from without changing what is owed. Instead of one lump sum paid to old creditors, the funder releases money in installments that the owner uses to meet existing debits, and the owner owes the new amount plus a cost on top. Because the inflow is conditioned on account behavior and receipts, and because the old obligations stay open, the arrangement depends on continued satisfaction of conditions rather than on a single closing event. That dependence is what separates it from a payoff. When a condition fails, the inflow stops; the debits do not, and the shortfall lands on the same bank account within days.',
      secondExample:
        'A fictional owner compares two offers carrying the same label. The first includes payoff letters from both existing providers, an unconditional lump sum, and a schedule that terminates the old debits on a stated date. The second includes no payoff, weekly deposits tied to continuing receipts, and a clause allowing the funder to suspend disbursements on a missed condition. Both are called reverse consolidation. Only the first is a replacement in the sense the owner believes he is buying; the second is a new position layered over two old ones. The advisor puts both on one page under the same headings: who gets paid at closing, what is conditional, what stops when, and what is owed if the inflow stops. The comparison is possible in minutes once the label is set aside.',
      mistake:
        'The characteristic error is to accept a name as a specification. When the term is unfamiliar, the temptation is to infer its meaning from the sales description, and the inference is then repeated to the owner as if it were a product fact. The correction is to treat every unfamiliar label as a question and answer it from the documents. A second error is to read the payment amount and skip the disbursement conditions, which are usually in a different clause. A third is to assume that conditional money already received is a reduction of debt, when it is a new obligation with its own cost.',
      application:
        'When this label appears in a file, ask four questions and write the answers down. Who receives money at closing, and is there a payoff letter for each existing obligation? What condition can suspend the new disbursements, and who decides whether it failed? What remains owed if the inflow stops for two weeks? What happens to the old debits on the same account? If the answers describe overlap rather than payoff, say so plainly and treat the arrangement as layered funding, which has its own stress test. Independent legal and cash-flow review is appropriate because the structure may be unsuitable even when every clause is enforceable.',
      summary:
        'Reverse consolidation is a label, not a defined product; verify who is paid off, what is conditional, and what survives if the new deposits stop.',
    },
    readings: [
      {
        title: 'CFPB: What is a debt relief program and how do I know if I should use one?',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-relief-program-and-how-do-i-know-if-i-should-use-one-en-1457/',
        note: 'Read this for the pattern of programs whose benefits depend on conditions and continued performance. The products differ from commercial funding, but the habit of asking what happens if the program stops transfers directly.',
      },
      {
        title: 'CFPB: Small business lending rulemaking',
        url: 'https://www.consumerfinance.gov/1071-rule/',
        note: 'Background on why small business credit terms are being standardized in data collection. It is a reminder that terms are defined by rules and contracts rather than by the name printed on a brochure.',
      },
    ],
    visual: {
      title: 'Interrogate a nonstandard label',
      description: 'Turn a marketing name into four documented answers before any recommendation is made.',
      steps: [
        'Write the label on a blank page and treat it as a question rather than a feature description.',
        'Identify who receives money at closing and collect a payoff letter for every existing obligation that is supposed to end.',
        'Locate the disbursement conditions and the clause that allows the funder to suspend the new inflow.',
        'Model the week in which the inflow stops while old and new debits continue, and record what is still owed.',
      ],
    },
  },
  '21': {
    explanation:
      'Three numbers describe a fixed-factor advance, and only one of them is money the owner can spend. The gross advance is the base amount the illustration starts from. The purchased amount is what the owner agrees to remit, computed here as the gross advance multiplied by the factor. Net proceeds are what actually lands in the bank account after deducted fees. Keeping the three separate prevents the most common misstatement in this product family, which is to quote the gross figure as if it were available cash. The difference between the purchased amount and net proceeds is a useful dollar comparison inside a teaching illustration. It is not an annual percentage rate, and it is not automatically the legally defined finance charge, because classification follows the applicable rule rather than a course shortcut. Disclosure requirements also attach to offers, and New York rules govern what an applicable offer must state. The practical habit is itemization: name every deduction, name the recipient, and reconcile the amount deposited against the amount promised.',
    example:
      'Harbor is shown a fixed-factor illustration with a gross advance of 50,000 USD, a factor of 1.3 and stated fees of 2,500 USD. The purchased amount is 50,000 multiplied by 1.3, which is 65,000 USD, and that is the total the owner is agreeing to remit under the illustration. The net proceeds are 50,000 minus 2,500, which is 47,500 USD, and that is what the owner can actually spend. The distance between the purchased amount and the net proceeds is 17,500 USD, and it is worth saying out loud because it is larger than either of the two numbers an owner usually hears first. The illustration assumes no other costs, no escrow, no servicing charge and no broker fee, and those assumptions are part of the statement rather than a fine point. If an additional deduction exists, every figure except the purchased amount moves, and the reconciliation has to be rebuilt from the settlement sheet.',
    depth: {
      definitions:
        'The gross advance is the base amount the agreement states before deductions. The factor is the multiplier applied to that base to obtain the amount the owner agrees to remit. The purchased amount, sometimes called the total repayment or the specified amount, is that product. Net proceeds are the funds actually disbursed to the owner after deductions. A deduction is any amount retained at funding, and a settlement sheet is the document that should list each one with its recipient.',
      mechanism:
        'The factor is applied to the base, not to the net, so a deduction raises the effective cost of the money the owner actually receives. A deduction of 2,500 USD on a base of 50,000 USD means the owner pays a factor on 50,000 while receiving 47,500, and the ratio between what is remitted and what is received is worse than the stated factor suggests. This is why reconciliation matters more than multiplication. Multiplication answers what the owner owes; only a settlement sheet answers what the owner got, and a discrepancy between the two is either a fee that was disclosed and moved, or a charge that was not disclosed at all. Both are facts worth writing down before any signature.',
      secondExample:
        'A fictional offer states a gross advance of 30,000 USD with a factor of 1.28, an origination fee of 900 USD, a broker fee of 600 USD and an escrow hold of 500 USD. The purchased amount is 38,400 USD. Net proceeds are 30,000 minus 2,000, which is 28,000 USD. The owner hears 30,000 and receives 28,000, while committing to 38,400, and the gap between commitment and receipt is 10,400 USD. Two of the three deductions are fees the owner knew about and one is a hold that may be released later, which is a different fact from a fee. The advisor writes each line with the recipient and the release condition, because a hold that returns is not the same cost as a fee that does not.',
      mistake:
        'The mistake is to treat the headline amount as the amount available, and then to build a use-of-funds plan on it. A vendor deposit scheduled against 50,000 USD fails when 47,500 USD arrives, and the failure gets blamed on cash flow rather than on arithmetic. The correction is to plan only on net proceeds and to treat the purchased amount as the obligation. A second mistake is to describe the gap as an APR or as interest, which mislabels a dollar comparison as an annualized measure and invites a comparison it cannot support. A third is to accept a single settlement line labeled fees without a breakdown of who received what.',
      application:
        'Before describing an offer, obtain the settlement sheet and reproduce it. Show the gross advance, each deduction with its recipient, the net proceeds, the factor and the purchased amount, and the difference between commitment and receipt. Then ask whether any deduction has a release condition, and mark it. If the settlement sheet cannot be produced before signature, the file is not ready to be described, because the only figure the owner can act on is the one that reaches the account. Keep the figures as arithmetic facts and label any annualized disclosure as the provider responsibility under the applicable rule.',
      summary:
        'Gross is the base, purchased amount is the commitment, and net proceeds are the spendable cash; itemize every deduction and reconcile the deposit.',
    },
    readings: [
      {
        title: 'CFPB: 12 CFR Part 1026, Truth in Lending (Regulation Z)',
        url: 'https://www.consumerfinance.gov/rules-policy/regulations/1026/',
        note: 'Skim the definitions and disclosure sections to see how a regulation distinguishes amounts financed, finance charges and annualized measures. This is why a course shortcut cannot rename a dollar gap as an APR.',
      },
      {
        title: 'CFPB: Small business lending rule FAQs',
        url: 'https://www.consumerfinance.gov/compliance/compliance-resources/small-business-lending-resources/small-business-lending-collection-and-reporting-requirements/small-business-lending-rule-faqs/',
        note: 'Read how small business credit terms are described and recorded in a standardized way. It is a useful model for building an itemized, reproducible description of an offer rather than a headline.',
      },
    ],
    visual: {
      title: 'Reconcile commitment against receipt',
      description: 'Build a settlement view that separates the obligation from the money that reaches the account.',
      steps: [
        'Write the gross advance as the base figure and label it as a base, not as available cash.',
        'Multiply by the factor and record the purchased amount as the obligation the owner is agreeing to remit.',
        'List every deduction with its recipient and mark which deductions have a release condition.',
        'Subtract deductions from the base to get net proceeds, then compare that figure with the amount actually deposited.',
      ],
    },
  },
  '22': {
    explanation:
      'A factor is a multiplier on a funded base, and an annual percentage rate is an annualized measure of cost built from amounts, fees and the timing of payments. They answer different questions, and one cannot be derived from the other by arithmetic on the multiplier. A factor of 1.3 says the owner remits 65,000 USD on a 50,000 USD base; it does not say what the cost is per year, because nothing in the multiplier encodes how long the money is outstanding. The same purchased amount collected over six months and over twelve months has very different annualized economics, and the difference is duration, not the factor. New York disclosure rules address finance-charge and annual percentage rate calculations for applicable offers, which is a signal that the calculation is defined by rule rather than by convention. The practical rule follows from that: do not call a factor interest, do not subtract one and label the remainder an APR, and do not annualize by guessing a term. State the dollar cost and the schedule, describe the annualized measure only as the provider disclosure, and compare like with like.',
    example:
      'Harbor is offered a 1.3 factor on a 50,000 USD base, producing a 65,000 USD purchased amount before deducted fees are considered. That statement is complete as a description of what is owed and silent on annualized cost. If the 65,000 USD is collected over 100 scheduled debit days, the money is outstanding for roughly a quarter of a year; if the same total is collected over 200 debit days, it is outstanding about twice as long, and the annualized cost of the same dollar total is materially different. The advisor therefore presents two facts side by side: the dollar amount above the base, and the schedule that determines duration. The advisor does not invent an annual figure from an incomplete calendar, and does not describe a factor as a rate of interest. If the owner wants an annualized number for comparison, the request goes to the provider for its compliant disclosure, and the advisor treats that disclosure as the comparison source.',
    depth: {
      definitions:
        'A factor rate is a decimal multiplier applied to a base amount to produce an agreed remittance total. Interest is a charge computed against an outstanding balance over time. An annual percentage rate is an annualized cost measure defined by applicable rules, built from amounts, charges and the timing of advances and payments. Duration is how long the money is actually outstanding. A disclosure is the provider statement of cost required by the applicable rule for that product.',
      mechanism:
        'Timing is the ingredient a factor cannot carry. Annualizing requires knowing when money arrived and when each payment left, because cost per year is a function of the balance outstanding over time. A fixed total collected quickly produces a high annualized figure and a low total; the same total collected slowly produces a lower annualized figure and the same total spread over a longer commitment. That is why an annualized measure and a dollar total can move in opposite directions and both be correct descriptions of the same offer. Naming the measure you are using, and refusing to convert between them without the inputs, is the whole discipline.',
      secondExample:
        'A fictional owner holds two offers. The first asks 1.25 on a 40,000 USD base collected over 90 debit days, so the total is 50,000 USD. The second asks 1.22 on the same base collected over 180 debit days, so the total is 48,800 USD. The second has the lower factor and the lower total, yet the money is outstanding twice as long, so an annualized view of the second can be higher than an annualized view of the first even though fewer dollars are paid in total. Neither number is wrong; they answer different questions. The advisor shows both columns, says which measure is which, and lets the owner choose on the basis of the commitment he can carry rather than on a single number that appears to settle the matter.',
      mistake:
        'The recurring error is converting a factor into an annual rate with a subtraction: 1.3 minus 1 equals 0.3, presented as thirty percent per year. That result ignores duration entirely, and it produces a figure that is simultaneously too high for a fast collection and too low for a slow one. The correction is to refuse the conversion and give the two facts that are known: the dollar cost and the schedule. A second error is to annualize using the estimated term printed in a brochure instead of the schedule in the agreement. A third is to compare a factor-based offer against an interest-based offer on the headline numbers, which pairs two different measures and calls the result a comparison.',
      application:
        'In a merchant conversation, answer the question behind the question. The owner asking whether a factor is an annual rate usually wants to compare offers, so give him a comparison that works: dollar cost, schedule, total commitment, and the cash-flow shape of each week. Where a provider supplies a compliant annualized disclosure, present that figure as the provider statement and cite it. Never fabricate an annual figure to fill a gap, and never let a factor be called interest in a note that a reviewer or a merchant may later rely on. If a reviewer asks why no APR is shown, the answer is that the measure belongs to the provider disclosure, and the file shows the request for it.',
      summary:
        'A factor multiplies a base; an annualized rate needs amounts, fees and timing, so never subtract one and call the result an APR.',
    },
    readings: [
      {
        title: 'CFPB: 12 CFR Part 1026, Truth in Lending (Regulation Z)',
        url: 'https://www.consumerfinance.gov/rules-policy/regulations/1026/',
        note: 'Read the sections on finance charge and annual percentage rate to see how much input the calculation requires. The point for this lesson is the number of inputs, not the consumer scope of the rule.',
      },
      {
        title: 'CFPB: What is a payday loan?',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-payday-loan-en-1567/',
        note: 'A short example of a fee-based product described in more than one cost measure, including an annualized figure. Useful for seeing why two measures of the same charge can differ so widely.',
      },
    ],
    visual: {
      title: 'Two measures, one offer',
      description: 'A comparison page that keeps the dollar total and the annualized measure separate and names which is which.',
      steps: [
        'Record the base, the factor and the purchased amount as dollar facts with no annual interpretation.',
        'Record the schedule: start date, number of debit days and the amount collected per debit day.',
        'State duration from the schedule rather than from a brochure estimate or an assumed month count.',
        'Cite any annualized figure as the provider disclosure, and never compute one from the factor alone.',
      ],
    },
  },
  '23': {
    explanation:
      'A daily remittance schedule is a calendar, not an average. Three conventions look interchangeable and are not: business days exclude weekends and holidays, calendar days do not, and a schedule that debits on specific weekdays produces different month totals depending on how those weekdays fall. Two more details change the arithmetic. The start date determines when the first debit lands, which can pull or push the first collection past a payroll date. The treatment of a failed payment determines whether a missed debit is presented again, rolled forward, or counted as an event of default. Our illustration assumes exactly one remittance on each specified debit day; it is not a legal promise of a fixed term, because a sales-based schedule can run longer or shorter than the estimate. Applicable state disclosure rules address payment frequency and estimated duration for that reason. The operating consequence is that a monthly average hides the week that fails. Budgeting every month as four debit weeks understates the months with five, and it cannot see a collision between two debits and a payroll in the same week.',
    example:
      'Assume a 65,000 USD remittance collected across 100 scheduled debit days, which is 650 USD per debit day. Five debit days produce 3,250 USD, and a twenty-debit-day month produces 13,000 USD. A month with twenty-three debit days produces 14,950 USD, which is 1,950 USD more than the twenty-day month for the same calendar month of groceries, rent and payroll. Neither figure is a universal monthly equivalent, because the debit days are distributed by convention rather than by month length. Now place the first debit day on the same date as the largest payroll run and the month develops an overdraft in its first week while still ending positive on average. That is the reason the advisor builds the actual calendar, marks the collector dates, and reconciles the remaining balance after each debit rather than after each month.',
    depth: {
      definitions:
        'A debit day is a date on which the provider is entitled to collect a scheduled amount. A business day excludes weekends and stated holidays. A calendar day includes all dates. A holiday calendar is the set of dates a provider treats as non-collection days. Re-presentment is the provider attempt to collect a failed debit again, on its own terms. Estimated duration is the projected period over which a variable schedule is expected to complete.',
      mechanism:
        'Frequency converts a total obligation into a cash-flow shape. With a fixed total and a fixed per-debit amount, the number of debit days in a given month is decided by the calendar, so month totals vary even though the daily amount does not. Each skipped holiday pushes collection into a later date and can stack two collections close together afterwards. A failed debit interacts with the rest of the calendar: if it is re-presented two days later, the owner may face both the re-presented amount and the next scheduled amount in the same week. Modeling the month at the debit-day level is therefore not precision for its own sake; it is the only way to see the collision before it happens.',
      secondExample:
        'A fictional owner has payroll on the first and fifteenth, a rent debit on the third, and an advance that collects on business days only. In a month beginning on a Thursday, the sequence is four collections in the first five calendar days, two of them landing on the day before payroll and the day after. Repeating the same month with a schedule that collects on calendar days adds a weekend collection on the fourth, which is the only day of the week the account has no payroll cushion. The two schedules obligate a similar total for the month and behave differently on one date. The advisor builds both calendars, prints the lowest projected balance for each, and shows the owner the single date on which the two differ rather than an averaged monthly figure for each.',
      mistake:
        'The usual mistake is arithmetic that assumes four debit weeks per month. A year has about 52 weeks, so twelve four-week months account for 48, leaving four weeks unbudgeted, and those four weeks appear as unexplained shortfalls. The correction is to count the actual debit days for the specific month from a real calendar. A second mistake is to assume a holiday will be skipped rather than shifted, when the shifted collection often lands closer to a payroll obligation. A third is to treat a failed debit and its re-presentment as one event, which understates the following week and can produce the overdraft the model was meant to prevent.',
      application:
        'Build the calendar before describing affordability. Mark payroll dates, tax deposit dates, rent and any other fixed debits, then mark every scheduled collection date from the agreement. Compute the running balance day by day for the coming four to six weeks and record the lowest point. Where a month has five collection dates, show that month rather than the average month. If the provider has not stated how a failed debit is handled, treat the answer as unknown and ask, because the re-presentment rule changes the worst week. Present the calendar to the owner as the working document, since it is the artifact he can check against his own bank account.',
      summary:
        'Daily schedules are calendars: count actual debit days, place payroll and holidays on the same page, and never budget four weeks per month.',
    },
    readings: [
      {
        title: 'CFPB: 12 CFR Part 1026, Truth in Lending (Regulation Z)',
        url: 'https://www.consumerfinance.gov/rules-policy/regulations/1026/',
        note: 'Look at the sections that require periodic statements and payment terms to be stated with enough specificity to be actionable. The relevant idea is that a schedule is a disclosure, not a marketing average.',
      },
      {
        title: 'SBA: Manage your finances',
        url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
        note: 'A practical guide to tracking money in and out as it happens. Read it for the operating habit that makes a debit-day calendar possible: dated records, reconciled to the bank account rather than to a monthly plan.',
      },
    ],
    visual: {
      title: 'Build the debit-day calendar',
      description: 'Convert a remittance schedule into a dated cash-flow page and find the low point before it happens.',
      steps: [
        'Copy every scheduled collection date from the agreement, including the stated first date and holiday convention.',
        'Mark payroll, tax, rent and other fixed debits on the same calendar.',
        'Compute the running balance after each event and record the lowest projected balance.',
        'Ask in writing how a failed debit is handled, and model the re-presentment date if the answer is that it is retried.',
      ],
    },
  },
  '24': {
    explanation:
      'Two collection designs get described with the same reassuring language and behave quite differently. Under a true percentage collection, the amount taken is a defined share of a defined revenue base, so receipts falling means the collection falls with them automatically. Under a fixed estimated debit, the amount is set by schedule, and any alignment with sales happens only through a reconciliation procedure that must be requested, evidenced and processed. Reconciliation is therefore a process rather than a feature: read the eligibility conditions, the evidence the provider requires, the deadlines for submitting it, how often it can be used, and what happens when receipts later recover or when an adjustment runs the wrong way. It also matters whether the contract allows the provider to adjust upward as well as downward. Nothing about the word guarantees same-day relief, and the legal character of a transaction is decided by its facts and terms rather than by a label on a page.',
    example:
      'Under an illustrative share arrangement, ten percent of 4,000 USD of eligible daily receipts is 400 USD, and ten percent of 3,000 USD is 300 USD, so the collection follows receipts without any request. Under a fixed schedule, the same day may still carry a 650 USD debit, and a fall in sales changes nothing unless the reconciliation procedure is invoked. If the agreement requires a written request with processor statements and a defined measurement window, then the realistic timeline is days to weeks rather than tomorrow morning. The task for the advisor is to state which design is in the contract, then to describe the concrete steps a request involves. Promising automatic relief where the contract requires a request is a misdescription, and telling an owner to simply stop the debit is worse, because unilateral nonpayment creates a default under most agreements.',
    depth: {
      definitions:
        'A revenue share is a collection calculated as a stated percentage of a defined receipts base. An eligible receipt is a receipt that the agreement includes in that base after its exclusions. A fixed estimated debit is a scheduled amount set in advance, sometimes derived from an estimate of future receipts. Reconciliation is the procedure by which collections are compared with actual receipts and adjusted. An adjustment is the resulting credit or additional charge. A true-up is a periodic settlement of the difference between what was collected and what the formula requires.',
      mechanism:
        'The designs differ in who carries the variance. In a percentage structure the provider absorbs the variance immediately, because the collection is computed from realized receipts. In a fixed structure the owner carries the variance until an adjustment is processed, which means the owner must find evidence, submit it inside a window, and wait for a decision. That is a transfer of timing risk, not a difference in kindness. The procedure also creates its own conditions: measurement windows decide which receipts count, exclusions decide which deposits are ignored, and frequency limits decide how often relief can be requested. Reading those clauses tells the owner how much protection he actually bought.',
      secondExample:
        'A fictional restaurant has a fixed weekly debit of 2,100 USD and a contract that permits one reconciliation request per calendar month, with processor statements attached and a five business day review period. In a slow month receipts fall thirty percent. The owner can submit one request with a statement covering the stated window and may see an adjustment inside about two weeks; the following week collections resume at the scheduled amount unless the agreement provides otherwise. Under a percentage arrangement on the same receipts the weekly collection would simply fall with sales. The comparison is not which product is better, but how much cash the owner must carry between the slowdown and the adjustment, and whether he can survive that interval without breaching another obligation.',
      mistake:
        'The error is to read the presence of the word reconciliation as an automatic reduction. It appears in contracts that require a request, exclude whole categories of receipts, and cap the number of adjustments per year. The correction is to read the procedure as a checklist and to tell the owner what the checklist requires before a slow month arrives. A second error is to advise an owner to cancel or block a debit in expectation of relief, which is a nonpayment event under the agreement. A third is to treat a refund or adjustment as a permanent change to the schedule when it is a one-time settlement.',
      application:
        'At the point of sale, ask which design the contract uses and get the answer in writing. If it is a percentage structure, identify the revenue definition and the exclusions, because that definition decides whether a deposit counts. If it is fixed plus reconciliation, collect the request channel, the evidence format, the deadline and the review period, and write them into the file as the procedure to follow in a slow month. Never represent a contractually conditioned adjustment as guaranteed, and never tell an owner to alter payments unilaterally. Where the provider response is slow, the advisor documents the request dates so the timeline is visible to anyone who later reviews the account.',
      summary:
        'A percentage share falls with receipts by design; a fixed debit changes only through a written reconciliation procedure with evidence, deadlines and limits.',
    },
    readings: [
      {
        title: 'CFPB: 12 CFR Part 1026, Truth in Lending (Regulation Z)',
        url: 'https://www.consumerfinance.gov/rules-policy/regulations/1026/',
        note: 'Read how the rule requires payment mechanics and variable terms to be described. The transferable point is that a term which changes must be documented with the circumstances that change it.',
      },
      {
        title: 'CFPB: Small business lending rule FAQs',
        url: 'https://www.consumerfinance.gov/compliance/compliance-resources/small-business-lending-resources/small-business-lending-collection-and-reporting-requirements/small-business-lending-rule-faqs/',
        note: 'Explains how small business credit terms are recorded in a standardized way. Useful for seeing why a written definition of a term beats a verbal characterization in a sales conversation.',
      },
    ],
    visual: {
      title: 'Classify the collection design',
      description: 'Decide whether the contract takes a share or a fixed amount, then write the exact procedure for a slow month.',
      steps: [
        'Read the collection clause and mark it as percentage of a defined base or a fixed scheduled amount.',
        'If percentage, write the revenue definition and every exclusion, since those decide which deposits count.',
        'If fixed, record the reconciliation request channel, required evidence, deadline, frequency limit and review period.',
        'Rehearse a slow month on paper, showing how many days of the fixed debit the owner funds before any adjustment lands.',
      ],
    },
  },
  '25': {
    explanation:
      'Cash-flow headroom is what remains in a period after the operating outflows included in the model and after the proposed obligation. It is a descriptive number about one arrangement, not a lender approval threshold, and it says nothing about suitability on its own. Three disciplines make the figure meaningful. First, state what is included, because a headroom calculated without tax reserves, owner draws or another lender debit overstates the room available. Second, test lower receipts without pretending that expenses fall proportionately, since rent, payroll minimums and debt service usually do not. Third, do not let a positive monthly or weekly average stand in for solvency on each day, because a single collision of dates can fail while the average holds. Seasonality is the most common place the model is too kind: a year that looks adequate can contain two months that are not. The correct output is not a verdict but a disclosure of the assumptions and the point at which the arrangement stops working.',
    example:
      'A fictional shop shows weekly receipts of 12,000 USD and included operating outflows of 8,500 USD, leaving 3,500 USD before financing. A proposed remittance of 3,250 USD leaves 250 USD, which is positive and thin. Now stress receipts by ten percent to 10,800 USD while holding costs fixed, which is the assumption that matters: room falls to 2,300 USD and the residual becomes negative 950 USD. That single arithmetic step changes the answer from tight to failing without any change in the offer. Add the tax reserve the owner has been funding quarterly and the base case also deteriorates, which is why the first discipline is to state what is included. The illustration assumes no other obligations, and the file must add them before the number is shown to anyone.',
    depth: {
      definitions:
        'Headroom is the residual after included outflows and the proposed obligation. A stress case is a scenario with less favorable receipts or costs than the base case. Fixed cost is an expense that does not fall when sales fall. A tax reserve is money set aside for an anticipated tax liability. Day-by-day solvency means each dated obligation is covered when it is due. Seasonality is the recurring pattern of receipts across a year.',
      mechanism:
        'Headroom moves with three inputs and only one of them is under the advisor control. Receipts vary, costs vary less, and the obligation is fixed once signed. Because the obligation is the part that cannot flex, every scenario that reduces receipts transfers the whole reduction into the residual. That is why a thin base case is not a mild problem: it means the arrangement works only in the scenarios where nothing goes wrong. Modeling a fall in receipts while holding costs constant is not pessimism, it is the assumption that produces a realistic floor, because a ten percent sales decline rarely produces a ten percent decline in rent.',
      secondExample:
        'A fictional owner has a base case residual of 900 USD weekly and argues that a slow month is unlikely. The advisor builds three columns instead: receipts down ten percent, down twenty percent, and one column where a single large customer pays ten days late. In the first column the residual is 200 USD, in the second it is negative 500 USD, and in the third the weekly figure is positive while the midweek balance goes negative because payroll lands before the delayed receipt. The third column is the one a weekly average never shows, and it is usually the reason an otherwise reasonable arrangement fails. The advisor writes the failure threshold into the file: the arrangement works above a stated weekly receipt level, and below it the owner needs a different structure.',
      mistake:
        'The error is to treat a positive base case as evidence of safety, and to say so before the stress case is run. The correction is to run the downside first and present the base case as the optimistic boundary of a range. A second error is to reduce expenses in the stress case by the same percentage as receipts, which manufactures headroom that will not exist. A third is to omit the tax reserve or an owner draw, producing a figure that is comfortable and dishonest. A fourth is to answer the safety question at all, when the defensible answer is a statement about the assumptions and the threshold.',
      application:
        'Build the model in a fixed order. State included outflows line by line, mark any excluded item and why. Apply the proposed obligation at its real frequency, not a monthly average. Run receipts down ten and twenty percent with costs held constant. Overlay the day-by-day calendar for the worst week. Then write two sentences: the arrangement leaves a stated residual under these assumptions, and it fails below a stated receipt level. Where the answer is a smaller amount or a different structure, say that, and where the honest answer is that further review or no financing is appropriate, say that too.',
      summary:
        'Headroom is residual cash after stated outflows and the obligation, so disclose inclusions, stress receipts with costs held flat, and give the level at which it fails.',
    },
    readings: [
      {
        title: 'SBA: Manage your finances',
        url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
        note: 'Read the sections on forecasting and monitoring cash position. The practical value is the habit of comparing plan to actual regularly, which is how a headroom model stays honest after funding.',
      },
      {
        title: 'SBA: Pay taxes',
        url: 'https://www.sba.gov/business-guide/manage-your-business/pay-taxes',
        note: 'Useful for the reserve item that models most often leave out. Read the employer withholding and deposit obligations and note how they behave like a fixed cost that does not fall with sales.',
      },
    ],
    visual: {
      title: 'Run the downside first',
      description: 'A stress sequence that states its inclusions and ends in a threshold rather than a verdict.',
      steps: [
        'List every included outflow and mark excluded items with a reason, including tax reserves and owner draws.',
        'Apply the proposed obligation at its real frequency rather than as a monthly average.',
        'Reduce receipts by ten and twenty percent with costs held constant and record the residual in each column.',
        'Write the receipt level below which the arrangement fails, and place the worst week on a dated calendar.',
      ],
    },
  },
  '26': {
    explanation:
      'Consolidation arithmetic answers one question: from today, which option requires less cash over the remaining life of the commitment, and when. The trap is to compare a new schedule against the historical cost of the old borrowing, or to compare against amounts already paid, both of which make the replacement look better than it is. The correct base is the sum of every remaining outflow on the old obligations measured from the funding date. Against that, list every future payment required by the replacement, including any payoff fee, origination deduction or servicing charge, and count each obligation once. A payoff amount belongs in the replacement column and must not also appear as a future old debit. Consumer guidance warns that a lower payment over a longer term can cost more overall, and the warning holds as arithmetic in a commercial file even though the consumer protections around it do not transfer. Relief and total cost are two facts, and a truthful comparison states both, this arithmetic illustration is not an offer and it is not a regulatory annual percentage rate calculation.',
    example:
      'An old schedule requires 3,000 USD weekly for twelve remaining weeks, which is 36,000 USD from today. A replacement requires 1,500 USD weekly for twenty-eight weeks, which is 42,000 USD. The weekly relief is 1,500 USD and the additional total future outlay is 6,000 USD. Both statements are true, and each one alone misleads. The relief arrives immediately, while the cost of the relief is paid across the second half of the replacement term, after the original twelve weeks would have ended. If the replacement also requires a 900 USD payoff processing fee, the total becomes 42,900 USD and the extra outlay 6,900 USD, and the comparison must show that rather than the cleaner figure. The example assumes the replacement fully retires the old obligations and that no other costs exist, so the file needs payoff confirmations before these figures are described as final.',
    depth: {
      definitions:
        'Total future outlay is the sum of every payment still required from today under an option. Remaining schedule is the set of dated payments left on an existing obligation. Relief is the reduction in the periodic payment. Payoff amount is the figure required to satisfy an obligation on a stated date. Double counting is counting the same obligation twice, once as paid off and once as a future debit. Break-even week is the week after which the replacement has cost more than the old schedule would have.',
      mechanism:
        'The two options differ in the distribution as well as the sum. The old schedule concentrates payments into a short period, so it is expensive weekly and ends sooner. The replacement spreads a larger total across more weeks, so it is cheaper weekly and runs longer. Because the shapes cross, the replacement is better for cash in the early weeks and worse in total afterwards. Adding the numbers over time, rather than comparing a single weekly figure, is what exposes the crossover. Identifying the break-even week converts an abstract trade-off into a date an owner can reason about: before that date the replacement helps, after it the replacement costs more.',
      secondExample:
        'A fictional owner faces two old obligations with different tails: one ends in six weeks and one in twenty. A replacement runs thirty weeks and reduces the combined weekly figure by 40 percent. In the first six weeks the replacement is clearly lighter. From week seven to twenty the comparison narrows because only one old debit remains. From week twenty-one to thirty, the replacement is the only obligation left and the owner pays something where he would have paid nothing. Total future outlay across the whole comparison favors the old schedules by a material amount. That is the shape a reviewer should see, and the advisor draws it as three dated bands rather than as one average weekly saving.',
      mistake:
        'The classic mistake is to compare the new payment with the sum of old payments as if both ran for the same length of time. That comparison is a cash-timing statement presented as a cost statement. A second mistake is to include the original fees and interest already paid as part of the old option cost, which double counts history. A third is to add a payoff figure to the replacement cost while also leaving the old debit in the old column, inflating the old cost and flattering the replacement. The discipline is one dated list per option, an explicit funding date, and a rule that an obligation appears exactly once in each column.',
      application:
        'When a consolidation is proposed, ask for the payoff quotes and the replacement schedule, then build two dated lists from the funding date. Total each, compute the difference, and name the break-even week. Then turn to capacity: does the owner carry the longer commitment through a slow season, and what happens if receipts fall after the old schedule would have ended? Include any payoff processing fee, because a fee that is described as administrative is still cash. Present the relief and the extra total in the same paragraph, since a comparison that states only one of them is a sales document rather than an analysis.',
      summary:
        'Compare dated future outflows from today: relief can be real while the replacement costs more in total, so state both and name the break-even week.',
    },
    readings: [
      {
        title: 'CFPB: What do I need to know about consolidating my credit card debt?',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-do-i-need-to-know-if-im-thinking-about-consolidating-my-credit-card-debt-en-1861/',
        note: 'Read the cautions about longer terms and added fees in consolidation offers. The setting is consumer credit, so borrow the arithmetic and the questions rather than the statutory protections.',
      },
      {
        title: 'CFPB: What is the difference between credit counseling and debt settlement, debt consolidation, or credit repair?',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-credit-counseling-and-debt-settlement-debt-consolidation-or-credit-repair-en-1449/',
        note: 'A short taxonomy that keeps categories distinct. Useful because consolidation is often sold as if it were settlement or repair, and the three have different costs and different consequences.',
      },
    ],
    visual: {
      title: 'Two dated columns',
      description: 'Build both options from the funding date, total them, and locate the week the replacement stops helping.',
      steps: [
        'Set the funding date and list every remaining payment on the old obligations after that date.',
        'List every future payment on the replacement after the same date, including payoff fees and deductions.',
        'Total each column and compute the difference, then identify the break-even week where the replacement overtakes the old schedule.',
        'Check that each obligation appears once per column and that no payoff amount is also counted as a future debit.',
      ],
    },
  },
  '27': {
    explanation:
      'Layered funding means more than one obligation collecting from the same bank account at the same time. In that setting the number that matters is net bank outflow for a period, computed as all old debits plus all new debits minus new disbursements actually received in that period. The subtraction is not an accounting detail: new disbursements are financing inflows, so they reduce the net outflow of the bank account while they arrive, and they do not count as operating revenue, do not retire the old obligations and are not forgiven balances. The marketing usage in the industry source describes arrangements where deposits are timed to help meet existing debits, which is evidence of how the structure is sold and not a uniform contract. The stress test follows directly from that. Remove the promised inflow while both sets of debits remain, and compute the same week again. If the account fails in that scenario, the arrangement depends on continued disbursement rather than on a reduction in what is owed.',
    example:
      'A fictional owner has old weekly debits of 7,000 USD and a new weekly debit of 4,000 USD, so gross outflow is 11,000 USD per week. A new funder deposits 6,500 USD in the same week, which makes the net outflow 4,500 USD. That looks like an improvement in the bank account, and it is, for as long as the deposits arrive. Now stop the deposit while both obligations remain: the outflow returns to 11,000 USD with no offset, which is 4,000 USD worse than the position before the new arrangement began. This is a one-period stress illustration and not a total cost calculation, because it does not include the cost of the new obligation over its full term. The advisor shows the three columns together, since a single net figure in the good week is what makes the arrangement look safe.',
    depth: {
      definitions:
        'A layer is an additional financing position taken while existing positions remain open. Net bank outflow is all debits less all financing disbursements received in the same period. A disbursement is money released to the owner under the new agreement. A conditional deposit is a disbursement that may be withheld if a stated condition fails. Stacking is the practice of adding a position over existing obligations. A stop date is the date from which an inflow is assumed absent.',
      mechanism:
        'The account sees only the net of what leaves and what arrives, which is why layering can feel like relief while obligations increase. Each new position adds a collection obligation and may add a periodic inflow that offsets it temporarily. The net figure improves while the inflow continues and deteriorates sharply when it stops, because the new debit does not stop with it. The mechanism therefore transfers timing risk to the owner and to the account, and it concentrates that risk in the week the conditions fail. Modeling the stop week is the only honest way to describe the arrangement, since the good week describes a state that the agreement does not guarantee.',
      secondExample:
        'A fictional merchant has two layers plus a bank line. Layer one collects 900 USD daily, layer two collects 600 USD daily, and the bank line requires a compensating balance that effectively traps 2,000 USD. A third position promises 3,000 USD weekly in deposits against a 2,300 USD weekly collection. In a normal week the account nets a small positive movement. In the week the third position suspends deposits on a condition, the account must carry 900 plus 600 daily plus the trapped balance, and the shortfall appears within two days. The page prepared by the advisor shows all three layers with their own collection frequency and their own condition, because two of the three have no inflow at all and one does.',
      mistake:
        'The error is to subtract a promised deposit as though it were already revenue, which understates the burden by the whole deposit amount. A second error is to describe the arrangement as a reduction in obligations when the old contracts are untouched. A third is to model only the good week and treat the stop scenario as unlikely, when the stop condition is often a single missed deposit or a closed account. The correction is a three-column page: gross outflow, adjusted outflow with inflow, and outflow after the inflow stops. Every column stays visible in the file, and the owner keeps a copy.',
      application:
        'When layering appears in a file, list each position with its collection frequency, its remaining balance, its conditions and its release terms. Then compute net bank outflow for a representative week and for the week after each inflow stops. If the numbers only work while the new deposits continue, say exactly that and identify what can interrupt them. Never describe a new disbursement as forgiveness, never suggest closing or changing an account to avoid a debit, and never present the net figure as a reduction in what is owed. Where the stop scenario fails, the honest recommendation is a smaller structure, a payoff of one position, or no new financing.',
      summary:
        'In layered funding the account nets old debits plus new debits minus arrivals, so test the week the inflow stops while both obligations continue.',
    },
    readings: [
      {
        title: 'CFPB: Debt collection',
        url: 'https://www.consumerfinance.gov/consumer-tools/debt-collection/',
        note: 'Covers how obligations are pursued and what a consumer can ask for. Read it for the practical point that an obligation is not reduced by a payment arrangement made alongside it.',
      },
      {
        title: 'CFPB: 12 CFR Part 1026, Truth in Lending (Regulation Z)',
        url: 'https://www.consumerfinance.gov/rules-policy/regulations/1026/',
        note: 'Useful for the disclosure logic behind payment terms. The lesson borrows the idea that a scheduled amount and its frequency must be stated, not estimated, when a burden is described.',
      },
    ],
    visual: {
      title: 'Three-column burden test',
      description: 'Show gross outflow, adjusted outflow and the outflow after the promised arrivals stop.',
      steps: [
        'List every existing position with its collection frequency and its remaining balance.',
        'Total all old debits and add the new debit to produce gross bank outflow for a representative week.',
        'Subtract only disbursements actually received under the schedule and label the result as an adjusted outflow.',
        'Remove the new inflow, keep both sets of debits, and record the resulting shortfall date.',
      ],
    },
  },
  '28': {
    explanation:
      'Invoice factoring produces two receipts, and the second one is the one owners forget. The first is the advance: a stated percentage of the invoice face value paid shortly after the invoice is accepted. The remainder is held as a reserve and released only after the customer pays the invoice in full, less the stated fee. Face value is therefore not immediate usable cash, and the reserve is not automatically a fee. The distinction matters because the two have different remedies: a fee is money the owner will not see, while a reserve is money held until a condition is met, and the condition can fail. Agreements add terms that change the arithmetic: recourse provisions that require the owner to buy back an uncollected invoice, additional charges, dispute adjustments, and interest or fee accruals for slow payment. New York treats factoring as its own commercial disclosure category, which is a reminder that the pricing of this product is a matter of regulation and contract rather than of one standard formula. Read the release conditions before showing a net figure.',
    example:
      'In a fictional factoring illustration, an invoice has a face value of 20,000 USD and the advance rate is eighty percent, so the owner receives 16,000 USD at the start. One fee is assumed at three percent of face value, which is 600 USD. When the customer pays in full, the reserve is released as 20,000 minus 16,000 minus 600, which is 3,400 USD, so the total received across both receipts is 19,400 USD. That total holds only if collection is full and no other charges exist. If the customer pays sixty days late and the agreement accrues a charge for the delay, the second receipt shrinks; if the customer disputes part of the invoice, the reserve may be reduced by the disputed amount; if the arrangement is with recourse, an unpaid invoice may require the owner to return the advance. Those are not pessimistic variations of the illustration, they are the ordinary operating cases the agreement covers.',
    depth: {
      definitions:
        'Face value is the amount stated on the invoice. The advance rate is the percentage of face value paid at the start. The reserve is the withheld remainder released after collection. Recourse means the owner remains responsible for an invoice that is not paid. Non-recourse limits that responsibility under stated conditions. A dispute adjustment is a reduction applied when the customer contests part of an invoice. The release condition is the event that must occur before the reserve is paid.',
      mechanism:
        'The two-receipt structure allocates collection risk between the parties through timing. The factor pays early and holds back enough to protect itself if collection is slow, partial or contested. When the customer pays, the held amount is reconciled: fee out, reserve to the owner. When the customer does not pay, the agreement decides who absorbs the loss, and recourse terms usually return it to the owner along with the advance. That is why the cash flow of the owner depends on the customer payment date as much as on the advance rate, and why an aging report is the central document rather than a supporting one.',
      secondExample:
        'A fictional supplier factors three invoices of 12,000 USD each at an eighty-five percent advance with a two percent fee. Two customers pay within thirty days and one pays at ninety-five days after disputing a delivery shortage on a quarter of the invoice. The first two reconcile cleanly: 10,200 USD advanced and 1,560 USD reserved, less 240 USD fee each, so 1,320 USD released per invoice. The third reconciles partially: the disputed quarter is deducted from the amount collected, so the reserve release falls and the owner may owe the factor a difference if the advance exceeds the collected portion. The owner who budgeted on three clean reserves is short by the disputed amount plus any delay charge, and the shortfall arrives weeks after the cash was spent.',
      mistake:
        'The mistake is treating the reserve as a fee and writing off the second receipt in the plan, which leads an owner to borrow more than needed or to promise a vendor money that is real but late. The opposite mistake is treating the reserve as certain and spending it before collection. The correction is to model the reserve as a dated receipt with conditions attached. A second error is to ignore recourse, which turns an unpaid invoice into a repayment obligation the owner did not plan for. A third is to compare a factoring advance rate with the cost of a loan without accounting for the second receipt and the collection conditions.',
      application:
        'Build a two-line ledger per invoice: the advance received and the reserve expected, each with a date and a condition. Then stress one line by assuming the customer pays thirty days late, and stress another by assuming a partial dispute. Ask for the recourse terms in writing and identify which customers are concentrated enough to matter. Present total received across both receipts as the honest number, and never quote the advance as if it were the whole value of the invoice. Where a broker or factor offers same-day cash, the question is what the second receipt looks like and when it lands.',
      summary:
        'Factoring pays an advance now and a reserve after full collection, so reconcile the second receipt and read the recourse and dispute terms first.',
    },
    readings: [
      {
        title: 'Uniform Commercial Code, Article 9, section 9-102: definitions',
        url: 'https://www.law.cornell.edu/ucc/9/9-102',
        note: 'The statutory definitions section that establishes what an account and a payment intangible are in secured transactions. Read the definitions to see why an invoice is property with a legal identity, not merely a document in a file.',
      },
      {
        title: 'Uniform Commercial Code, Article 9, scope',
        url: 'https://www.law.cornell.edu/ucc/9',
        note: 'Article 9 as published at Cornell. Skim the structure to see how a claim to receivables is created and made public, which is the legal frame behind a factoring or reserve arrangement.',
      },
    ],
    visual: {
      title: 'Two receipts, one invoice',
      description: 'Track the advance and the reserve separately, with the conditions that decide the second receipt.',
      steps: [
        'Record the invoice face value, the advance rate and the amount actually advanced on a stated date.',
        'Record the stated fee and compute the reserve as face value minus advance minus fee.',
        'Write the release condition and the collection date, then add a stress line for a late or partially disputed payment.',
        'Check the recourse clause to see who bears the loss if the customer never pays.',
      ],
    },
  },
  '29': {
    explanation:
      'A revolving line of credit has an availability figure and a cost figure, and both require the convention to be stated before either is used in a comparison. Simplified availability is the credit limit minus the outstanding balance, before any reserve requirement, hold or restriction the lender applies. Availability is not a lump sum and not a promise of a disbursement: it is a maximum at a moment, and a lender may impose conditions on drawing it. Simple interest needs four inputs rather than one: a balance, an annual nominal rate, a day count, and a convention for how the rate is applied to that count. Fees and compounding change the actual cost. For that reason a simple-interest result should never be presented as an annual percentage rate, which is a defined measure produced under applicable disclosure rules. Verify the lender documents and the applicable disclosures rather than describing a convention as a product feature. The discipline is to state the assumption in the same sentence as the result.',
    example:
      'Example A is availability: a limit of 50,000 USD less a drawn balance of 22,000 USD leaves 28,000 USD before any reserve or restriction, and that is all the figure claims. Example B is cost, treated separately: a constant balance of 24,000 USD at a nominal annual rate of twelve percent for thirty days on an actual over 360 convention produces 240 USD. The convention is that the annual rate is divided by 360 and multiplied by the thirty days actually elapsed, and the balance is assumed constant for the entire period. No fees, no compounding and no balance changes are assumed. If the owner draws another 5,000 USD on day ten, the result changes, and if the lender charges a draw fee, the cost of using the line rises even though the interest figure does not. Keeping the two examples apart matters because merging them invites a claim that a convention has proven total cost.',
    depth: {
      definitions:
        'The credit limit is the maximum principal the lender will allow outstanding. The drawn balance is what is currently owed. Availability is the difference between them before restrictions. A reserve requirement is a portion of the limit the lender withholds from availability. The day count convention defines which number of days a year is used in the calculation. A nominal annual rate is the stated rate before fees and compounding are considered.',
      mechanism:
        'Revolving credit converts use into cost by the day. Interest accrues on the outstanding balance for the actual number of days it exists, so a balance drawn for ten days costs about a third of the same balance drawn for thirty. Repayment restores availability, which is what distinguishes a line from a lump-sum advance: the owner can reuse the limit, and the cost tracks the usage pattern rather than the facility size. Fees attach to events instead of to balances, so they behave differently: a draw fee makes small frequent draws expensive, while an annual or maintenance fee makes an unused line expensive. Comparing two lines requires both the usage assumption and the fee schedule.',
      secondExample:
        'A fictional owner compares two lines. Line one has a 60,000 USD limit, a ten percent reserve, a fourteen percent nominal rate and no draw fee. Line two has the same limit, no reserve, a twelve percent nominal rate and a one percent draw fee. Availability on line one is 54,000 USD rather than 60,000 USD because of the reserve. For an owner who draws 20,000 USD once and holds it for forty-five days, line two is cheaper on rate. For an owner who draws 3,000 USD four times a month and repays quickly, the draw fee on line two can exceed the rate difference, and the effective cost of use inverts. The advisor states the usage assumption on the page, because without it neither line has a defensible ranking.',
      mistake:
        'The common mistake is to subtract one from a rate calculation and to present the result as an annual percentage rate, or to use a simple-interest figure as if it were total cost. Both mislabel a convention as a disclosed measure. A second mistake is to quote availability as though it were a committed disbursement, which is what an owner hears and acts on when placing a vendor order. A third is to ignore reserves: a ten percent reserve on a 60,000 USD limit removes 6,000 USD from what the owner can draw, and that difference is not visible in the headline limit. The correction in every case is to name the assumption in the same sentence as the number.',
      application:
        'When describing a line, give three separate sentences. Availability equals limit minus drawn balance minus any reserve, stated as of a date. The interest illustration assumes a stated balance, rate, day count and period, and is not a total cost. Fees are listed separately with the events that trigger them. Then ask what the owner actually needs and when, because a line answers a repeating shortfall while a lump sum answers a one-time need. Nothing here is a substitute for the lender documents, and the applicable disclosures are the source for any annualized measure used in a comparison.',
      summary:
        'State the convention: availability is limit minus drawn balance before restrictions, and simple interest needs a balance, a rate, a day count and a period.',
    },
    readings: [
      {
        title: 'CFPB: 12 CFR Part 1026, Truth in Lending (Regulation Z)',
        url: 'https://www.consumerfinance.gov/rules-policy/regulations/1026/',
        note: 'Read the open-end credit sections for how a revolving facility and its cost are described in a regulated disclosure. The useful lesson is the separation of availability, balance and cost measure.',
      },
      {
        title: 'SBA: Loans',
        url: 'https://www.sba.gov/loans/',
        note: 'An overview of the main loan programs and what each is designed for. Read it to compare a revolving product against a term product on use and duration rather than on a headline rate.',
      },
    ],
    visual: {
      title: 'Separate availability from cost',
      description: 'Two working examples that never merge into a single figure, each with its assumptions printed beside it.',
      steps: [
        'Compute availability as limit minus drawn balance, then subtract any reserve and date the result.',
        'Set out the interest illustration with balance, nominal rate, day count and number of days all visible.',
        'List each fee separately with the event that triggers it, including draw and maintenance charges.',
        'Fix the usage assumption before comparing two lines, since a ranking without usage is not a comparison.',
      ],
    },
  },
  '30': {
    explanation:
      'A payment schedule is only a complete cost description if it includes the amounts that do not appear in the recurring installment. Two items are routinely left out: the final payment, which under a balloon structure can be larger than several installments combined, and the upfront cash required at signing. Equipment transactions add a third item, the end-of-term choice between buying the asset and returning it, which is a cost when exercised and a decision when not. A total-outlay audit adds everything that will actually leave the owner: upfront amounts, every scheduled installment, and the buyout or the balloon. The examples here isolate arithmetic and are not amortization quotes, market prices or advice. Lease classification, ownership and disclosure obligations depend on the actual agreement and the applicable rules, and a description that skips them is incomplete even when the arithmetic is right. The forecast discipline is equally plain: never assume a future refinance or renewal will be available to cover the final balance, because that assumption converts a known obligation into a hope.',
    example:
      'Example A assumes a 30,000 USD principal with no interest and no fees, repaid across 48 principal payments of 500 USD. Forty-eight payments of 500 USD reduce principal by 24,000 USD, leaving a balloon of 6,000 USD due at the end. An owner who budgets only the 500 USD installment has omitted a final payment twelve times the size of one installment. Example B is an equipment lease with 10,000 USD due upfront, 48 monthly payments of 1,000 USD, and a 2,000 USD buyout at the end. The cash outlay is 10,000 plus 48,000 plus 2,000, which is 60,000 USD before tax, insurance, maintenance or any end-of-term charges for condition. Both examples are arithmetic only. If the owner intends to keep the equipment, the buyout is part of the cost; if the owner intends to return it, the obligation becomes a condition standard and a possible charge.',
    depth: {
      definitions:
        'A balloon payment is a final payment larger than the preceding scheduled payments. A buyout is the amount required to own the asset at the end of a lease term. Upfront cash is every amount due at signing, including the first payment, documentation charges and any security deposit. Total outlay is the sum of all cash the owner will part with. Lease classification is the legal and accounting treatment of the arrangement, which decides ownership and disclosure. A residual is the assumed end value of the asset in a lease.',
      mechanism:
        'Balloon structures keep the installment low by deferring principal to the end, so the affordability test is not whether the installment fits but whether the ending amount can be met from cash flow or replaced with new financing that is actually available. Leases keep the payment low by separating use from ownership: the owner pays for the use period and then faces a choice, and the buyout price plus the payments is the cost of owning. In both cases the recurring figure is a partial description, and the ending amount is where the cash-flow surprise lives. Amortizing the whole obligation across the full term would remove the surprise, which is exactly why comparing an amortizing quote with a balloon quote on installment size is not a comparison.',
      secondExample:
        'A fictional bakery compares two ways to acquire a 40,000 USD oven. Option one is a 60-month loan with level payments that fully amortize. Option two is a 48-month arrangement with payments thirty percent lower and a 12,000 USD balloon at the end. The installment comparison favors option two by a wide margin, and the total outlay comparison favors option one by a smaller but real margin. The relevant question for the bakery is what funds the 12,000 USD in month forty-eight: a refinance that may not exist, a seasonal peak that can be planned for, or a decision to sell the oven. Writing that answer down converts the balloon from an unexamined assumption into a scheduled event with a source of funds.',
      mistake:
        'The error is to compare options on the recurring installment and to treat the ending amount as a detail for later. It is the same error as omitting the upfront cash, which makes a lease look cheaper than a purchase by the amount paid at signing. A second mistake is to assume the lease will renew or the balloon will refinance on favorable terms, which removes the largest payment from the model by assumption. A third is to forget the costs that sit beside the financing, such as insurance, maintenance obligations and return-condition charges, which are real outlays under the agreement even though they are not interest.',
      application:
        'Audit any schedule in four lines: upfront cash at signing, the sum of scheduled installments, the ending amount, and any documented end-of-term charges. Total them and compare totals rather than installments. Then answer the funding question for the ending amount explicitly, and if the answer is a future refinance, mark it as an assumption rather than a plan. Add the non-financing outlays the agreement imposes. Present ownership as a decision with a price attached, and tell the owner what happens if the asset is returned in worse condition than the standard requires.',
      summary:
        'Total outlay includes upfront cash, every installment and the balloon or buyout, so never compare options on the installment alone.',
    },
    readings: [
      {
        title: 'SBA: 7(a) loans',
        url: 'https://www.sba.gov/loans/7a-loans/',
        note: 'Read the terms section for how a fully amortizing loan is described, including repayment structure. Useful as the contrast case for a balloon arrangement whose final payment is deferred.',
      },
      {
        title: 'CFPB: 12 CFR Part 1026, Truth in Lending (Regulation Z)',
        url: 'https://www.consumerfinance.gov/rules-policy/regulations/1026/',
        note: 'Look for how scheduled payments and final or balloon amounts must be disclosed. The lesson uses the disclosure logic rather than the consumer scope of the rule.',
      },
    ],
    visual: {
      title: 'Four-line total-outlay audit',
      description: 'Add the amounts that the recurring installment hides and answer the funding question for the ending balance.',
      steps: [
        'Write the upfront cash due at signing, including any first payment, documentation charge or deposit.',
        'Total the scheduled installments across the full term.',
        'Write the balloon or buyout amount as a dated obligation and name the source of funds for it.',
        'Add documented end-of-term charges and non-financing outlays such as insurance and maintenance obligations.',
      ],
    },
  },
  '31': {
    explanation:
      'An underwriting file is an evidence set, and its value comes from being both complete and true. Depending on the provider and the product, the file may need bank statements, financial statements, tax returns, a debt schedule, receivable and payable aging, and ownership records. SBA guidance is explicit that the documents vary with the lender and the circumstances of the loan, and its working capital program calls for timely financial and aging reports rather than a single historical snapshot. What none of that permits is rewriting reality. Statements are not altered, liabilities are not concealed, and revenue is not manufactured to move a file past a threshold. The professional response to a discrepancy is to explain it in the file, with evidence, in the place where a reviewer will look for the explanation. Deposits that exceed reported sales, owner transfers mixed into business receipts and disputed invoices are ordinary occurrences; each has a documented explanation, and each becomes a problem only when it is silent.',
    example:
      'Ridge applies with deposits that exceed reported sales for one month. The difference traces to a transfer from the owner personal account into the business account, and the bank statement shows it as an inbound transfer on a date when no customer invoices were outstanding. That is a reconciling item, and it is labeled as one with the transfer reference attached, so a reviewer sees an explained difference instead of an unexplained surplus. A second item is a catering invoice included in receivables that the customer disputes over a delivery shortage. The dispute is real and unresolved, so the aging report carries the invoice with a note and the amount is separated from the undisputed balance rather than quietly dropped. The owner asks whether the earlier advance could be left off the application because it might cause a decline. The answer is no, and the reason is not moral instruction but file integrity: an undisclosed obligation either surfaces in the bank statements anyway or becomes a servicing problem after funding.',
    depth: {
      definitions:
        'An underwriting file is the documented set of facts a lender reviews. A reconciling item is a difference between two records that has a stated explanation and supporting evidence. An aging report lists receivables or payables by age and status. Ownership records establish who controls the entity. A discrepancy is a mismatch between sources. An adverse action is the lender decision notice when credit is denied or reduced. Concealment is the omission of a material fact.',
      mechanism:
        'A reviewer triangulates. Deposits are compared with reported sales, debt service on the statements is compared with the declared debt schedule, and aging totals are compared with the balance sheet. Discrepancies are found because the sources are independent, so an altered statement usually creates a second inconsistency that did not exist before. That is why concealment is not merely improper but ineffective: it changes one source and leaves the other three to disagree with it. A documented explanation removes the disagreement, which is why explanation is the productive path even when it produces an honest decline.',
      secondExample:
        'A fictional contractor has two sets of statements because the prior bookkeeper recorded a large deposit as revenue twice in one quarter. The corrected statements show lower revenue. The honest file includes both, with a one-page reconciliation naming the entry, the correction and the effect. A second client has a pending tax payment plan that does not appear in the debt schedule initially supplied. Once it is disclosed, the debt service calculation changes and coverage falls below the provider stated minimum. The file says so, and the provider declines. The owner is disappointed, and he now has an accurate picture, a documented reason and a fixable item to address before reapplying rather than a funding that fails six weeks later when the payment plan debits the account.',
      mistake:
        'The mistake is to treat underwriting as persuasion rather than evidence, which turns a gap into an omission and an omission into a misrepresentation. A second mistake is to resubmit to another provider without disclosing what the first provider found, which produces a second decline and a record of inconsistency. A third is to assume a discrepancy will be understood, when a reviewer reads silence as concealment because silence is what concealment looks like. The correction is to write the explanation first, place it beside the item, and let the decision follow from the facts.',
      application:
        'Assemble the file from source documents, then reconcile it before submission. Bank deposits against sales, debt service against the debt schedule, aging totals against the balance sheet, and ownership against the entity records. For each difference, write one line naming the cause and the evidence, and attach it to the page that a reviewer will open. Never edit a statement, never omit a liability and never manufacture revenue. Where disclosure threatens approval, say so plainly and give the owner the honest choice, because an accurate decline leaves a reapplication path and an inaccurate approval does not.',
      summary:
        'Build the file from source documents, reconcile every difference and explain it in writing; disclose obligations rather than restructuring the story.',
    },
    readings: [
      {
        title: 'SBA: 7(a) loans',
        url: 'https://www.sba.gov/loans/7a-loans/',
        note: 'Read the eligibility and required information sections to see how lender requirements vary with the deal. It supports the point that the document list is deal-specific rather than fixed.',
      },
      {
        title: 'SBA: Manage your finances',
        url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
        note: 'Guidance on keeping records current and reviewing them regularly. Read it for the operating practice that makes an accurate file possible: reconciled records kept as they happen, not reconstructed at application.',
      },
    ],
    visual: {
      title: 'Reconcile before you submit',
      description: 'A four-way reconciliation that turns discrepancies into documented explanations instead of omissions.',
      steps: [
        'Compare total bank deposits with reported sales and list every difference by date and amount.',
        'Compare debt service appearing in the statements with the declared debt schedule.',
        'Compare aging totals with the balance sheet and mark disputed invoices with their status.',
        'Write a one-line explanation with evidence beside each difference and attach it where a reviewer will look.',
      ],
    },
  },
  '32': {
    explanation:
      'Sharing a funding file is a data-handling decision before it is a sales decision. Four practices follow from security guidance that applies to businesses holding personal information: know what data you hold and where it is, keep only what the purpose requires, protect it in transit and at rest, and dispose of it when it is no longer needed. Applied to a merchant file, that means a minimum necessary standard rather than a complete dump: the statements and records the specific provider requires for the specific product, sent through a verified secure channel, for a stated purpose. Consent has a scope, and the scope is what the owner actually agreed to. A casual conversation is not blanket authorization to circulate a file to a broker list, and a signature on one application is not permission to submit everywhere. Credit report access also requires a permissible purpose and the appropriate authorization under applicable rules. In real work the applicable privacy, authorization and retention obligations are confirmed with compliance rather than inferred, and this course never asks for passwords, bank login codes or sensitive records.',
    example:
      'An owner offers to text a bank password so the advisor can pull statements faster. The correct response is to decline, explain that credentials are never collected, and direct the owner to the provider verified secure upload or to download the statements himself. A second owner says to send the documents to anyone who might approve him. That instruction sounds like consent and is not, because it names no recipient, no purpose and no limit. The advisor instead lists the one or two providers being considered, states what each will receive, and asks for authorization for that list. A third owner says he wants only one lender to see the file. That is a scope restriction, and it must be recorded and honored, including by not forwarding the file to a backup lender on a hunch. If the process cannot honor the restriction, the advisor says so before collecting anything.',
    depth: {
      definitions:
        'Minimum necessary means limiting data to what the stated purpose requires. A secure channel is a transmission method the provider operates for receiving documents. Authorization is the owner permission for a defined recipient and purpose. Retention is how long a file is kept and where. Disposal is the documented destruction of data no longer needed. A permissible purpose is the legal basis required to obtain a consumer report. A data inventory is a list of the categories of personal information held and their locations.',
      mechanism:
        'Each copy of a file is a new exposure, so the number of copies is a risk decision rather than an administrative one. Shotgun submission multiplies copies, removes any control over who sees what, and creates an authorization trail that does not match what was collected. A scoped authorization keeps the recipient list small and the purpose explicit, which makes both the disclosure and the retention decision simple. Disposal matters for the same reason in reverse: a file kept after the purpose ends is exposure with no benefit. The mechanism is therefore count, purpose and duration, applied together, rather than a single act of sending.',
      secondExample:
        'A fictional broker receives a full financial package from an owner for a 40,000 USD request. The package includes three years of tax returns, statements and payroll reports. Of that, the selected provider requires six months of statements, the most recent return and an aging report, so the rest is not sent. Two other providers were discussed and neither was authorized, so nothing goes to them. The file is stored in the provider portal rather than in an email inbox, and the broker removes her local copy after the decision is recorded. A month later the owner asks what was shared and with whom; the answer is a short list and one purpose, which takes a minute to produce because the authorization named them.',
      mistake:
        'The mistake is to interpret a general instruction as authorization for every recipient, which converts enthusiasm into an uncontrolled disclosure. A second mistake is to collect credentials, which no legitimate process needs and which transfers the owner risk to the advisor. A third is to keep working copies indefinitely because they might be useful, which extends exposure past the purpose. The correction is a short written scope: recipients, purpose, documents, channel and retention. Anything outside that scope is a new decision rather than an extension of the old one.',
      application:
        'Before collecting anything, write the scope: which providers, which documents, which purpose, which channel, how long retained. Confirm the authorization matches that scope, and if the owner wants a narrower scope, record it and honor it. Decline credentials every time, and never move documents over consumer messaging apps. Where a second provider is later considered, treat it as a new authorization rather than as a continuation. Confirm applicable privacy, credit-report authorization and retention obligations with compliance, because the rules depend on the entity and the jurisdiction rather than on the advisor preference.',
      summary:
        'Share the minimum necessary over a verified channel, for a named recipient and purpose, and never collect credentials or shotgun a file.',
    },
    readings: [
      {
        title: 'NIST: Privacy Framework',
        url: 'https://www.nist.gov/privacy-framework',
        note: 'A voluntary framework organized around identifying, governing, controlling, communicating and protecting data. Read the function structure for the language of scoping data to purpose, which is what a file-sharing authorization should do.',
      },
      {
        title: 'CFPB: 12 CFR Part 1002, Equal Credit Opportunity Act (Regulation B)',
        url: 'https://www.consumerfinance.gov/rules-policy/regulations/1002/',
        note: 'Relevant to what information may be requested from an applicant and how it is used. Read the sections on information collection to see that even requesting data has rules attached.',
      },
    ],
    visual: {
      title: 'Scope the file before you collect it',
      description: 'A written scope turns a casual instruction into an authorization with a recipient list, a purpose and a retention period.',
      steps: [
        'Write the recipient list, the purpose and the specific documents required by that provider.',
        'Confirm the owner authorization matches that scope, and record any narrower restriction he wants.',
        'Send only through the provider verified secure channel, and never collect passwords or bank login codes.',
        'Set a retention end date and remove working copies once the decision is recorded.',
      ],
    },
  },
  '33': {
    explanation:
      'A personal guarantee and a security interest answer different questions, and an offer can contain both. A guarantee is a contractual promise that can create personal liability for an obligation if the wording says so, including for owners of an entity that borrowed the money. A security interest is a claim against specified collateral, granted by a security agreement, which allows a creditor to reach that property if the obligation is not performed. A UCC filing can give public notice of a claimed security interest, but the filing is not itself the agreement and does not settle what the claim covers or whether it is enforceable. Those questions need the underlying documents and legal review. Two phrases commonly mislead. An offer described as unsecured can still carry a personal guarantee, so the absence of collateral does not mean the absence of personal exposure. An offer described as requiring no property appraisal can still include a guarantee and a lien on business assets, because an appraisal is about valuation of real property, not about liability or collateral scope. Material terms are to be explained, not folded into a feature list.',
    example:
      'An offer sheet for a fictional restaurant states that no real-estate collateral is required. The same sheet includes a personal guaranty signed by both owners and a security agreement covering business assets, receivables and deposit accounts. Those statements are not contradictory, and together they describe the actual exposure: the home is not pledged, while the personal assets are committed by the guaranty and the business assets are encumbered by the security interest. An owner reading only the first sentence concludes that nothing personal is at risk, and that conclusion is wrong. The advisor separates the three questions in writing: what personal liability exists, what property secures the obligation, and what is filed publicly. Where a proposed UCC filing is mentioned, the owner should know that it becomes part of the public record and that its scope needs reading against the security agreement.',
    depth: {
      definitions:
        'A personal guarantee is a promise by an individual to answer for another party obligation. A guaranty is the document containing that promise. A security interest is a right in specified property that secures payment or performance. A security agreement is the contract granting it. UCC-1 is the standard financing statement used to give public notice of a claimed security interest. Collateral is the property subject to the interest. Unsecured describes an obligation with no collateral, not an obligation with no personal liability.',
      mechanism:
        'The two instruments reach different pools of value. A guarantee expands who can be pursued, so the creditor can look to an individual if the entity does not pay. A security interest expands what can be reached, so the creditor can look to specific property. Together they mean a default can reach both a person and property, and the filing makes the claim visible to other lenders and buyers. Priority between competing claims is a separate question decided by filing order, control rules and the character of the property, which is why a second position can be worth much less than its face amount even when the paperwork is in order.',
      secondExample:
        'A fictional contractor borrows through an entity. The loan documents include a limited guarantee capped at a stated amount, a security interest in equipment and receivables, and a UCC-1 filing. A second offer proposes no guarantee at all but a lien on all assets plus a personal guarantee in a side letter disclosed only in the closing package. On paper the second offer reads as friendlier; in substance the second reaches more property and duplicates personal exposure in a document the owner may sign without reading closely. The advisor compares the offers on three lines rather than one: who is liable, what secures, and what is filed. The side letter is the item that changes the answer, and it is found by reading the closing index rather than the summary page.',
      mistake:
        'The mistake is to equate an unsecured offer with a low-risk offer, when an unsecured offer with a full personal guarantee transfers the risk to the owner personally. A second mistake is to assume that a performance-based label removes personal liability, when the label describes the collection mechanism rather than the guarantee. A third is to sign a closing package without reading the guaranty and the security agreement, which is how owners discover liability after the fact. The correction is to read the guarantee as its own document, read the security agreement as its own document, and ask what will be filed and where.',
      application:
        'For every offer, produce three answers in writing. Who is personally liable, and is the guarantee full, limited or absent? What property secures the obligation, and is it business assets, receivables, equipment, deposit accounts or property? What is filed publicly, and against whom? Do not interpret enforceability or predict how a court would treat a clause; that is legal review. Do not describe a no-appraisal offer as unsecured, and do not describe a no-collateral offer as without guarantee until the documents are read. Where an owner says he did not know he signed personally, the close stops and qualified review begins.',
      summary:
        'A guarantee creates personal liability and a security interest encumbers property; unsecured does not mean no personal exposure, so read both documents and the filing.',
    },
    readings: [
      {
        title: 'Uniform Commercial Code, Article 9, section 9-102: definitions',
        url: 'https://www.law.cornell.edu/ucc/9/9-102',
        note: 'The definitions of account, security interest, and related terms used in secured lending. Reading them shows why a filing and a security agreement are distinct documents with distinct roles.',
      },
      {
        title: 'CFPB: Debt collection',
        url: 'https://www.consumerfinance.gov/consumer-tools/debt-collection/',
        note: 'Covers how an obligation may be pursued after default, including by parties other than the original creditor. Useful context for why a guarantee changes who can be contacted and pursued.',
      },
    ],
    visual: {
      title: 'Three questions per offer',
      description: 'Separate personal liability from collateral and from the public record for every offer reviewed.',
      steps: [
        'Read the guarantee clause and record who is personally liable and whether the guarantee is full, limited or absent.',
        'Read the security agreement and list the collateral categories it covers.',
        'Ask what financing statement will be filed, against which entity, and obtain a copy.',
        'Stop the process and route to qualified review when the owner says he did not know the guarantee existed.',
      ],
    },
  },
  '34': {
    explanation:
      'Stacking means adding financing on top of obligations that remain in place. It is a description of a fact, not a right: whether a new position is permitted depends on the existing contracts, the lien priorities and any required consents. Some agreements prohibit additional liens outright, some require notice, and some are silent, which is not the same as permission. The file work is assembly rather than argument. Collect each existing balance, its remittance schedule, a current payoff quote, any guarantee, and every restrictive covenant. Then obtain provider confirmation where consent is required and qualified legal review where the clauses are unclear. The verification step is the one most often skipped: a payoff quote is an amount good through a stated date, and a completion is only proven by written confirmation that the balance is zero and any lien or filing is released. An estimated balance is not a payoff, and a funded wire is not a release. Enforcement records in this area commonly involve hidden obligations and misdescribed costs, which a disclosed schedule is designed to prevent.',
    example:
      'Harbor carries a daily advance and a secured bank line. A new offer proposes a position that would sit behind both, and each payment looks manageable in isolation. The bank line agreement, however, restricts additional liens on receivables and requires written consent before another party takes a position against them. Adding the new money without that consent would breach the covenant even though every debit would clear. Separately, the daily advance has a stated balance that the provider describes verbally, and the payoff letter shows a different figure because it includes an accrued amount and expires in five business days. The advisor requests the written payoff, confirms that the release will be issued on payment, and holds the comparison until both documents exist. The recommendation waits on consent and on the payoff letter rather than on the owner enthusiasm.',
    depth: {
      definitions:
        'Stacking is adding a financing position while existing positions remain open. Priority is the ranking between competing claims to the same collateral. A covenant is a contractual restriction on the borrower conduct, such as taking additional debt or granting liens. Consent is the existing provider written permission for an action the agreement restricts. A payoff quote is the amount required to satisfy an obligation on a stated date. A release is the written confirmation that the obligation is discharged and any filing terminated.',
      mechanism:
        'Priority decides what a new lender can actually reach. A first position on receivables is worth more than a second, so a new lender either requires a subordination agreement or prices the risk into the cost. That is why stacking usually raises the price of the new money and sometimes weakens the position of existing lenders, which is why their agreements restrict it. Consent exists to make that decision explicit and priced. The verification trail works the same way: a payoff is not complete at payment, it is complete when the creditor confirms zero balance and terminates the filing, because until then the claim can appear in a later search and complicate the next application.',
      secondExample:
        'A fictional owner has three positions and receives a fourth offer. The first two are silent on additional debt. The third requires written notice and a minimum coverage level. The owner discloses the new offer, the third provider exercises a right to review and asks for a subordination agreement that ranks the new position last on receivables. The new lender accepts a smaller advance at a higher factor. Total obligations rise, priority for the new money is thin, and the cost of the layer reflects that. The file records each consent, each subordination and each payoff with dates. A year later, when a renewal is proposed, the search shows clean terminations on two retired positions and the active filings that match the file.',
      mistake:
        'The mistake is to treat a verbal balance as a payoff and a funded transfer as a completed payoff. Both leave the file exposed: a short payment leaves a residual balance and an active filing, and the next reviewer sees an obligation the owner believed was closed. A second mistake is to accept a funder statement that stacking never needs permission, when permission is a matter of the existing contract. A third is to help an owner restructure receipts or accounts to keep an obligation invisible, which is concealment and in some circumstances fraud. The correction is disclosure, written consent and written releases, in that order.',
      application:
        'Before any new position, build the obligation register: provider, current balance, remittance schedule and frequency, guarantee, collateral and any covenant about additional debt or liens. Obtain written payoff quotes for anything being retired, note their expiration, and confirm releases after payment. Request consent where the agreement requires it, and route unclear clauses to qualified legal review. Never coach concealment, never advise diverting receipts and never advise closing an account to evade a debit. If consent cannot be obtained, say so and treat the deal as unavailable rather than as a technicality.',
      summary:
        'Stacking is a fact constrained by covenants and priority: assemble balances, obtain written consents and prove payoff with releases, not estimates.',
    },
    readings: [
      {
        title: 'Uniform Commercial Code, Article 9, scope',
        url: 'https://www.law.cornell.edu/ucc/9',
        note: 'Article 9 governs secured transactions and the filing system that records priority. Read the structure to understand why a release and a terminated filing matter to the next lender, not only to the last one.',
      },
      {
        title: 'CFPB: Debt collection',
        url: 'https://www.consumerfinance.gov/consumer-tools/debt-collection/',
        note: 'Explains how obligations may be pursued and what documentation a party may be asked for. Useful for the point that an unpaid residual stays alive even when the owner believes the account was closed.',
      },
    ],
    visual: {
      title: 'Obligation register and consent path',
      description: 'Record every position with its covenant and prove payoff with written releases before recommending anything new.',
      steps: [
        'List each existing provider with current balance, remittance frequency, guarantee, collateral and covenant terms.',
        'Request written payoff quotes with expiration dates for any position to be retired.',
        'Obtain provider consent or a subordination agreement where the contract restricts additional debt or liens.',
        'Confirm the release and terminated filing after payment, and update the register with the date.',
      ],
    },
  },
};
