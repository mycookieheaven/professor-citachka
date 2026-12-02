import type {LessonExpansion} from '../lesson-expansion';

export const subject = 'business-funding';

/**
 * Lessons 35 to 50, the advanced half of the business-funding level. Each expansion
 * keeps the claim the short lesson already made and builds the teaching around it:
 * the definitions it depends on, how the mechanism works, a second worked case, the
 * mistake it is meant to prevent, and an application the reader can attempt without
 * exposing real records. Readings point at program pages and consumer guidance, and
 * the note says what to read and where the source stops being authoritative for a
 * commercial transaction. Nothing here is legal, tax or accounting advice, and no
 * figure is a quote.
 */
export const expansions: Record<string, LessonExpansion> = {
  '35': {
    explanation:
      'An offer sheet is only useful when every offer is described with the same fields in the same order, because a comparison can otherwise be won by silence in one column rather than by better terms in another. This course uses one frame of twelve positions: the business purpose the money serves, the gross amount offered, the net funding that actually reaches the account after deductions, every cost attached to the offer, the total remittance across the full schedule, the dated payment calendar, whether the payment moves with receipts or stays fixed, what collateral is pledged, what guarantee the owner must give, the terms for early payoff, what happens on default, and the compensation paid to the broker or provider. Applicable state disclosure rules may prescribe specific forms and specific definitions for several of these items, and a sheet written by a salesperson does not replace a required disclosure. Enforcement records show the harm when deductions and material terms are omitted from what the borrower is told. An unresolved field is marked as unresolved, because entering zero silently asserts that the cost does not exist, and every later comparison inherits that invented assumption.',
    example:
      'Fictional Harbor Bakery receives two offers for an oven replacement. Offer A advertises 50,000 USD gross, deducts 2,500 in fees, and collects 65,000 over 100 scheduled debit days. Offer B advertises 45,000 USD gross with a fee that has not been confirmed, requires 54 weekly payments of 1,050, and ends with a 6,000 balloon. Both headline figures and both weekly burdens point in different directions. On the frame, A delivers 47,500 net against a 65,000 total remittance and finishes in about twenty debit weeks. B delivers close to 45,000 net against 56,700 of weekly payments plus the 6,000 balloon, so 62,700 total plus any fee still unknown, and it runs for just over a year. A provides more cash sooner and costs more per dollar received. B provides less cash and keeps a weekly obligation alive long after the oven is installed and working. The sheet records both, marks the B fee as unresolved, and asks the provider for a written fee schedule before either offer is described as cheaper.',
    depth: {
      definitions:
        'A comparison frame is the fixed list of fields used to describe each offer, applied unchanged to every candidate. Gross funding is the advertised amount before deductions, and net funding is what reaches the business account. Total remittance is the sum of every scheduled payment, including a final balloon. Variability describes whether the scheduled payment moves with defined receipts or stays fixed. Broker compensation is what the intermediary is paid and by whom. An unresolved field records a question that is still open, which is not the same as a field whose true value is zero.',
      mechanism:
        'Offers are built to be remembered by one number, usually the headline amount or the weekly payment, and those numbers are not commensurable: one describes cash arriving, the other describes cash leaving per period. Putting both offers through the same twelve fields forces each figure to appear in the same position, so a large advance that arrives with heavy deductions cannot hide behind its headline, and a small payment cannot hide a longer schedule. The frame also exposes asymmetry in risk, because collateral, guarantee and default terms sit next to cost instead of in a separate document opened later. Where a state requires a prescribed disclosure, the provider issues it and the sheet references it rather than restating the required figures in the provider own definitions. The sheet is a working document for the owner and never a substitute for the contract.',
      secondExample:
        'Suppose a third offer arrives with a lower total remittance than both earlier offers and a requirement that the owner pledge a vehicle as collateral together with a personal guarantee. Measured on cost alone it leads. Measured on the whole frame it introduces an asset and a personal obligation the other offers do not, and the default terms decide what happens to both. A second contrast is a fixed payment against a percentage of receipts: the fixed schedule is easier to forecast and harder to survive in a slow month, while the percentage moves with sales but leaves rent and payroll unchanged. Neither column is preferred in the abstract, and keeping the trade visible is what allows the owner rather than the salesperson to choose.',
      mistake:
        'The common error is to compare a single advertised rate or headline amount and then announce a winner, especially when the commission depends on that headline. A second error is to fill an unknown with zero or with a phrase such as standard terms, which converts an open question into an unearned assumption that later analysis treats as fact. A third is to treat the sheet as complete once the numbers are filled, without the guarantee, collateral and default clauses that decide what the obligation becomes if repayment stalls.',
      application:
        'Build the frame for two fictional offers on the same machine purchase, using invented figures only. Leave every field you cannot verify marked as unresolved, then write one sentence for each unresolved field naming who could answer it and in which document. Read the result back to an imagined owner and ask which field they would want resolved first, and why that field outranks the others today. Do not upload real statements, contracts or personal data into the exercise, and do not present the completed sheet as legal or accounting advice.',
      summary:
        'One frame, one order: purpose, net funding, all costs, dated payments and contractual risk, with unknowns marked rather than zeroed.',
    },
    readings: [
      {
        title: 'SBA, Loans',
        url: 'https://www.sba.gov/funding-programs/loans',
        note: 'Read the program comparison to see how loan amounts, terms, rates and guarantee structures differ between government supported options, then note that the page describes eligibility and use of proceeds rather than a quote. This lesson adds the twelve-field comparison frame and the requirement to mark unresolved terms instead of assuming them.',
      },
    ],
    visual: {
      title: 'Fill one comparison frame for every candidate offer',
      description:
        'A labelled procedure for turning two or more offers into a single sheet that an owner can read in either order, with the open questions stated as open.',
      steps: [
        'Name the business purpose and the deadline the money must meet',
        'Record gross funding and net funding as separate fields for each offer',
        'List every cost and deduction, and mark any unconfirmed fee as unresolved',
        'Write the dated payment calendar and compute the total remittance including any balloon',
        'Record variability, collateral, guarantee, early payoff and default terms beside the cost',
        'Disclose broker compensation and the option of not proceeding',
      ],
    },
  },
  '36': {
    explanation:
      'A price objection is not a single objection. An owner who says an offer is expensive may be pointing at the total dollars paid above the amount received, at the annualized cost of having the money for however long it is outstanding, or at the weight of the scheduled payments against weekly receipts. The useful response asks which sense the owner means, and then answers that one, because the three lenses can disagree: a structure can carry a modest total cost and still strangle a business with daily debits, or carry a large total cost and leave the operating week untouched. Asking the question must not become a way to avoid the expense itself. A factor rate is not an APR, and its size is not softened by approval speed. Review the disclosures that apply in the relevant jurisdiction, compare suitable alternatives on the same frame, and state plainly when the cost is high. Treating an honest wait for a slower lender as a real alternative keeps the comparison truthful, instead of manufacturing a deadline that forecloses it.',
    example:
      'Fictional Harbor Bakery is quoted a 1.35 factor on a 50,000 USD advance with 2,000 in deducted fees, and the owner says it is too expensive. On total dollars, the purchased amount is 67,500 against 48,000 received, a difference of 19,500. On annualized cost, no honest figure can be produced from the factor alone: the dated schedule, the fee timing and a stated convention are all needed, and the provider must supply whatever disclosure its rules require. On cash burden, the same purchased amount collected across 90 scheduled debit days leaves about 750 per debit day, which the owner can weigh against the operating week. The broker then puts three paths on the frame: a smaller advance of 25,000 on the same terms, an equipment term loan over 36 months with a fixed monthly payment, and waiting four weeks for a lender review while the vendor holds the order. If every path is expensive or slow, the honest conclusion is that the cost is high, not that the objection was misunderstood.',
    depth: {
      definitions:
        'Total cost is the difference between every payment made under the agreement and the net cash received. Annualized cost expresses the price of having funds over time and requires amounts, fees, dates and a defined convention; a factor rate is a multiplier applied to a funded base and is not an annual percentage rate. Cash burden is the amount and frequency of scheduled payments measured against operating receipts. An alternative is a genuinely available option, including waiting, a smaller amount or a different product. A disclosure is the document a provider must supply under applicable rules.',
      mechanism:
        'The three lenses diverge because they measure different things over different horizons. Total cost grows with the purchased amount and any fixed fee, cash burden grows with payment frequency relative to receipt frequency, and annualized cost grows when a large charge is spread over a short time. An offer can be unremarkable on one measure and severe on another, which is why a single number cannot settle a price objection. The practical order is to establish what the owner can afford to pay each period, then what the purpose can support in total, then what the annualized figure is under the required disclosure. Each answer changes which alternative is worth building, and stating the order out loud prevents the conversation from drifting to whichever measure happens to favor the offer.',
      secondExample:
        'Compare two owners with the same 50,000 requirement. The first has steady weekly receipts and could absorb a weekly schedule, but her purpose is a machine that will serve for eight years, so a longer term with a lower annualized cost is worth the slower process. The second needs materials for one signed event that pays in five weeks, so total cost dominates and a short schedule is acceptable because the receipts exist to meet it. The same product is unsuitable for one and defensible for the other. A third owner cannot wait at all and would pay a high annualized cost for speed, which may be rational for the business and still must be described accurately rather than sold as cheap.',
      mistake:
        'The usual error is answering a price objection by comparing a factor to something else and calling the difference small, which mixes a multiplier with a time-based measure. Another is to answer only the easiest part of the objection and treat the rest as handled. A third is to promise savings that no complete comparison supports, or to imply that fast approval offsets cost, when speed is a feature of the offer and not a reduction in price.',
      application:
        'Write the three lenses for one fictional offer and one fictional alternative, using invented figures. State the total dollars above net proceeds, the cash burden per week against a stated receipt pattern, and the exact information needed before any annualized figure can be quoted. Then write the sentence you would say if the answer is that the cost is high. Keep the sentence short, keep it true, and check that it does not promise a saving you have not computed.',
      summary:
        'Ask which cost the owner means, answer that one, and never convert a factor into an annual rate to soften a high price.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau, What is a payday loan',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-payday-loan-en-1583/',
        note: 'Read how a short-term product with a fixed fee produces a very large annualized cost, which is the clearest published illustration of why a small-looking charge and a high annual rate can describe the same transaction. The page addresses consumer products, so use the concept rather than its protections; this lesson applies the reasoning to commercial offers and keeps the provider disclosure as the authority on the annual figure.',
      },
    ],
    visual: {
      title: 'Answer a price objection in three measured lenses',
      description:
        'A sequence that turns the phrase too expensive into a specific question, answers it with arithmetic, and leaves the alternatives visible.',
      steps: [
        'Ask whether the concern is total dollars, annualized cost, or the weekly cash burden',
        'Compute total dollars above net proceeds from the written offer, not from the pitch',
        'State the cash burden per payment and compare it with dated operating receipts',
        'Request the annualized figure the applicable disclosure requires instead of deriving one',
        'Place at least two alternatives on the same frame, including waiting',
        'Say plainly when the cost is high, and record which lens the owner cared about',
      ],
    },
  },
  '37': {
    explanation:
      'An accountant review is an asset in a financing decision, not an obstacle to a close. An accountant can test the cash flow assumptions behind a payment schedule, explain how a cost will be treated for tax and accounting purposes, and comment on the quality of the records a lender or provider will read. Questions of legal interpretation, guarantee enforceability and contract classification belong with qualified counsel instead, and a salesperson should route each question to the right person rather than answering beyond their role. Consumer guidance on consolidation shows why a lower payment is not by itself relief: a longer term can raise the total paid, and that arithmetic does not change because a professional was polite about it. A good handoff therefore delivers the facts a reviewer needs, in writing, through an approved channel, with the owner permission recorded: the written offer, net proceeds, itemized costs, the dated payment calendar, payoff quotes for anything being replaced, and the guarantee and collateral language. It does not claim that the accountant will approve, and it does not describe the review as lost momentum.',
    example:
      'An owner of fictional Harbor Bakery says the accountant wants a week with the file before anything is signed. The broker agrees, confirms what may be shared and with whom, and sends the offer summary, the 2,500 fee schedule, the net proceeds of 47,500, the dated debit calendar, the personal guarantee language and the payoff quote for an advance being replaced. The note names three questions for the accountant rather than answering them: whether the weekly debit fits the forecast after tax reserves and owner draws, how the cost should be recorded, and whether the replacement payoff leaves any old debit active. The accountant replies that the debit falls in a week when two supplier payments land and asks for a smaller amount. The broker brings that constraint back to the provider and re-runs the schedule rather than arguing that the original amount was already discussed. The review changed the recommendation, and the owner kept the decision.',
    depth: {
      definitions:
        'A handoff is the transfer of a defined record set to a reviewer with a stated scope. An accountant reviews cash flow, tax treatment and record quality; qualified counsel addresses legal interpretation, enforceability and classification. A tax treatment is the way a cost is recorded for tax purposes, and it is not the same as affordability. An approved channel is the provider or firm method for sharing records, with authorization recorded. An unresolved question is a matter the reviewer is asked to answer, listed rather than pre-answered by the salesperson.',
      mechanism:
        'Review works by placing the actual terms in front of someone whose incentive is not the commission and whose skill is reading the numbers the schedule depends on. That requires the schedule to be complete, because a reviewer who is given a weekly payment without the payoff mechanics or the guarantee will validate the wrong question. The handoff also fixes the sequence: the terms are sent, the questions are listed, the answers come back in writing, and any change to the amount, structure or timing restarts the comparison. Speed is not lost here in practice, because the review usually surfaces a constraint the salesperson would otherwise have discovered only after funding, when it would have become a servicing problem instead of a decision.',
      secondExample:
        'A second owner sends the same file to a bookkeeper who is not an accountant and receives a reply that the payment looks manageable. The reply is not a cash flow test: nothing was modelled against payroll dates, and no tax reserve was included. Contrast an accountant who maps the debit onto the dated forecast and finds that the third debit of each month collides with a supplier payment, then asks whether the provider can shift the start date. One reply reassures without testing; the other changes a term. Neither replaces legal review of the guarantee, which is a separate question with a separate adviser.',
      mistake:
        'The error is to treat independent review as delay, or to answer the reviewer questions in advance so the review becomes a formality. A second error is to send a partial file, which produces a favorable opinion about a transaction that was never examined. A third is to claim that the accountant already approved, or to invent a tax benefit, both of which substitute assurance for evidence and can leave the owner relying on something no one actually said.',
      application:
        'Draft the handoff note for a fictional offer: the list of documents, the three questions for the accountant, the two questions for counsel, the channel, and the deadline that still allows a decision. Then write the sentence you would use if the accountant asks for a smaller amount. Practise answering that request with a revised schedule rather than a counter-argument, and record what changed. Use invented figures and do not send real tax returns or statements anywhere.',
      summary:
        'Invite the review, send the complete terms, list the open questions, and route legal issues to counsel instead of answering them yourself.',
    },
    readings: [
      {
        title: 'SBA, Manage your business finances',
        url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
        note: 'Read the sections on forecasting, recordkeeping and using professional advisers to see the ordinary business disciplines that an accountant will apply to a proposed payment schedule. The page is general guidance rather than a test of any offer, and this lesson supplies the specific document set and question list a review actually needs.',
      },
    ],
    visual: {
      title: 'Run a professional review as a scheduled handoff',
      description:
        'A sequence for putting an offer in front of an accountant and counsel without either losing the decision to drift or pre-answering the questions.',
      steps: [
        'Confirm with the owner what may be shared and with whom',
        'Send the written offer, net proceeds, fee schedule and dated payment calendar',
        'Include payoff quotes, guarantee language and collateral terms for anything replaced or pledged',
        'List the questions for the accountant and separate the questions for counsel',
        'Receive answers in writing and revise the schedule if a constraint appears',
        'Record the revised comparison and let the owner choose the next step',
      ],
    },
  },
  '38': {
    explanation:
      'A consultative close asks the owner to choose the next step with the facts in front of them. It tests three things: whether the written terms are understood, which concerns remain unresolved, and what the owner wants to do next. It does not present a false binary between signing now and losing the business, because that binary is usually manufactured by the salesperson rather than by the business. One specific honesty requirement applies to applications. An application is not just information when submitting it authorizes a credit inquiry, a bank verification or the distribution of records to a provider, and it should be described by what it actually authorizes rather than by how harmless it feels. The same discipline applies to the disclosures that accompany an offer, which exist to be read before commitment, so a close that rushes past them defeats their purpose. The owner may choose to proceed, to compare another option, or to pause, and each of those is a completed conversation rather than a failed one.',
    example:
      'An owner of fictional Harbor Bakery says she still does not understand the personal guarantee and asks whether she should sign anyway. The answer is no, and the reason is stated plainly: a signature is not a way of postponing understanding. The broker offers three paths. The first is a review of the guarantee and collateral language by qualified counsel before any further step. The second is a call with the provider to confirm which entity gives the guarantee, what assets are covered and what events could trigger enforcement. The third is a pause with the equipment order held, which the broker confirms with the vendor rather than assuming. The owner chooses the counsel review, and the broker records the unresolved item on the file. Nothing is submitted in the meantime, and the broker explains that an application at this point would trigger a credit inquiry and share records with the provider, which is a decision the owner has not yet made.',
    depth: {
      definitions:
        'An informed next step is a choice made after the terms and their consequences have been explained. An unresolved concern is a specific question that has not been answered, distinguished from a vague discomfort. Consent is the owner agreement to a defined action such as a credit inquiry or a data submission. A false binary presents two options while hiding the others. A consultative close ends with the owner stated choice, recorded, rather than with a signature obtained.',
      mechanism:
        'Closes create pressure through scarcity and consequence, and both can be true or false. Checking them costs a sentence: is the deadline real and whose is it, and what actually happens if the decision waits a week. Once that is tested, the remaining work is comprehension, which is verified by asking the owner to restate the terms rather than by asking whether everything makes sense. Unresolved items are then listed, each with an owner and a route to an answer. Only then does the choice appear, and the three usual choices are to proceed through the provider process, to compare a named alternative, or to pause. Making all three available is what turns the close into a decision the owner can defend later.',
      secondExample:
        'Contrast two applications for the same owner. In one, the broker fills a provider form to check prequalification and describes it as a soft enquiry with no commitment; in fact it triggers a credit pull and circulates statements to that provider. In the other, the broker reads the consent text first and tells the owner exactly which data will move, to which provider, and for what purpose, then lets the owner decide. The first is a close that borrowed consent it never received. The second may end without an application today, and it leaves the owner able to say later that the choice was theirs, which is the only durable outcome in a relationship business.',
      mistake:
        'The mistake is to disguise a commitment as a formality, with language such as just information, no obligation or holds your spot, when the action actually authorizes an inquiry or a distribution of records. A second mistake is to answer an unresolved question with reassurance instead of an answer, which converts a pause into a signature. A third is to treat a pause as a lost deal and to reopen it with pressure the following day.',
      application:
        'Write the close for a fictional offer in four sentences: what is understood, what remains open, who could answer it, and which of the three paths the owner prefers. Then read the consent language for any application you would submit and rewrite the sentence you would say about it so that it names the inquiry and the data. Practise the fourth sentence by saying the pause out loud without apologizing for it. Use invented terms and submit nothing.',
      summary:
        'A close is an informed choice among proceeding, comparing and pausing, with any application described by what it actually authorizes.',
    },
    readings: [
      {
        title: 'SBA, Fund your business',
        url: 'https://www.sba.gov/business-guide/plan-your-business/fund-your-business',
        note: 'Read the overview of funding paths and the application expectations for each to see how much preparation a real application requires before a provider can decide anything. This lesson adds the consent explanation for credit inquiries and data sharing, which the overview assumes rather than spells out.',
      },
    ],
    visual: {
      title: 'Close on a next step the owner can defend later',
      description:
        'A four-beat close that checks understanding, names what is open, describes the actual consent, and records the choice.',
      steps: [
        'Ask the owner to restate the terms in their own words',
        'List every unresolved concern and who can answer it',
        'Describe what an application authorizes: credit inquiry, data recipients and purpose',
        'Offer the three real paths: proceed, compare a named alternative, or pause',
        'Record the chosen path and the date it will be revisited',
      ],
    },
  },
  '39': {
    explanation:
      'A transaction is not operationally complete when someone says the word funded. Completion means the business account holds the amount the written terms promised after itemized deductions, the first payment date is known, the servicing contact and payment method are confirmed, and any obligation being replaced has been paid off and confirmed by the old provider. Each of those is a fact that can be checked against a record, and each is a place where a discrepancy appears in practice: a fee that was never itemized, a payment that starts earlier than the calendar showed, an old debit that continues because a payoff was short, a servicing address that turns out to be a broker rather than the provider. Enforcement records describe the cost of misleading deductions and of collection conduct, which is why the response to a shortfall is documentation and escalation rather than reassurance. Record the exact difference between what was promised and what arrived, keep the offer, the settlement record and the bank entry together, ask for an itemization in writing, and follow the issue to a resolution. Silence after funding protects nobody.',
    example:
      'Fictional Harbor Bakery expected net proceeds of 47,500 and received 45,300. The difference is 2,200, and the settlement record shows a program fee of 1,200 that was never listed in the offer sheet, plus an unexplained 1,000. The broker does three things in order. First, the bank entry, the offer and the settlement record are kept together and the amounts are written on one line so the mismatch cannot be argued about later. Second, the provider is asked in writing for an itemization of every deduction with the section of the agreement that authorizes it, and for confirmation of the first payment date and the servicing contact. Third, the old advance is checked directly: a payoff letter is requested and the old provider is asked to confirm closure of the position and the stop of its remittance. When the provider answers that the 1,000 was an annual fee disclosed in the agreement, the broker sends the owner the clause and asks whether the charge was explained at signing, recording the answer. The owner disputes it through the provider process rather than ignoring it.',
    depth: {
      definitions:
        'Net proceeds are the funds actually delivered after itemized deductions. An itemization lists each deduction with its amount and the contractual basis for it. Funding day is the date the funds settle, which may differ from the date of approval. Servicing is the party that collects payments and handles questions after funding, and it may not be the salesperson. A payoff confirmation is written evidence from a replaced provider that its obligation is settled and its remittance stopped. A discrepancy is a difference between a written promise and an observed record.',
      mechanism:
        'Discrepancies survive because the closing conversation is fast and the documents are numerous. A deduction can be legitimate and still undisclosed, in which case the remedy is explanation and, where warranted, a complaint, not a demand that the law be applied to a fact nobody has established. Recording the exact figures first prevents both overstatement and minimization. The old obligation is the second failure point, because a payoff is a transfer between providers that the borrower cannot see directly, and a debit that continues after a payoff is usually easier to fix in the first week than in the third month. Completion therefore has a checklist rather than a feeling, and the checklist is signed off by reference to records.',
      secondExample:
        'Contrast two funding days. In the first, the deposit matches the written net, the first debit is a month away, servicing is a named party with a phone number and the replaced provider confirms closure within two days, so the only follow-up is a copy of the schedule. In the second, the deposit matches, but the first debit lands four days after funding rather than the sixteen days shown, and the old provider says the payoff was 900 short because a fee was omitted. Both transactions were announced as funded. Only the first closed, and the second needed the same escalation path that a short deposit would have needed, which shows why the checklist covers several facts rather than one.',
      mistake:
        'The error is to treat the word funded as the end of the obligation, so a shortfall is absorbed by the owner and never documented. A second error is the opposite overreach, calling a deduction fraudulent before the provider has explained it, which is a claim the evidence does not support. A third is to let a payoff be described as complete without written confirmation, leaving two providers debiting the same account while the borrower believes the older one is closed.',
      application:
        'Write a completion checklist for a fictional funding: written net proceeds, observed deposit, itemized deductions, first payment date, servicing contact, and payoff confirmation for each replaced obligation. Then write the two-paragraph note you would send a provider about an unexplained 1,000 deduction, one paragraph for the facts and one for the request. Keep the tone factual and the request specific. Use invented figures only, and never place real account numbers or statements into the exercise.',
      summary:
        'Funding is confirmed by records, not announcements: match the deposit, itemize the deductions, date the first payment and prove every payoff.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau, Debt collection',
        url: 'https://www.consumerfinance.gov/consumer-tools/debt-collection/',
        note: 'Read how a person can ask a collector to verify a debt and how disputes are documented in writing, which is the habit this lesson transfers to a settlement record and a payoff letter. The page describes consumer rights that do not automatically extend to commercial obligations, so use the recordkeeping method and route any legal question about business debt to counsel.',
      },
    ],
    visual: {
      title: 'Verify funding day against records',
      description:
        'A checklist procedure that converts the announcement of funding into six confirmed facts, each tied to a document.',
      steps: [
        'Compare the written net proceeds with the amount that actually settled',
        'Obtain an itemization of every deduction and the clause that authorizes it',
        'Confirm the first scheduled payment date and the payment method in writing',
        'Record the servicing party, contact and the channel for questions',
        'Obtain payoff confirmation and remittance stop from every replaced provider',
        'Log any discrepancy, escalate it, and keep the resolution with the file',
      ],
    },
  },
  '40': {
    explanation:
      'A renewal is a new financing decision wearing the clothes of an old one. Its structure usually retires part of an existing balance, deducts new fees, and delivers the remainder as new money, so the headline amount can be much larger than the cash the business can actually use. A previous approval is evidence about the past, not a forecast about current capacity: receipts, costs and existing obligations may have changed since the original advance, and in the cases where a renewal is most tempting they have usually changed for the worse. Early payoff does not necessarily remove fixed charges, and a smaller apparent daily debit can conceal a longer or more expensive commitment, so the comparison must run to the last payment rather than to the next comfortable week. Re-underwrite the current position, separate the old payoff from the new funds, itemize the fees, and compare the renewal with continuing the existing schedule. The renewal cycle is neither guaranteed access nor proof of business health, and claiming either turns a product into a promise the provider has not made.',
    example:
      'Fictional Harbor Bakery is invited to renew. The new gross is 60,000 USD, the payoff of the existing position is 28,000, fees are 3,000, and the factor is 1.3, so the purchased amount is 78,000. Net new usable cash is 60,000 minus 28,000 minus 3,000, which is 29,000, less than half the headline. Sales have fallen for two months and the current schedule ends in about six weeks. The broker puts three options side by side: continue the existing schedule and finish, take the renewal and carry 78,000 of new obligation, or decline both and reduce the order the advance was meant to fund. On the frame, the renewal delivers 29,000 of cash for a commitment roughly two and a half times that size, and it extends the payment calendar by more than a year. The owner chooses the smaller order. That outcome is a successful conversation rather than a lost sale, because the decision rests on visible arithmetic instead of the familiarity of a prior approval.',
    depth: {
      definitions:
        'A renewal is a new agreement that may retire an existing position and deliver additional funds. The payoff is the amount required to settle the old obligation, and it is not the same as the remaining scheduled payments. Net new cash is gross funding minus deductions minus payoff. Re-underwriting repeats the analysis of capacity using current evidence rather than the original decision. The headline amount is the figure the offer leads with, which is not the usable amount. A fixed charge is a cost set at funding that does not accrue day by day.',
      mechanism:
        'The mechanics of a renewal are what make the headline misleading. The provider collects a purchased amount on the new gross, then sends part of the gross to the old provider to settle the previous position, and the business sees only what remains. From the business point of view the useful number is net new cash, while from the provider point of view the obligation is the full purchased amount. Both figures are true simultaneously, and a conversation that uses only one of them will mislead. The comparison then needs a horizon long enough to include every remaining payment, because a renewal often improves the near term while extending the tail, and the improvement is purchased with a longer commitment rather than created by it.',
      secondExample:
        'Consider two renewals of the same 60,000 gross. The first retires a position with 28,000 remaining and delivers 29,000 of new cash for a 78,000 obligation running ten months. The second retires nothing at all, adds a separate 60,000 position alongside the existing one, and delivers 57,000 after fees for a 78,000 obligation while the old debits continue. The second delivers far more cash today and leaves an aggregate burden that the statements cannot support at current receipts. Same headline, same factor, entirely different position, which is why the payoff and the surviving obligations must be established before the amount is discussed.',
      mistake:
        'The error is to present a renewal amount as new money, or to treat a prior approval as evidence of present capacity. A second error is to describe a smaller daily debit as relief without comparing the calendar length and the total. A third is to assume early payoff removes fixed charges, which the agreement may not permit, so an owner who plans to repay early may find that the plan does not reduce the total as expected.',
      application:
        'Take a fictional renewal and compute four numbers before discussing anything else: gross, fees, payoff and net new cash. Then set the renewal against the counterfactual of finishing the existing schedule, and write the one sentence that states the trade. Ask which evidence from the current period is missing, such as receipts for the last eight weeks or any new obligation. Use invented figures, and if the arithmetic shows net new cash far below the headline, practise saying so first rather than last.',
      summary:
        'Re-underwrite, separate payoff from new money, and compare to the last payment, because a renewal headline is not usable cash.',
    },
    readings: [
      {
        title: 'SBA, 7(a) loans',
        url: 'https://www.sba.gov/funding-programs/loans/7a-loans',
        note: 'Read the sections on eligible uses, repayment terms and how the lender rather than the agency evaluates a file, then note that a government guarantee supports the lender and does not make any renewal automatic. This lesson adds the renewal arithmetic and the requirement to re-underwrite current capacity instead of relying on prior approval.',
      },
    ],
    visual: {
      title: 'Decompose a renewal before discussing benefits',
      description:
        'A procedure that separates the headline from the usable cash and sets the result against continuing the existing schedule.',
      steps: [
        'Record the new gross amount, every deduction and the payoff of each existing position',
        'Compute net new cash and compare it with the headline figure',
        'Map every surviving obligation, including any position the renewal does not retire',
        'Extend the calendar to the last payment and state the new tail',
        'Compare with the counterfactual of completing the current schedule',
        'Re-underwrite the current period from recent receipts before recommending anything',
      ],
    },
  },
  '41': {
    explanation:
      'Coverage is a ratio, and a ratio is only as honest as its numerator. For this exercise, coverage is defined cash available for debt service divided by scheduled debt service over the same period, which produces a number such as 1.50. Real lenders define both halves differently, may include or exclude owner compensation, taxes, unfunded capital spending or existing obligations, and set their own thresholds for their own products, so there is no universal pass mark and a broker rule of thumb is not a lending standard. The discipline the ratio teaches concerns what enters it more than the resulting figure. Normalize unusual receipts so a one-time insurance payment does not flatter the year, include the outflows the business cannot avoid, run the same arithmetic on a downside case, and keep the result beside a dated cash forecast rather than instead of one. A ratio computed on a period average cannot show a mid-month trough, and it cannot repair an input that was never verified. Coverage informs a decision; it does not replace one.',
    example:
      'Fictional Ridge Manufacturing reports 9,000 USD of defined monthly cash available for debt service against 6,000 of scheduled service on a proposed structure, so coverage is 1.50. The first version of that numerator excluded owner draws of 1,500 and a quarterly tax reserve of about 1,000 per month, both of which are real uses of cash. With them included, defined available cash is 6,500 and coverage on the same service is 1.08. The downside case reduces receipts by 15 percent, taking defined cash to roughly 5,525, and coverage falls below 1.00, which means the schedule would not be met from that definition. Ridge then reads the definitions the lender actually applies rather than the ones that produce the friendliest number, and asks whether the service figure includes fees and any final balloon. The ratio did not decide the outcome, but rebuilding the numerator changed the answer from comfortable to marginal, which is the service a ratio can perform.',
    depth: {
      definitions:
        'Coverage is defined cash available for debt service divided by scheduled debt service over the same period. Debt service is every payment the proposed obligation requires, including principal, interest or fixed charges, fees and any balloon. Normalizing replaces an unusual item with a representative one and records the change. A downside case applies a stated adverse assumption to receipts or costs. A pass mark is a lender threshold for a specific product, not a general test. A trough is the lowest balance reached between period ends.',
      mechanism:
        'The ratio works by forcing the analyst to state two defined quantities. Most of the disagreement in practice is about the numerator: whether owner draws, tax reserves, capital spending and existing obligations are inside it, and whether a one-time receipt was normalized out. Because both halves can be redefined, two analysts can produce very different figures from the same statements without either of them making an arithmetic error. The honest response is to label the definition, show the rebuild, and present the downside alongside the base. The final caution is structural: a period ratio cannot detect a trough inside the period, so a positive coverage figure can coexist with a missed payment in the third week of the month.',
      secondExample:
        'Compare two businesses with identical coverage. The first receives most of its cash in even weekly collections and holds a buffer of two months of service, so a coverage of 1.08 is uncomfortable but survivable. The second collects twice a year and depends on the seasonal peak, so the same 1.08 means that the payment cannot be met in the off season without a draw on a facility that may not be available then. The ratio is identical and the risk is not. Coverage is therefore a starting point that raises the next question, which is whether the timing and the buffer support the schedule, and that question is answered on a dated forecast rather than in a ratio.',
      mistake:
        'The predictable error is to build the numerator from the friendliest available items and then quote the result as a pass. Another is to treat a broker convention as a threshold that decides the case, which confuses a rule of thumb with a lending standard. A third is to improve coverage by removing real outflows such as taxes or owner draws, which produces a number that describes a business that does not exist.',
      application:
        'Rebuild a fictional numerator three times: as presented by the provider, with unavoidable costs added, and on a 15 percent downside. Write one line for each change and one line naming the lender definition that would settle which version matters. Then check the timing separately by asking whether any scheduled payment falls before the receipts that support it. Use invented statements, and do not present the result as an underwriting decision or as a lender threshold.',
      summary:
        'A coverage ratio is only as good as its stated numerator, so rebuild it, stress it, and read it beside a dated forecast.',
    },
    readings: [
      {
        title: 'SBA, 7(a) loans',
        url: 'https://www.sba.gov/funding-programs/loans/7a-loans',
        note: 'Read how repayment ability and business cash flow are described as central to a lender decision, which shows why a coverage figure is an input rather than a verdict. The page states program conditions rather than a numeric threshold, and this lesson supplies the numerator discipline the page assumes.',
      },
    ],
    visual: {
      title: 'Rebuild a coverage ratio and stress the numerator',
      description:
        'A sequence that takes a presented ratio apart, restates it on an honest definition, and tests the same schedule on a downside.',
      steps: [
        'Write the definition used for available cash and for scheduled service',
        'List every outflow excluded from the numerator and decide whether it is avoidable',
        'Normalize one-time receipts and record the adjustment',
        'Recompute coverage on the rebuilt numerator and note the change',
        'Apply a stated downside and recompute on the same service figure',
        'Check the timing separately for any payment that falls before its receipts',
      ],
    },
  },
  '42': {
    explanation:
      'A rolling cash forecast tracks four things on a date-ordered line: opening unrestricted cash, dated operating receipts, financing inflows kept in their own row, and every outflow as it falls due. Its purpose is to find the minimum balance, not the ending balance, because solvency is decided at the lowest point the account reaches. Weekly summaries are comfortable and frequently wrong. Payroll on Monday, a supplier on Wednesday and a customer collection on Friday can produce a positive Friday balance after a negative Monday, and the business does not get to borrow Monday from Friday. Financing makes this worse when the inflow and the first debit do not fall in the intended order, or when a forecast lets a disbursement appear as if it were customer revenue. A profitable project can therefore be unfinanceable on the proposed schedule even though its own margin is sound, and the fix is often a timing change rather than a larger facility. The forecast is a training framework for this course, not an accounting opinion, and every date in it should come from a document rather than from optimism.',
    example:
      'Fictional Tide Catering opens Monday with 2,000 USD of unrestricted cash. Payroll of 3,000 leaves Monday, a supplier is due Wednesday for 1,500, and a confirmed customer payment of 12,000 is expected Friday. The weekly summary reports receipts of 12,000 against outflows of 4,500, ending the week up by 7,500, which reads as comfortable. The dated line reads differently: Monday closes at negative 1,000 before the supplier payment, and Wednesday would close at negative 2,500 even if the bank allowed it. Friday then arrives with 12,000 and the week ends positive at 9,500. The owner asks whether Friday can cover the week. It cannot cover Monday. The realistic choices are to renegotiate the payroll date, ask the customer for a partial prepayment, or hold a buffer sized to the deepest gap, which is 2,500 plus whatever margin the owner wants against a late customer. If the customer pays a week late, the forecast fails again with a deeper trough.',
    depth: {
      definitions:
        'A rolling forecast replaces elapsed estimates with actual results and extends the horizon. Unrestricted cash is cash available for any purpose, after reserves and restrictions. A dated receipt has a specific expected settlement date supported by evidence. A trough is the lowest balance the forecast reaches. A financing inflow is money received under a financing agreement, which is not operating revenue. A buffer is unrestricted cash held to absorb a trough, and its size is a decision rather than an assumption.',
      mechanism:
        'The forecast works by making the order of events visible. Each entry moves the running balance on its own date, so the lowest point of the line becomes the number that decides whether the plan is feasible. Aggregation destroys that information: a weekly total, a monthly average or an annual margin each collapse the sequence into a figure that no account ever holds. Financing rows must stay separate because a disbursement is not a sale, and counting it as a receipt both flatters operating performance and hides that the money carries its own repayment schedule. Once the line exists, remedies are testable, because changing a date, splitting a payment or adding a buffer produces a new line and a new trough that can be compared with the first.',
      secondExample:
        'Suppose Tide accepts a small advance that pays 4,000 at the start of the week and debits 1,200 at the end of each week for five weeks. The trough moves from negative 2,500 to positive 1,500, and the week now works. Weeks two to five still carry 1,200 of debits against receipts that may not repeat, so if the next event is not confirmed the trough returns while the obligation continues. Contrast an alternative where the same 4,000 comes from a customer deposit against the event contract, which has no repayment schedule. Both solve this week. Only one of them changes the following month, and the forecast shows the difference because financing and operating rows are kept apart.',
      mistake:
        'The error is to forecast by month, quarter or margin and conclude that the plan is affordable, when the trough is what decides it. A second error is to record a financing disbursement as a customer receipt, which hides both the repayment and the true operating position. A third is to date a collection on the day the customer promised rather than on a date the evidence supports, which produces a forecast that fails in the week it matters most.',
      application:
        'Build a seven-day line for a fictional business with at least three outflows and two receipts on different dates. Mark the trough, then change one date and show the new trough. Add a financing row separately and confirm that it changes the trough without changing operating receipts. Finally write the sentence you would use to explain to an owner why the Friday balance does not fix Monday. Use invented figures only.',
      summary:
        'The trough decides solvency, so forecast by date, keep financing in its own row, and treat every collection date as evidence.',
    },
    readings: [
      {
        title: 'SBA, Manage your business finances',
        url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
        note: 'Read the cash flow forecasting guidance for the ordinary preparation a forecast requires, including the habit of updating projections with actual results. The page discusses the practice rather than a specific product, and this lesson adds the dated trough test and the separation of financing inflows from operating receipts.',
      },
    ],
    visual: {
      title: 'Find the trough on a dated weekly line',
      description:
        'A sequence that converts a comfortable weekly summary into a dated balance line and reads the lowest point.',
      steps: [
        'Start the line with unrestricted cash at the opening date',
        'Place each outflow on the date it actually leaves, including payroll and supplier terms',
        'Place each expected receipt on a date the evidence supports, not the date promised',
        'Add financing inflows and debits in separate rows from operating items',
        'Walk the dates and record the lowest balance the line reaches',
        'Test one late receipt and one changed payment date to see the new trough',
      ],
    },
  },
  '43': {
    explanation:
      'Incremental economics answers a narrow question: what changes if the owner takes this renewal instead of the defined alternative. That alternative, called the counterfactual, has to be named explicitly, and here it is continuing the existing schedule to its end. With that in place, three figures must be kept apart: the payoff that retires the old position, the new fees and deductions, and the cash actually delivered to the business. Confusing them is how a renewal comes to be described as larger than it is, because a payoff looks like value to the owner when it is only the old obligation being settled with new money. The resulting incremental dollar cost is a descriptive figure under stated assumptions. It is not an APR, it does not capture the timing of each payment, and it excludes contingent fees the contract may allow. Obtain the actual payoff quote and the early-payment terms before computing anything, and if early payoff carries different consequences in the two paths, model both rather than assuming the cheaper-sounding one.',
    example:
      'Fictional Harbor Bakery holds an existing advance with 20,000 USD of remaining scheduled payments and a payoff quote of 20,000 that expires in ten days. A renewal offers 40,000 gross, deducts 2,500 in fees and pays off the old position, leaving 17,500 of new usable cash. With a 1.3 factor, the new purchased amount is 52,000. Continuing the old schedule costs 20,000 in future payments. The renewal, compared with that continuation, costs 52,000 in future payments and delivers 17,500 more cash now, so the incremental dollar cost of the extra cash is 52,000 minus 20,000 minus 17,500, which is 14,500. The owner says the renewal hands over the whole 40,000. It does not, because most of the headline is the old balance being settled. If the payoff quote instead came in at 18,500 after a negotiated discount, both sides of the comparison change and the incremental figure must be recomputed rather than adjusted by feel.',
    depth: {
      definitions:
        'Incremental economics compares two paths and attributes only the difference between them. The counterfactual is the path not taken, stated precisely, such as continuing the current schedule. The payoff is the amount required to close an existing position. New usable cash is gross funding minus deductions minus payoff. Incremental dollar cost is the difference in scheduled payments between the paths less the additional cash received. It is a descriptive calculation under stated assumptions and not an annualized cost measure.',
      mechanism:
        'The calculation holds because it compares like with like. Both paths end with the business free of the old obligation, so subtracting that obligation from both sides isolates what the renewal actually buys: additional cash now, paid for with additional future payments. If the counterfactual is left vague, the subtraction has no defined other side and the figure becomes a slogan. The same logic exposes the difference between a payoff quote and remaining scheduled payments, which are not interchangeable: one is a settlement amount valid on a date, the other is a stream of payments over time. Using the convenient number of the two is how a comparison acquires an error that no amount of presentation can repair.',
      secondExample:
        'Suppose the merchant instead declines the renewal and the old position runs to term. Total future payments are 20,000 and there is no new cash. Under the renewal, total future payments are 52,000 and the merchant has 17,500 more cash today. Now suppose the renewal were offered at the same 40,000 gross but with a payoff of 30,000, leaving 7,500 of new cash for the same 52,000 obligation. The incremental cost of a much smaller amount of cash is far higher, and the arithmetic makes that visible immediately. A third variant, where the renewal also carries a separate annual fee of 1,500, must include that fee in the scheduled payments rather than mention it in passing.',
      mistake:
        'The error is to describe the headline gross as cash the owner can spend, or to use the payoff and the remaining schedule interchangeably. A second error is to omit a fee from the scheduled side of the comparison and then describe the result as total cost. A third is to present an incremental dollar figure as an annualized rate, which misstates both the measure and its basis.',
      application:
        'Compute an incremental comparison for a fictional renewal in four lines: old remaining schedule, new scheduled payments, net new cash, and the incremental cost. Then vary the payoff by a plausible amount and show the new result. Write the two sentences you would use to explain the figure without calling it an interest rate. Keep the assumptions on the same page as the result, and use invented figures only.',
      summary:
        'Name the counterfactual, separate payoff from fees from new cash, and call the difference a dollar figure rather than a rate.',
    },
    readings: [
      {
        title: 'SBA, Loans',
        url: 'https://www.sba.gov/funding-programs/loans',
        note: 'Read the program comparison for how eligibility, use of proceeds and repayment structures differ, which is the context in which a renewal is only one of several paths. The page does not price any transaction, and this lesson adds the incremental arithmetic against a defined counterfactual.',
      },
    ],
    visual: {
      title: 'Compare a renewal against the counterfactual in four lines',
      description:
        'A short procedure that isolates what a renewal buys by subtracting the path the owner would otherwise take.',
      steps: [
        'State the counterfactual as continuing the existing schedule to its end',
        'Write the old remaining scheduled payments and the dated payoff quote separately',
        'Record gross, deductions and net new usable cash on the renewal side',
        'Total the new scheduled payments including every fee and any balloon',
        'Subtract the counterfactual payments and the net new cash to obtain the difference',
        'Label the result as a dollar figure under stated assumptions, not as a rate',
      ],
    },
  },
  '44': {
    explanation:
      'Early payoff language has to be read as it is written, not as it sounds. Some arrangements charge a fee plus interest that accrues daily, so paying early reduces the remaining cost in the way most owners expect. Others use a fixed purchased amount or fixed charge set when the transaction funds, so the amount owed does not fall day by day and an early payoff can still require most of the original total. A clause that says no prepayment penalty addresses a penalty; it does not promise that unearned cost disappears, and it does not promise that a discount exists at all. Some agreements offer a discretionary discount that a provider may grant, which is not the same as a contractual entitlement. The reliable method is a dated payoff statement covering principal, fixed charges, fees and the intended payoff date, compared with the remaining scheduled outflow under the original calendar. Where the difference matters, ask whether the treatment is required by the contract, granted at the provider discretion or unavailable, and get that answer in writing before anyone relies on it.',
    example:
      'Fictional Harbor Bakery asks whether paying off an advance early will save money. The broker says there is no prepayment penalty, and the owner hears that as a discount. The written quote shows 38,000 USD required to settle on a chosen date, while the remaining scheduled outflow on the original calendar is 42,000, and the original purchased amount was 65,000. The settlement is therefore 4,000 below the remaining schedule, which is real, and it is also 27,000 above the net proceeds the owner originally received, because the arrangement priced a fixed purchased amount rather than interest on a declining balance. The owner then asks what happens if settlement slips by two weeks. The provider will reissue the quote on the new date, so the amount is not a daily proration and cannot be estimated by dividing the total by the days. The comparison that matters for the decision is 38,000 today against 42,000 spread across the remaining weeks, plus whatever the owner would do with the cash that would otherwise leave.',
    depth: {
      definitions:
        'A fixed charge is a cost set when the transaction funds and does not accrue day by day, while accruing interest grows with the outstanding balance and elapsed days. A prepayment penalty is a specific charge imposed for early repayment, and its absence does not establish how much remains owed. A dated payoff statement is a written quote valid on a stated date. A discretionary discount is one the provider may grant rather than one the contract requires. Remaining scheduled outflow is the sum of future payments if the agreement runs to term.',
      mechanism:
        'The two pricing structures produce opposite experiences of early payoff. Under accruing interest, the outstanding amount falls as payments are made, so an early payoff saves the interest that would have accrued. Under a fixed purchased amount, the obligation is set at funding, so time does not reduce it and the merchant owes whatever the agreement says is required to settle early, which may be nearly everything. Adding the phrase no prepayment penalty does not change either structure, because it speaks only to an additional charge. The only reliable source is a written quote on a stated date compared with the remaining schedule, and the only reliable statement about entitlement is the contract language itself rather than a recollection of the sales conversation.',
      secondExample:
        'Contrast two merchants who both hear that early payoff is allowed. The first holds a schedule with accruing interest, obtains a quote showing 12,400 against 15,000 of remaining payments, and saves 2,600 by settling. The second holds a fixed purchased amount, obtains a quote showing 38,000 against 42,000 of remaining payments, and saves 4,000, which is real but is not proportional to the time saved. A third merchant was told a discount would be applied and finds the contract silent, so the discount is discretionary and may not appear. In each case the decision is the same shape, but the words used to describe it must differ, and only the first case supports a claim about paying for the days the money was used.',
      mistake:
        'The error is to translate no prepayment penalty into prorated saving, which confuses the absence of a charge with a method of calculation. A second error is to quote savings from an undated estimate, since the amount required changes with the date and the provider will reissue it. A third is to rely on an oral promise of a discount, which cannot be enforced merely because it was said, and to fail to resolve the mismatch before commitment.',
      application:
        'For a fictional agreement, draft the payoff request letter: the intended settlement date, the request for a written quote covering principal, fixed charges and fees, the request for confirmation that the position closes and the remittance stops, and the question of whether any discount is contractual or discretionary. Then write the comparison of the quote against the remaining schedule. Practise saying that the saving is a dollar amount rather than a prorated one, using invented figures only.',
      summary:
        'No penalty is not a proration, so request a dated payoff quote, compare it with the remaining schedule, and rely on the written terms.',
    },
    readings: [
      {
        title: 'SBA, 504 loans',
        url: 'https://www.sba.gov/funding-programs/loans/504-loans',
        note: 'Read the description of a long-term fixed-rate structure with defined repayment terms to see how different a fixed obligation is from a short remittance product, which is the contrast this lesson relies on. The program terms are not a statement about any commercial agreement, and payoff figures must come from the actual note and a dated quote.',
      },
    ],
    visual: {
      title: 'Audit early payoff wording against a dated quote',
      description:
        'A procedure for testing what a no penalty statement actually promises before an owner plans around it.',
      steps: [
        'Locate the payoff clause and identify whether the charge accrues or is fixed at funding',
        'Request a written payoff quote with the intended settlement date',
        'Compare the quote with the remaining scheduled outflow under the original calendar',
        'Ask whether any discount is required by the contract or discretionary',
        'Confirm that settlement closes the position and stops the remittance',
        'Record the comparison in dollars, and avoid describing the saving as prorated',
      ],
    },
  },
  '45': {
    explanation:
      'A recommendation memo is an argument, and its order matters. It begins with constraints rather than commission: what the money must accomplish, when the cash is needed, what evidence exists, and which risks the owner will not accept. Only then does it consider structures, and only the structures that fit those constraints. A term loan or a facility supported by a Small Business Administration guarantee can suit an asset with a long life, a business line of credit can suit recurring working capital, equipment finance can match a single machine, and invoice structures can suit receivables, but each is conditional and none is qualified by appearing on a list. The memo must also treat a combination of facilities as a new decision, because aggregate debt service, collateral claims and guarantees change when products are layered. Where a home-secured option appears, it belongs in its own section with household risk stated, not in the business section under a lower rate. Broker compensation is disclosed, and the option of not proceeding is written down with its consequences, so declining becomes a visible choice rather than a missing page.',
    example:
      'Fictional Ridge Manufacturing needs a 120,000 USD machine and roughly 40,000 of seasonal materials. The memo holds four paths. Path one is a machine-specific term structure with a fixed monthly payment over five years and the machine as collateral, which matches the asset life and adds an equipment lien. Path two is a monitored working capital line with a borrowing base on receivables, which fits the seasonal materials but depends on the aging of customer invoices and can shrink exactly when sales slow. Path three combines both, raising aggregate monthly service to a level Ridge has not demonstrated and giving two lenders claims over overlapping assets. Path four is not proceeding this quarter, holding the machine order open and funding materials from a customer deposit. The memo states that path three is not proved feasible by the fact that each piece is feasible alone, discloses the broker fee attached to each product, and names the evidence still missing: current aging, the covenant text on the existing secured line, and a stress case at 80 percent of last year receipts.',
    depth: {
      definitions:
        'A recommendation memo records the constraints, the options considered, the arithmetic behind each and the conditions under which the recommendation changes. A constraint is a fact the solution must respect, such as a deadline, a covenant or a risk the owner will not take. Product fit is the match between a structure and the use of funds. A no-deal option is the written path of not proceeding, with its consequences. Disclosed compensation is the fee the broker receives and from whom. Aggregate service is the combined payment burden across all proposed facilities.',
      mechanism:
        'The memo works because it forces the reasoning into an order a reader can audit. Constraints first prevents a product from defining the question, which is what happens when a commission-bearing structure is presented before the use of funds is stated. Each option then carries its own mechanism: a term structure amortizes a fixed asset, a line depends on a borrowing base, a purchase structure depends on receivable quality. Those mechanisms interact when combined, because both may claim the same assets and both add to service. The no-deal option is the control case that makes the others meaningful, and stating which evidence would reverse the recommendation keeps the memo honest when the file is incomplete, which in practice it usually is.',
      secondExample:
        'Suppose Ridge instead needs only the seasonal materials and no machine. The equipment path disappears, and the comparison reduces to a monitored line against funding from a customer deposit and against not accepting the order. The same memo structure produces a much shorter document, but the order is identical, which is the point: the frame scales down as well as up. Now add a proposal to cover the shortfall with a home equity line. That belongs in its own section, because the security is the owner household rather than the business, the repayment obligation survives a business failure, and the rate comparison that made it look attractive is not measuring the same risk.',
      mistake:
        'The error is to lead with the product that pays the most and to describe the rest as paperwork, or to present a combination as though two feasible products sum to a feasible plan. A second error is to imply qualification by naming a program, since program pages describe conditions rather than decisions. A third is to leave the no-deal option out, which removes the reader ability to choose against financing and leaves only a choice among products.',
      application:
        'Draft a one-page memo for a fictional business: three constraints, three options including not proceeding, the aggregate service for any combination, the compensation disclosure, and two conditions that would reverse the recommendation. Then check whether each option states how it could fail. Use invented figures, place any home-secured option in its own section, and do not present the memo as advice to a real business.',
      summary:
        'Constraints first, products second, compensation disclosed, a no-deal option written down, and every combination re-tested as a whole.',
    },
    readings: [
      {
        title: 'SBA, Loans',
        url: 'https://www.sba.gov/funding-programs/loans',
        note: 'Read the comparison of loan programs to see how use of proceeds, amount, term and guarantee differ, which is the evidence base for matching a structure to an asset or a working capital need. The page lists conditions rather than decisions, and this lesson adds the memo order and the aggregation test for combined facilities.',
      },
      {
        title: 'Consumer Financial Protection Bureau, What is a home equity line of credit',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/',
        note: 'Read why a home equity line carries its own draw, repayment and rate terms and what happens if it is not repaid, so that a home-secured option is described with its household risk rather than as a cheaper business line. The page addresses consumer credit and does not recommend pledging a home for a business need.',
      },
    ],
    visual: {
      title: 'Write a memo that starts with constraints and includes a no-deal path',
      description:
        'A sequence for building a recommendation that a reader can audit, including the option of not proceeding and the conditions that would change the answer.',
      steps: [
        'State the use of funds, the deadline and the risks the owner will not accept',
        'Name the evidence available and the evidence still missing',
        'List only the structures that fit those constraints and describe how each could fail',
        'Aggregate the service, collateral and guarantees for any combined path',
        'Disclose broker compensation and place any home-secured option in its own section',
        'Write the no-deal option with its consequences and the conditions that would reverse the recommendation',
      ],
    },
  },
  '46': {
    explanation:
      'Compliance in commercial financing is jurisdictional, and no single sales script establishes it. The United States regulates commercial financing through a mix of federal rules that reach some conduct and state frameworks that reach disclosures, and the states are not identical, so a page prepared under one state framework is evidence about that framework rather than proof of compliance elsewhere. The New York framework, implemented through the commercial financing disclosure regulation of the Department of Financial Services, illustrates the shape such rules take: defined product categories, required disclosures at a defined point in a transaction, and duties for providers and for brokers. Whether a particular transaction is covered depends on facts a salesperson should collect rather than assume, including where the business and the provider are located, where the solicitation happened, the amount and form of the financing, and which party acts in which role. Registration, recordkeeping and solicitation rules vary in the same way. The correct behavior is to identify the open jurisdictional questions, describe your own role accurately, and route the determination to qualified compliance personnel before any statement about compliance is made.',
    example:
      'A broker, in this course a fictional intermediary, speaks with an owner in New York and an owner in a neighboring state about similar sales-based financing. For the first conversation the broker uses a disclosure form the provider issued under the New York framework, having confirmed with compliance that it applies to that offer. For the second conversation the broker is tempted to relabel the same page, because the forms look alike. Instead the broker records the facts that decide the question: the business location, where the owner sat during the call, the provider location, the amount, the product category and the broker role. Compliance replies that the second state requires a different disclosure issued by the provider and that the broker may not prepare it. The broker tells the second owner that the written disclosure will come from the provider before any commitment and gives no opinion about which rules apply. Two sentences are avoided in both calls: that the sheet proves compliance, and that the rules are the same everywhere.',
    depth: {
      definitions:
        'Jurisdiction is the state or other authority whose rules apply to a transaction. A disclosure framework prescribes content and timing for written information given to a borrower. A product category is a defined class such as sales-based financing, closed-end financing or factoring. An exemption is a transaction excluded from a rule by its terms. A role boundary is the line between what a broker may say and do and what the provider, compliance or counsel must handle. A solicitation rule governs how a provider or broker may approach a business.',
      mechanism:
        'Coverage is decided by the interaction of facts rather than by the label of the product or the location of an office. A framework may apply by the location of the business, the amount financed, the type of transaction, and whether the person involved is a provider or a broker, and each of those tests can produce a different answer for the same conversation. That is why the facts are collected first and the determination is made by compliance rather than by the salesperson. The practical consequence is discipline about statements: a description accurate in one jurisdiction can be untrue in another, and a form issued for one offer does not transfer to a second offer, a second provider or a second state merely because the arithmetic looks similar.',
      secondExample:
        'Consider two offers of the same amount to the same owner from providers in different states. One provider issues a prescribed disclosure at the required point; the other operates under a different framework and issues nothing similar. The broker may describe both offers, but cannot present the second as though the first disclosure covered it, and cannot construct a substitute. Contrast a transaction small enough to fall under an exemption in one state, where the position changes with the amount rather than with the paperwork. The information needed in both cases is the same set of facts, and the correct output is a record of what was asked and what compliance answered, not a personal interpretation.',
      mistake:
        'The error is to generalize one state framework into a national rule, or to relabel a form for another state. A second error is to offer a personal opinion about which rules apply, which sounds like compliance guidance and is not. A third is to describe a role inaccurately, for example implying an affiliation with a provider or a government program, when the accurate description of an independent intermediary would have been sufficient.',
      application:
        'List the jurisdictional facts you would collect for a fictional transaction: locations, amount, product category, role, and where the solicitation happened. Then write two sentences you would use with the owner, one stating that the written disclosure will come from the provider, and one declining to say which rules apply. Finally write the question you would send to compliance. Keep the record factual, use invented details, and do not treat this exercise as a licensing guide.',
      summary:
        'Collect the jurisdictional facts, describe your role accurately, and let compliance rather than the sales conversation decide coverage.',
    },
    readings: [
      {
        title: 'SBA, Stay legally compliant',
        url: 'https://www.sba.gov/business-guide/manage-your-business/stay-legally-compliant',
        note: 'Read the overview of federal, state and local requirements to see why a single document cannot establish compliance across jurisdictions, which is the habit this lesson applies to commercial financing disclosure. The page is general business guidance, so confirm current applicability, exemptions and broker duties with qualified compliance personnel.',
      },
    ],
    visual: {
      title: 'Separate jurisdictional facts from compliance conclusions',
      description:
        'A procedure for handling a transaction that may fall under different rules, ending in a record rather than an opinion.',
      steps: [
        'Record the business location, the provider location and where the solicitation occurred',
        'Record the amount, the product category and the role each party plays',
        'Identify the disclosure actually issued for this offer and this provider',
        'Flag exemptions, registration questions and recording duties as open items',
        'Send the open items to qualified compliance personnel and wait for a determination',
        'Use only the disclosure the provider issues, and make no claim of general compliance',
      ],
    },
  },
  '47': {
    explanation:
      'Distress is not a sales opportunity, and financing an unexplained rescue usually makes the position worse rather than better. A business behind on taxes, payroll and existing advances has a cash problem and often a viability problem, and another obligation with a new debit adds a claim on the same receipts. The useful response gathers accurate information and connects the owner with appropriate professional help. Consumer guidance is a useful caution even where its protections do not extend to commercial debts: consolidation, credit counseling, debt settlement and credit repair are different services with different costs and consequences, and a lower payment over a longer term can raise the total paid. Promising that a provider will negotiate a reduction, or that a new advance will stop collection activity, is a promise nobody in the conversation is authorized to make. Equally, nobody should instruct an owner to stop paying, block an authorized debit or move receipts out of an account. The salesperson role is to pause, document, and route to an accountant, qualified counsel, the existing providers servicing contacts and recognized small-business advisory services.',
    example:
      'A fictional restaurant is 40,000 USD behind on payroll taxes, has missed two payrolls, and carries three advances with weekly debits near 9,000 against receipts that recent statements put near 11,000. The owner asks for another 30,000 advance, and another broker suggests blocking the debits. The response separates three decisions. Immediate liquidity: what must be paid this week, from which account, and what is genuinely available. The obligations map: every provider, the outstanding amount, the debit amount, the guarantee and any restriction on new financing. The professional route: the accountant for the tax position and the payroll shortfall, qualified counsel for the guarantee and collection exposure, and a recognized advisory service for a recovery plan. The advance is not recommended as the solution, because its debits would consume most of the remaining receipts. The owner is told plainly that nobody in the conversation can promise a negotiated reduction, a rescue or a specific outcome, and a written summary is agreed so the next adviser starts from facts.',
    depth: {
      definitions:
        'Distress describes a position where obligations exceed available cash and the shortfall is not temporary. Triage is the ordering of issues by urgency and by who can address them. A viability question asks whether the business can cover its costs and obligations on a going-forward basis. Consolidation replaces several obligations with one, settlement seeks a reduced payment, counselling provides advice, and credit repair addresses report accuracy; these are distinct services with distinct costs. A documented pause records the decision not to proceed now and the reasons.',
      mechanism:
        'Distress compounds through cash, not through product choice. Each new obligation takes receipts on a date, and when receipts already fail to cover existing debits, adding another claim accelerates the failure of the whole set. That is why the first task is an obligations map rather than a product search: it shows the aggregate draw, the priority of each claim and the guaranteed personal exposure. The second task is to route each issue to a party who can act on it, because tax arrears, payroll shortfalls, guarantee exposure and a serviceable recovery plan are four different problems with four different owners. A salesperson who stays inside the triage role remains useful for the rest of the relationship; one who promises outcomes takes on a risk nobody can discharge.',
      secondExample:
        'Consider a second restaurant whose problem is narrower: one customer invoice of 25,000 is ninety days late while everything else is current, and a short facility would bridge four weeks until the customer pays. That is a liquidity question with a defined end, and a modest, correctly priced structure could be defensible. The difference between the cases is not the amount of money wanted but whether the shortfall has an identified cause and a date when it closes. Triage exists to separate the two, because the same request made by two businesses calls for different answers and often for different professionals.',
      mistake:
        'The error is to treat a distress call as a pipeline opportunity and to finance an unexplained shortfall, which buys a few weeks and adds a claim. A second error is to prescribe evasion, such as blocking an authorized debit or diverting receipts, which is not advice anyone in a sales role can give. A third is to promise a negotiated reduction, a ruling or an outcome, and a fourth is to overstate certainty in the opposite direction by declaring the business unsalvageable.',
      application:
        'Write an obligations map for a fictional distressed business: provider, outstanding amount, debit amount, guarantee, restriction and the date each is next due. Then write one paragraph naming the three professionals or services to involve and the specific question for each. Finally write the sentence you would use to decline to prescribe blocking a debit. Use invented figures, keep names fictional, and treat the record as a starting point for qualified advisers.',
      summary:
        'Triage before product: map the obligations, name the cause of the shortfall, route the issues to qualified advisers, and promise no outcome.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau, Debt collection',
        url: 'https://www.consumerfinance.gov/consumer-tools/debt-collection/',
        note: 'Read how a person can confirm who owns a debt, request verification and dispute an amount in writing, which are the habits a distressed owner needs from the first contact. The rights described apply to consumer debts and do not automatically transfer to commercial obligations, so business questions belong with qualified counsel.',
      },
    ],
    visual: {
      title: 'Triage a distress call before discussing any product',
      description:
        'A sequence that turns an urgent request for money into an obligations map, an identified cause and a set of professional routes.',
      steps: [
        'Establish what must be paid this week and from which account',
        'Map every provider, outstanding amount, debit and next due date',
        'Record guarantees, security interests and any restriction on new financing',
        'Name the cause of the shortfall and whether it has an identified end',
        'Route tax, payroll, guarantee and recovery questions to the right professionals',
        'Decline to prescribe evasion, promise no outcome, and record the pause in writing',
      ],
    },
  },
  '48': {
    explanation:
      'A temporary improvement in weekly cash is not an exit plan. Where a proposal is marketed as reverse consolidation, the diligence question is what happens across the whole lifecycle: which old balances survive, what the new provider actually commits to deliver, in what order debits and deposits fall, what fees apply, when the deposits can stop, and how long the remaining payment tail runs after the last deposit arrives. A structure that layers a new deposit on top of continuing old debits can reduce net outflow in the first weeks while increasing total outflow over the full period, and the first weeks are what the marketing shows. The source describing this marketing usage is evidence that the label is used, not evidence that any particular arrangement is safe or uniformly regulated. Treat the label as nonstandard, ask for the schedule in writing, and test a late deposit, an early suspension and a slow-sales month before any part of the arrangement is called relief. Contractual restrictions on adding positions and the legal character of the arrangement need independent review.',
    example:
      'Assume a fictional proposal with old providers collecting 6,000 USD at each week-end for four remaining weeks, a new provider depositing 5,000 at each week start for those same four weeks, and the same provider collecting 2,500 at each week-end for ten weeks. In the first four weeks the merchant pays 8,500 and receives 5,000, so net outflow is 3,500 against 6,000 before. Weeks five to ten carry 2,500 weekly with no deposits, a 15,000 tail. Old outflows total 24,000, new deposits 20,000 and new outflows 25,000, so lifecycle outflow nets to 29,000 against 24,000 for continuing the old schedule alone. Then the stress: if a deposit is missed in week two and both debits still leave, that week costs 8,500 with no offset. The memo describes the proposal as improving early weeks, adding 5,000 of net outflow over its life, and leaving a 15,000 tail, subject to contract review of deposit conditions and stacking restrictions.',
    depth: {
      definitions:
        'Net outflow is the total of debits in a period less deposits actually received in that period. A payment tail is the remaining obligation after the earlier phase ends, here after old balances retire and new deposits stop. A lifecycle comparison covers every phase through the last payment and uses a defined alternative. An interruption scenario tests a delayed or absent disbursement while debits continue. A stacking restriction is a contractual limit on adding new financing positions. Legal character is what the arrangement is in law, which the marketing label does not settle.',
      mechanism:
        'The arithmetic of layering is what produces the misleading first impression. During the overlap phase, a deposit offsets part of the combined debits, so the observed net is lower than before. After the deposits stop, the new debits remain and nothing offsets them, so the tail can cost more per week than the original schedule ever did. Adding the phases and subtracting deposits gives the lifecycle figure, which is the only number that answers whether the arrangement costs less. Running the same model with an interrupted deposit tests the other half of the risk, because a structure that depends on receiving a disbursement to remain affordable fails precisely when that disbursement is withheld.',
      secondExample:
        'Contrast a genuine replacement. Old providers receive verified payoff funds and confirm closure, so their debits stop and the model contains one obligation instead of two. Even then the new schedule may be longer and cost more in total, so proof of payoff answers whether obligations were replaced, not whether the replacement is cheap. Now suppose the layered proposal includes a fee at each disbursement week. That fee reduces the deposit, raising net outflow in the overlap phase, and the comparison moves further against the arrangement. Each of these refinements comes from one document: the written schedule with dates, amounts and conditions.',
      mistake:
        'The error is to describe the first week as relief and stop the analysis there, or to describe the arrangement as a payoff when the old balances remain active. A second error is to assume the new payment stream continues after a suspension, or that it disappears entirely, when the contract decides what survives. A third is to ignore stacking restrictions and covenant language, which can make the arrangement a breach rather than a solution.',
      application:
        'Build the layered model for a fictional proposal with four columns: week, old debits, new debits, deposits. Total the phases, compute lifecycle net outflow, and state the tail. Then remove one deposit and show that week. Write two sentences for the owner, one about the early weeks and one about the tail, and use neither the word relief nor the word payoff. Keep all figures invented.',
      summary:
        'Model the whole lifecycle, add up every debit, subtract only deposits actually received, and price the tail after deposits stop.',
    },
    readings: [
      {
        title: 'Consumer Financial Protection Bureau, What is debt consolidation',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-debt-consolidation-en-1373/',
        note: 'Read the explanation of how consolidation works and why a lower payment can still cost more over a longer term, which is the arithmetic discipline this lesson applies to a layered commercial arrangement. The page describes consumer options, so use the reasoning rather than its protections, and treat the label reverse consolidation as marketing rather than a defined product.',
      },
    ],
    visual: {
      title: 'Trace a layered proposal to its final payment',
      description:
        'A phase-by-phase procedure that computes lifecycle outflow, isolates the tail, and stress-tests an interrupted deposit.',
      steps: [
        'List every provider with its debit amount, frequency and remaining term',
        'Record each new deposit with the conditions that trigger and stop it',
        'Compute net outflow for the overlap phase and compare it with the old schedule',
        'Extend the model past the last deposit and price the tail week by week',
        'Total lifecycle debits, subtract deposits received, and compare with the alternative',
        'Remove one deposit and confirm the week that has debits and no offset',
      ],
    },
  },
  '49': {
    explanation:
      'Complex objections are usually accurate descriptions of constraints, and a response that answers only the easiest part of them is a technique rather than an answer. An owner who says the factor is high, carries two existing advances and dislikes daily payments has raised a cost question, an obligations question and a payment-design question at once. Each needs its own language and its own facts: the cost stated as dollars and as a dated schedule rather than as a rate comparison that flatters the offer, a written map of every existing obligation with its debit, payoff and restrictions, and an honest account of whether a daily debit fits the operating week. Independent review belongs in that answer rather than after it. Enforcement records supply the reason for consistency, since what a salesperson says must match the written terms and a statement made to win an objection is still a statement. This roleplay is a self-review aid: it assesses the reasoning you write down, not how persuasive a reader finds it, and completing it certifies nothing.',
    example:
      'Fictional Harbor Bakery says the factor is high, two advances already debit the account, and the accountant dislikes daily payments. A strong reply acknowledges all three and asks permission to compare. On cost, the broker shows that a 1.3 factor produces 13,000 above a 50,000 advance and that any annualized figure must come from the provider disclosure rather than from the factor. On the existing advances, the broker builds the map: debit amounts, remaining weeks, payoff quotes and any restriction on new positions. On payment design, the broker puts a weekly structure and a monthly structure on the same frame, noting that a weekly schedule leaves more room in any single week but collects more often against a seasonal calendar. Then the broker states the outcome honestly: with 9,000 of existing weekly debits, a new 3,500 weekly obligation may not be supportable, and not proceeding is a real option. The accountant is invited to review the map before any application is submitted.',
    depth: {
      definitions:
        'An objection is a stated reason for hesitation, which may be a constraint, a misunderstanding or a negotiating position, and it should be treated as information until classified. A composite objection raises several at once. An obligations map lists every obligation with its debit, remaining term, payoff and restrictions. Payment design is the frequency and structure of remittances relative to operating receipts. Consistency means every statement matches the written terms. A self-review aid is an exercise you assess yourself, which is not a certification of competence.',
      mechanism:
        'Composite objections defeat single-answer scripts because the answer to one part can worsen another. Shortening the schedule to reduce total cost raises the weekly burden the owner objected to; lengthening it to reduce the weekly burden raises the total. That is why the parts are separated before any product is proposed: cost in dollars, obligations in a map, payment design against a dated calendar. Once separated, the parts often point toward a smaller amount, a different structure or no transaction at all. Naming that possibility early is what makes the rest of the answer credible, since an owner who senses that every path leads to a signature stops believing the arithmetic.',
      secondExample:
        'Consider an owner with a single objection: the weekly payment is too high. A weekly structure reduced to a monthly structure may answer it, and the comparison is short. The same request from an owner with two existing advances is different, because the weekly payment is high relative to receipts that already carry 9,000 of other debits, so changing frequency alone does not create capacity. The identical sentence requires a different answer in each case, and telling them apart is what the obligations map is for. A responder who applies the frequency fix to the second owner has answered the words rather than the position.',
      mistake:
        'The error is to answer the easiest objection and treat the rest as handled, or to answer a cost objection with a speed benefit. A second error is to describe an unresolved obligation as though it were settled, which breaks consistency with the written terms. A third is to treat the exercise as a persuasive performance, so that fluency substitutes for the reasoning the exercise exists to test.',
      application:
        'Write a three-part response for a fictional composite objection: one paragraph on cost in dollars, one on the obligations map, one on payment design. Then add a fourth paragraph that states whether the transaction appears supportable and what evidence would settle it. Read your own response back and mark every claim that is not backed by a document. Use invented figures, and note that this is self-review rather than an assessment by anyone else.',
      summary:
        'Separate the objections, answer each with the right facts, and be willing to conclude that no new financing fits.',
    },
    readings: [
      {
        title: 'SBA, Fund your business',
        url: 'https://www.sba.gov/business-guide/plan-your-business/fund-your-business',
        note: 'Read the funding options overview to see how many paths exist beyond a single short remittance product, which is what makes an honest no-deal recommendation credible. The page describes preparation and program conditions rather than approvals, and this lesson adds the composite-objection structure and the consistency rule for sales statements.',
      },
    ],
    visual: {
      title: 'Untangle a composite objection into three answerable parts',
      description:
        'A sequence for handling a single sentence that contains a cost objection, an obligations objection and a payment-design objection.',
      steps: [
        'Repeat the objection back in the three parts you heard and confirm them',
        'Answer cost in dollars with the dated schedule, not with a rate comparison',
        'Build the obligations map with debits, payoffs and restrictions',
        'Test the proposed payment frequency against the dated operating calendar',
        'State whether the transaction appears supportable and name the missing evidence',
        'Leave the no-deal path open and invite the independent review before any application',
      ],
    },
  },
  '50': {
    explanation:
      'A capstone memo is judged by whether someone else could follow it and disagree with it on the evidence. It states the purpose of the financing, separates verified facts from estimates, sets out dated cash flows across the full period, describes each alternative including not proceeding, quantifies costs on a common frame, flags every question that needs legal or accounting review, and names the conditions under which the recommendation would reverse. That last element is what distinguishes an analysis from a pitch: if the memo says which new fact would change the answer, a reader can check it later. The sources need distinguishing too. Program pages describe a government guarantee structure and its eligibility conditions, consumer guidance describes risks such as losing a home, and enforcement records describe specific misconduct and its consequences; none of them endorses a particular merchant transaction, and their scopes are not interchangeable. A documented pause is a successful result when the evidence needed for a recommendation is missing, because the alternative is a recommendation built on assumed approval.',
    example:
      'Fictional Ridge Manufacturing wants a 120,000 USD machine, carries a secured bank line with a covenant, has seasonal receipts, and has been offered layered funding plus a home equity line from the owner household. The memo separates the machine from working capital, because one is an asset with a life of years and the other is a recurring seasonal need. It investigates the covenant before discussing any new lien, and states that a home equity line is not a business line of credit and transfers housing risk to the household. It models the layered funding through its full lifecycle rather than through its first week, and it puts a stress case at 80 percent of last year receipts through the dated schedule. Two records are missing, so the memo ends with a conditional comparison and a recommendation to pause on commitment until the covenant text and the current receivable aging arrive. The memo also names what would reverse the pause: a covenant that permits additional liens, verified seasonal receipts, and a stress case that stays positive.',
    depth: {
      definitions:
        'A verified fact is supported by a document in the file, while an estimate is a stated assumption with its basis. A dated cash flow shows amounts on the dates they are expected to move. A recommendation is a conditional statement linking evidence to a proposed action. A legal review flag marks a question that a salesperson may not answer. A reversal condition is the evidence that would change the recommendation. A documented pause records a decision not to proceed now and the reason.',
      mechanism:
        'The memo holds because each section carries its own basis. Verified facts can be checked, estimates are labelled so a reader can adjust them, dated cash flows show timing that totals hide, and the reversal conditions make the conclusion falsifiable rather than persuasive. Separating sources matters for the same reason: a program page establishes conditions, not approval, and consumer guidance establishes a risk, not a rule for a commercial transaction. When evidence is missing, the honest conclusion is a conditional comparison with a pause, and the memo states what would end the pause. That structure lets a second reader reproduce the reasoning without agreeing with the outcome, which is the standard an analysis should meet.',
      secondExample:
        'Suppose the covenant text arrives and permits additional liens up to a stated limit, and the aging shows receivables that support a monitored line comfortably. The memo then revises the recommendation: the machine term structure proceeds subject to lender review, the layered funding is declined because the tail costs more than the relief, and the home equity line is removed at the owner request. Nothing about the original analysis was wasted, because the reversal conditions were named in advance. Contrast a memo that recommends the layered funding on the strength of its first week, which cannot be revised honestly because it never stated what would change the answer.',
      mistake:
        'The error is to end a capstone memo with the product that appears fastest and to describe unknown terms as standard. A second error is to present an estimate as a verified fact, which makes the whole memo unreliable once one number is challenged. A third is to use a source for something it does not establish, such as treating a program page as an approval or a consumer page as a business rule. A fourth is to treat a pause as a failure of the analysis.',
      application:
        'Write the capstone memo for a fictional business in six short sections: purpose, verified facts, estimates with bases, dated cash flows, alternatives including not proceeding, and reversal conditions. Add a legal and accounting review list. Then write the two sentences you would say to the owner if records are still missing. Read the memo as if you disagreed with it and try to name the weakest factual link. Use invented figures only and present nothing as advice to a real business.',
      summary:
        'Separate facts from estimates, date the cash flows, include not proceeding, and state what evidence would reverse the recommendation.',
    },
    readings: [
      {
        title: 'SBA, 504 loans',
        url: 'https://www.sba.gov/funding-programs/loans/504-loans',
        note: 'Read the program description for how a long-term facility tied to fixed assets is structured, which is the contrast a capstone memo draws against short remittance products. The page sets out eligibility and use conditions rather than an approval, and the memo must state which of its figures are verified facts and which are estimates.',
      },
      {
        title: 'Consumer Financial Protection Bureau, What is a home equity line of credit',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/',
        note: 'Read the consequences of failing to repay and the variable-rate and draw-period terms, so a home-secured proposal is described as household risk rather than as a cheaper business facility. The page covers consumer credit and endorses no transaction, and the capstone memo keeps that option in its own section.',
      },
    ],
    visual: {
      title: 'Assemble a capstone memo a reader could disagree with',
      description:
        'A sequence that builds a recommendation from verified facts, dated cash flows and reversal conditions rather than from the fastest available product.',
      steps: [
        'State the purpose of the financing and the constraint that must not be breached',
        'Separate verified facts with documents from estimates with stated bases',
        'Lay out dated cash flows including the trough and a stress case',
        'Describe each alternative, including not proceeding and its consequences',
        'Flag legal and accounting questions that a salesperson may not answer',
        'Name the evidence that would reverse the recommendation, and pause while it is missing',
      ],
    },
  },
};
