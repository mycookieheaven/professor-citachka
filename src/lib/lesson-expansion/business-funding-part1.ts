import type {LessonExpansion} from '../lesson-expansion';

export const subject = 'business-funding';

/**
 * Lessons 01 to 17, the opening level of the commercial-funding course: how a
 * conversation about funding should open, what discovery has to establish, and what
 * the first product families actually promise. Each expansion builds on the claim the
 * short lesson already made and keeps its vocabulary, so the lesson gains teaching
 * around its own argument instead of a different argument. Readings are free public
 * pages from SBA, the CFPB and OpenStax, checked before they were cited. Nothing here
 * is legal, tax or accounting advice, and no script guarantees a sale.
 */
export const expansions: Record<string, LessonExpansion> = {
  '01': {
    explanation:
      'An opening in commercial financing does three jobs at once: it says who is calling, why the call could matter to this particular business, and whether the owner wants to continue. Identity comes first because everything after it depends on the owner knowing whose interests the caller represents. An independent broker is not the merchant bank, not a government office, and not an underwriting decision maker. Saying so plainly is not a disclosure formality; it is the condition of informed choice, and a call that borrows authority has already taken something from the owner. Relevance comes second. A specific and plausible reason the conversation might help, offered as a possibility rather than a promise, gives the owner something real to judge and a basis for declining. Permission comes third: a question that makes a refusal easy to give. The FTC case against RCG shows the consequence of financing claims that contradict the actual terms of an arrangement, so an opening must not foreshadow a claim the product cannot support. The scripts here are original practice material written for this course. No wording guarantees a sale, and no wording makes a misleading offer acceptable. Learning the opening as a sequence also exposes its failure modes: borrowed authority, invented approval, and a pitch that keeps going after a clear refusal.',
    example:
      'Fictional Harbor Bakery receives a call from a practice broker. The opening is: "Hi, I am Melissa with Example Funding, an independent business-financing broker. Are you considering funding for a specific project, or is now not a useful time?" The owner asks whether the caller is from the bank, and the reply is flat and immediate: "No. I am an independent broker, not your bank. Would you like to discuss a funding need?" The owner says yes, then names a replaced oven. Only then does the call move to the project. A second owner says it is not a useful time, and the call ends with thanks. Compare a version that opens with "I am calling about the funding approval on your file." That sentence invents two things at once, an affiliation with the bank and a decision nobody has made, and every later sentence has to defend it. The truthful opening is shorter, less impressive and reversible at each step: identity, relevance, permission, and only then the project.',
    depth: {
      definitions:
        'Identity is the accurate description of who the caller works for and in what capacity. Relevance is a specific reason the conversation might serve this business, stated as a possibility rather than an assurance. Permission is the agreement of the owner to continue the conversation. Borrowed authority is the implication of an affiliation, role or decision that the caller does not hold, such as a bank department, a government office or an approval.',
      mechanism:
        'The owner decides whether to continue within the first sentences, using whatever the caller has supplied about role and purpose. If the supplied role is inflated, the decision to continue is made on a false premise, and the rest of the call inherits it. Disclosure at the start is cheap and cannot be repaired later: an owner who discovers a borrowed authority halfway through a call reasonably treats every earlier statement as suspect. A specific purpose also changes what the owner hears, because a business with a replaced oven can evaluate a conversation about equipment, while a business with no project has nothing to weigh. The sequence therefore controls both the legal quality of the consent and the practical quality of the discovery that follows.',
      secondExample:
        'Consider two practice calls to the same fictional shop. In the first, the broker states the firm, states independent status, offers a reason the call might matter, and asks a permission question. The owner declines and the call ends. That outcome is a success for the process: the owner was never misled, and the record shows a clean refusal rather than a lead to chase. In the second call, the broker opens with an approval that does not exist. The owner stays on the line for six minutes, discloses a bank relationship and an urgent supplier bill, then learns the truth. Nothing the broker says afterwards can be heard as neutral, and the disclosed information was obtained under a false premise, which is a data and conduct problem as well as a sales problem.',
      mistake:
        'The common error is to treat the opening as a warm-up before the real work, so the identity sentence gets shortened into something like "I am calling from the funding side", which sounds like an affiliation without stating one. A second error is to skip permission because a busy owner seems to be listening; hearing is not consent. A third is to answer the bank question with a technical truth such as "we work with a lot of banks", which leaves the impression the caller wants without ever saying that the caller is not the bank.',
      application:
        'Write your opening in three sentences and test each one. Read the first sentence and ask whether an owner could repeat it accurately to a colleague. Read the second and ask whether it names a specific and plausible reason for this business rather than a generic benefit. Read the third and ask whether no is an easy answer. Then script the two corrective replies you are most likely to need: the bank question and the government question. Rehearse them as flat factual sentences rather than as objections to overcome, and record on a practice sheet which sentence was hardest to say without adding a claim.',
      summary:
        'The opening earns the rest of the call by naming the real role, offering a specific relevance and making a refusal easy. Anything borrowed in those first seconds cannot be repaid later.',
    },
    readings: [
      {
        title: 'SBA, Local Assistance',
        url: 'https://www.sba.gov/local-assistance',
        note: 'Use the official finder to see how SBA district offices, small business development centers and SCORE chapters present themselves and how an owner can check who is genuinely affiliated. The lesson adds the conversational test: an unverifiable affiliation claim in a first sentence is a reason to stop, while a real funding role can always be stated plainly.',
      },
      {
        title: 'OpenStax, Entrepreneurship: 9.1 Overview of Entrepreneurial Finance and Accounting Strategies',
        url: 'https://openstax.org/books/entrepreneurship/pages/9-1-overview-of-entrepreneurial-finance-and-accounting-strategies',
        note: 'Read the overview for the range of legitimate funding sources and the professional roles around them, from banks to investors to advisers. The lesson adds the sales-opening discipline: knowing the landscape is what allows a broker to describe an independent role accurately instead of implying an institutional one.',
      },
    ],
    visual: {
      title: 'Open a funding call in three moves and stop on a no',
      description:
        'A text sequence for the first thirty seconds of a practice call, read in order. Each move has a test the speaker can apply out loud.',
      steps: [
        'Say the firm name, your own name and the word independent in one sentence',
        'State one specific reason this business might find the call useful, phrased as a possibility',
        'Ask a permission question that makes a refusal a complete answer',
        'If the owner asks about a bank or a government office, deny any affiliation in plain words',
        'If the owner declines, thank them and end the call without a rebuttal',
        'If the owner continues, ask about the project before quoting any product',
      ],
    },
  },
  '02': {
    explanation:
      'Discovery starts with the use of funds, the amount needed, the cash timing and the repayment source, in that order, because each answer changes what the next question means. The phrase working capital is too broad to underwrite until it is unpacked into what the cash buys and how that purchase returns money to the business. SBA materials separate working capital from fixed assets, and eligibility still depends on lender review rather than on the category label. A broker who asks only how much money is wanted has collected a number without a job description, and every product can be made to fit a number. Asking what must be paid and when turns a wish into a dated obligation, which is the only form in which a repayment schedule can be tested. The diagnosis a salesperson forms during discovery is a hypothesis to verify against documents, not an underwriting decision, and the owner should hear it described that way. Discovery also protects the owner from the wrong product: a purchase that keeps producing value for years and a purchase that converts in weeks carry different risks and different sensible structures. Speed is not a purpose, and a caller who records speed as the purpose has learned nothing about the business.',
    example:
      'Fictional Harbor Bakery needs an oven. Fictional Tide Catering needs supplies for an event it has already signed. Both owners say they need money quickly, and both are telling the truth about the speed. The difference is what the money does. The oven is a fixed asset that will produce value across several years of baking, so a schedule that spreads repayment over a long period can be matched to the asset. The event inventory converts into a receivable when the customer pays, so the money returns in weeks if the event goes as planned, and a long schedule would charge for years against a benefit that ends in one season. Ask only how much is wanted, and both requests sound identical: a number, an urgency and a belief that the number solves the problem. Ask what must be paid and by when, and the two files stop looking alike. The oven file needs a durability question; the event file needs a collection date and a customer credit question.',
    depth: {
      definitions:
        'Use of funds is the specific thing the money buys. Working capital is cash used for the running cycle of the business, such as inventory, payroll and ordinary expenses, while a fixed asset is a durable item used across periods. Cash timing is when the need falls due and when money arrives. Repayment source is the stream that will fund the schedule. A sales diagnosis is the provisional reading a broker forms during discovery, subject to evidence.',
      mechanism:
        'A repayment schedule is a claim on future cash. Whether the claim fits depends on when the funded activity starts returning money and for how long it keeps returning it. An item that produces value over years can service a longer obligation without drawing on unrelated income, while an item consumed in one cycle must be repaid from that cycle or it borrows from later activity. Discovery exists to expose that match before a product is named, because naming the product first inverts the reasoning: the broker then looks for facts that justify the chosen structure and stops asking the questions that would show a mismatch.',
      secondExample:
        'A third fictional business, a print shop, asks for funding to cover a large paper order for a signed contract with a school district. The order is a working-capital need with a known collection event, so the useful questions are the delivery date, the acceptance conditions in the district contract and the payment terms, which are often slow. Contrast a request to replace a delivery van that has failed inspection, where the need is durable equipment and the questions are the useful life, the remaining balance on the old van and whether the new one is essential to revenue or merely convenient. The same headline amount, the same urgency in the owner voice, and two entirely different underwriting conversations.',
      mistake:
        'The recurring error is treating a stated amount as the whole request and moving straight to what the product can deliver at that amount. A related error is accepting the label the owner supplies: an owner who says working capital may mean payroll, may mean a tax bill, and may mean a deposit on equipment, and the three have different implications. A third error is presenting the discovery reading as a decision, which invites the owner to hear a decline or an approval that nobody has authority to give.',
      application:
        'For the next practice conversation, write four columns before saying anything about a product: what the money buys, the amount, the date the obligation falls due, and the stream that repays it. If any column is blank, the next question is that column and nothing else. At the end, read the four entries back and ask the owner to correct them. Then state the diagnosis as a hypothesis with the evidence that would confirm it, such as an invoice, a signed contract or a supplier quote, and ask permission to collect that evidence.',
      summary:
        'Discovery replaces a number with a job description: what the cash buys, when it is needed and what repays it. An amount alone fits every product and proves nothing.',
    },
    readings: [
      {
        title: 'SBA, Loans',
        url: 'https://www.sba.gov/funding-programs/loans',
        note: 'Read the loan overview for how the SBA separates loan purposes, including working capital and the acquisition of fixed assets, and for the reminder that lender review governs eligibility. The lesson adds the discovery sequence that decides which purpose a real request belongs to before any product is discussed.',
      },
      {
        title: 'OpenStax, Principles of Finance: 19.1 What Is Working Capital?',
        url: 'https://openstax.org/books/principles-finance/pages/19-1-what-is-working-capital',
        note: 'Read 19.1 for the mechanics of the operating cycle, current assets and current liabilities, which is the analytical content behind the phrase working capital. The lesson adds the sales application: an owner who says working capital has not yet said what the cash buys or when the cycle returns it.',
      },
    ],
    visual: {
      title: 'Convert a stated amount into a dated funding request',
      description:
        'A four-column discovery sequence for a practice call, read in order. Each column must be stated in the words of the owner before a product is named.',
      steps: [
        'Ask what the money buys, in the words of the owner, and write the answer verbatim',
        'Ask what must be paid and by when, then record the date of the obligation',
        'Ask what money will arrive to cover the resulting payments, and when',
        'Classify the purchase as a durable asset or a running-cycle need',
        'Read the four entries back and invite correction',
        'Label your reading as a hypothesis and name the document that would confirm it',
      ],
    },
  },
  '03': {
    explanation:
      'Revenue is what the business sold, not the cash left after materials, wages, rent, taxes and existing obligations. Profit is what remains after costs for a period are recognized. Spendable cash is what sits in an account on a given date and is free for a new obligation. A bank statement shows deposits, and a deposit can be a customer payment, a transfer between accounts the owner controls, a refund, or the proceeds of another advance, so a large deposit total can be assembled from money that is not sales at all. Our underwriting method reconciles sources before judging capacity, which means mapping each recurring deposit to an explanation rather than summing the column. SBA notes that most 7(a) term loans are repaid from business cash flow, describing repayment as a function of operating cash rather than of a balance at one moment. A bank balance also misleads in the other direction, because it can be high on the day it is read and low on the day a remittance leaves. Reconciling sources, deducting operating costs and overlaying existing debits produces a capacity view the owner can check, and any deposit that cannot be explained is a question rather than a resource.',
    example:
      'A fictional florist has a strong holiday month. Sales are up, the account shows a healthy total, and the owner points at the deposits as evidence that a new daily payment is affordable. Two facts change the picture. First, the wholesaler invoice for the holiday stock falls due the following week, so a large share of the deposits is already committed to goods that have left the shop. Second, one of the deposits was a transfer from a savings account belonging to the owner, which will not recur. A different fictional shop has steady sales but several existing daily debits that leave the account close to zero each morning. Neither owner can truthfully promise that every incoming dollar is available for a new remittance. In the florist case the useful response is to separate customer receipts from transfers, map the operating costs that follow the holiday, and then look at what remains; in the second case it is to list every existing debit and show the calendar before discussing any new obligation.',
    depth: {
      definitions:
        'Revenue is the value of goods or services sold in a period. Profit is revenue less the costs recognized against it. Cash flow is the movement of money in and out of the account on dated events. Spendable cash is the balance available at a moment after committed outflows. A transfer is a movement between accounts held by the same owner or by related entities, which is not a sale. Reconciliation is the matching of deposits to explanations.',
      mechanism:
        'The three quantities diverge because of timing and because earning and collecting are separate events. A sale on credit raises revenue before cash arrives, a stock purchase spends cash before the corresponding cost is recognized, and an owner transfer changes the bank balance without changing the business at all. Because a deposit column sums all of these, it cannot distinguish a business that sold well from a business that borrowed or moved its own money. Reconciliation works by attributing each recurring deposit to a source and each recurring outgoing to a purpose, so the residual free cash is a supported number rather than a headline.',
      secondExample:
        'Consider a fictional landscaping company that deposits 18,000 in a month. A deposit-only reading suggests comfortable capacity. Splitting the deposits shows 11,000 from customer invoices, 4,000 from a transfer out of retirement savings belonging to the owner, and 3,000 from a new advance already in place. Only the first figure is operating receipts, and of that 11,000 a large portion covers payroll for crews who have already worked. The capacity question is therefore about the 11,000 and the committed payroll, not about the 18,000. This is the same business, the same month and the same bank statement, read with and without source attribution.',
      mistake:
        'The standard mistake is arithmetic on the wrong column: total the deposits, subtract the proposed payment, and call the remainder capacity. A second mistake is to assume an unexplained deposit will repeat. A third is to treat explaining a deposit as hiding it; the point is to name it in the file, not to remove it, and an unexplained deposit is a question the provider will ask anyway.',
      application:
        'Take any practice statement covering three months and label every deposit that recurs with a source: customer invoice, owner transfer, lender disbursement, refund, or unknown. Label every recurring outgoing with its purpose. Present the result to the owner as three lines, operating receipts, other inflows and committed outflows, and ask which labels are wrong. When an unknown remains, write the question you would ask and the document that would answer it, and leave the amount in the file instead of editing it out.',
      summary:
        'A deposit is not a sale and a balance is not capacity. Name the source of every recurring deposit, deduct committed outflows, and quote only the cash that survives.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 4.1 Cash versus Accrual Accounting',
        url: 'https://openstax.org/books/principles-finance/pages/4-1-cash-versus-accrual-accounting',
        note: 'Read 4.1 for why recorded revenue and recorded cash differ, including the timing effects of credit sales and prepaid costs. The lesson applies that distinction to a bank statement: the statement is a cash record, but a deposit in it is not automatically a sale.',
      },
      {
        title: 'OpenStax, Entrepreneurship: 9.3 Accounting Basics for Entrepreneurs',
        url: 'https://openstax.org/books/entrepreneurship/pages/9-3-accounting-basics-for-entrepreneurs',
        note: 'Read 9.3 for the basic statements an owner can be asked for and what each one answers. The lesson adds the sales conversation: which statement answers the capacity question, and why a total of deposits answers none of them on its own.',
      },
    ],
    visual: {
      title: 'Reconcile deposits before judging repayment capacity',
      description:
        'A labelling sequence that turns a bank statement into a capacity figure an owner can check, read in order.',
      steps: [
        'List every deposit in the period with its date and amount',
        'Label each recurring deposit as customer receipt, transfer, disbursement, refund or unknown',
        'List every committed outgoing, including existing financing payments',
        'Deduct committed outflows from labelled operating receipts only',
        'State the unknown items as questions with the document that would answer each',
        'Describe the residual as capacity under stated assumptions, never as spare money',
      ],
    },
  },
  '04': {
    explanation:
      'A decision map names the people a transaction passes through before it can be signed: who can bind the business, who manages the cash and will feel the payment leaving, and who advises on contracts. Drawing the map early is a service to the owner, because it prevents a review from stalling at signature and prevents a payment calendar from being agreed with someone who does not control the account. The map also settles conduct. An accountant, a bookkeeper or a co-owner who asks for documents is not an obstacle to route around; each is part of the authority the provider will eventually have to satisfy, and a reputation built by bypassing them does not survive the first dispute. Authority is documented through the process of the provider, which usually means formation records, an operating agreement or bylaws, a resolution, and identity verification for the signer. Collect only what the process requires, consistent with FTC data-minimization guidance, so an internal map of people is not turned into a collection of personal documents. A decision map is not a workaround plan, and any note like use their name now and explain later belongs nowhere in a financing file.',
    example:
      'A fictional shop manager has met the broker three times and likes a quote. The owner signs contracts and is away for two weeks. The bookkeeper maintains the debit calendar and knows which days payroll lands. A useful next step is a joint review with the owner and the bookkeeper, held with the permission of the owner, at which the quote, the payment calendar and the signing-authority document are examined together. The alternative, common in practice, is to ask the manager to forward a private signature link so the paperwork can be completed quietly. That route produces a signature of contested authority and a payment schedule nobody who manages cash has seen. The map makes the difference visible: three people, three distinct roles, and one document request that covers all of them without asking anyone to act outside their role.',
    depth: {
      definitions:
        'A decision map is a record of the people involved, their role and the evidence of their authority. Signing authority is the legal power to bind the business, established by its formation and governance documents. A cash manager is whoever controls the account from which payments will be collected. Data minimization means collecting only the personal information the process needs rather than everything available.',
      mechanism:
        'A commercial financing agreement is enforced against an entity, so a provider must be able to show that the person who signed could bind it. Providers satisfy that requirement with their own document set, which a broker cannot replace by collecting a verbal assurance. The cash side has a parallel logic: a payment schedule that the person controlling the account has never seen is likely to fail at the first tight morning, and a failed debit generates fees, calls and sometimes a breach notice. Mapping the roles before documents are collected therefore addresses the legal and the operational failure at once, while the owner still has room to decide.',
      secondExample:
        'Contrast two fictional companies facing the same offer. The first is a single-member limited liability company where the owner is the sole signer and controls the account; the map has one node and the review takes an afternoon. The second is a partnership where one partner signs, the other partner pays the bills, and a hired controller reconciles the account monthly. The second company needs a resolution or an operating agreement clause, an introduction to the paying partner and a calendar review with the controller. Identical paperwork submitted by both would leave the second company with a signature of uncertain scope, and the missing review would surface only when a debit coincides with a supplier payment nobody had discussed.',
      mistake:
        'The tempting error is to treat an intermediary as friction, so an absent owner becomes a reason to have the manager sign, or a reason to use a name that already appears in the provider portal. Another error is to copy the entire ownership file to every party for convenience, which spreads personal information beyond the purpose. A third is to assume that whoever answered the phone holds authority, which is an assumption about a legal question.',
      application:
        'Before the next practice call, draw three boxes: signer, cash controller, adviser. Put names and roles in them, not job titles, and note which document would evidence each. Then write the sentence you will use to ask for the review, including the invitation to the adviser. Refuse, out loud in practice, any request to route around the signer, and write the refusal as a neutral sentence rather than an accusation. Finish by listing only the documents the provider process requires, with the reason for each.',
      summary:
        'Map the signer, the cash controller and the adviser before documents move. Authority is verified through the provider process, never borrowed or assumed.',
    },
    readings: [
      {
        title: 'SBA, Choose a Business Structure',
        url: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure',
        note: 'Read the comparison of structures for how ownership and management differ across sole proprietorships, partnerships, corporations and limited liability companies. The lesson builds the practical consequence: the structure a business has determines what evidence of signing authority a provider will ask for.',
      },
      {
        title: 'SBA, Stay Legally Compliant',
        url: 'https://www.sba.gov/business-guide/manage-your-business/stay-legally-compliant',
        note: 'Read the compliance overview for the records and agreements a business is expected to maintain, including licenses and contracts. The lesson adds the sales-specific rule that a broker may identify who holds authority but may never create it on behalf of an absent owner.',
      },
    ],
    visual: {
      title: 'Draw the decision map before collecting documents',
      description:
        'A sequence for identifying the people and the evidence around a commercial financing decision, read in order.',
      steps: [
        'Name the person who can bind the business and the document that proves it',
        'Name the person who controls the account that payments will leave from',
        'Name the advisers the owner wants involved, and ask permission to include them',
        'Write one document list drawn from the provider process, with a reason for each item',
        'Schedule a joint review rather than a hand-off to an unauthorized signer',
        'Record any refusal to involve the signer as a reason to pause, not to improvise',
      ],
    },
  },
  '05': {
    explanation:
      'Urgency and pressure are different things and a useful process separates them. A supplier deadline, an expiring equipment reservation or an insurance lapse are business facts, and a broker should investigate them with the owner because the date changes the financing question. A wish by the salesperson to close this week is not a business fact, and converting it into invented scarcity is a claim about the world for which the salesperson has no basis. FTC financing enforcement emphasizes truthful material claims, and the state frameworks address disclosures at the point of a specific offer rather than after a signature has already happened. That timing matters: a disclosure delivered after commitment is not a disclosure of a choice. The honest handling of urgency has a practical shape. Verify the date and its source, ask whether a deposit, a rental, a staged delivery or a supplier conversation changes it, and then let the owner decide with the schedule in hand. Reading the terms is not an obstacle that costs the owner the deal; it is the only step that makes the urgency meaningful, because acting fast on unsuitable terms converts a scheduling problem into a cash problem. Never invent a cancellation right, and never imply that the calendar leaves the owner fewer options than it does.',
    example:
      'A fictional bakery has an equipment reservation that expires on Friday. That is verifiable and it is real: the supplier will release the machine to another buyer. The same broker may not convert the date into a claim that a government program ends today or that the offer disappears tonight. The useful questions are narrower than either version. Is a deposit enough to hold the reservation, and for how long? Can the bakery rent a comparable machine for three weeks? Does a later delivery actually stop production, or only delay a planned expansion? Suppose the supplier will hold the order for a deposit of 2,000 on a total price of 20,000. The financing need is then a much smaller and simpler question than the headline request, and the terms can be reviewed without pretending the calendar is a cliff. If the reservation genuinely cannot be held, the owner still decides whether to sign unread or to let it go.',
    depth: {
      definitions:
        'Urgency is a real constraint set by a counterparty, an asset or a legal deadline. Pressure is urgency manufactured in the conversation to shorten deliberation. Scarcity is a claim that supply or an offer is limited in time or quantity. A material claim is a statement a reasonable owner would rely on when deciding. Point-of-offer disclosure is information delivered with a specific offer, before the owner commits.',
      mechanism:
        'Compressed deliberation reduces the number of comparisons an owner can make, which is why manufacturing compression is effective and why it is a conduct problem rather than a clever tactic. Real deadlines do the same thing without any deception, so the ethical response is to test whether the deadline can be split, postponed or worked around, and to widen the options of the owner rather than narrow them. A broker who verifies the date and finds a rented machine for three weeks has removed the pressure while keeping the urgency, which is the outcome that serves the business. A broker who invents a deadline to prevent a comparison has replaced the judgement of the owner with the calendar of the salesperson.',
      secondExample:
        'Two fictional deadlines look alike and behave differently. In the first, a wholesaler will not ship seasonal stock after the fifteenth, and late stock genuinely cannot be sold, so the date is real but the consequence concerns margin rather than survival. In the second, a lender has a promotional rate that ends at the close of a quarter, and the offer will still exist afterwards at a different cost. The first needs a delivery question and a decision about whether the season is worth financing; the second needs a comparison of the two rates. Treating both as emergencies produces a rushed decision on the second and no analysis on the first. Asking what changes after the date, and how it changes, is what separates them.',
      mistake:
        'The predictable error is to accept urgency as a reason to skip review, either because the owner is anxious or because the salesperson is. A second error is to answer a request for time with a warning about cancellation windows that the contract does not contain. A third is to confuse a real deadline of the owner with permission to overstate the terms, on the theory that a fast decision deserves a confident pitch.',
      application:
        'For any practice case that includes a date, write three lines: the date, who set it, and what verifiably changes after it. If the third line is vague, the next task is verification, not a proposal. Then list two alternatives that reduce the need for speed, such as a deposit, a rental, a staged delivery or a delay, and price the delay honestly, including what the business loses by waiting. Finish by rehearsing the sentence that offers reading time without implying that the deal is safe either way.',
      summary:
        'Verify the deadline, widen the options, and let the owner decide with the schedule in hand. Invented scarcity is a false material claim, not enthusiasm.',
    },
    readings: [
      {
        title: 'SBA, Loans',
        url: 'https://www.sba.gov/funding-programs/loans',
        note: 'Read the loan overview for how SBA lending is administered through participating lenders with review steps that take time, which is the factual answer to claims that a government program closes today. The lesson adds the conversational handling of a real deadline: verify the date, then widen the alternatives instead of compressing the decision.',
      },
      {
        title: 'SBA, Write your business plan',
        url: 'https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan',
        note: 'Read the planning guide for the elements a lender or adviser expects a business to be able to explain, including its market and financial picture. The lesson uses that expectation to justify time for review: a business that can describe its numbers is not served by signing terms nobody has read.',
      },
    ],
    visual: {
      title: 'Separate a real deadline from manufactured pressure',
      description:
        'A verification sequence for any conversation where time is being used as an argument, read in order.',
      steps: [
        'Write the deadline down together with the party who set it',
        'State what verifiably changes after the date, and what does not',
        'Ask whether a deposit, rental or staged delivery changes the need',
        'List the honest cost of waiting, including lost margin or a lost season',
        'Offer review time with the written cost and schedule in the hands of the owner',
        'Refuse to describe cancellation rights, waivers or program endings you cannot verify',
      ],
    },
  },

  '06': {
    explanation:
      'A consultative process has to permit not now, and a broker who cannot say it is not really advising. The clearest sign that a proposal has not established capacity is a repayment plan that depends on obtaining another advance: if the only source of the next payment is the next loan, the business is not repaying anything, it is rolling an obligation forward and increasing the total. Lender standards differ, so a salesperson should not invent universal revenue or credit cutoffs and should not pretend to know an approval threshold that no provider has published. SBA expressly ties its lending framework to repayment ability and program eligibility, which are questions about whether the business generates cash, not about whether it deserves another chance. Qualifying out without humiliating the owner means naming the problem in business terms, keeping the business separate from the person, and offering a next step that has value even if no financing happens. A documented cash review, an introduction to an accountant, a hardship contact at the existing provider or a referral to qualified counsel are all real outcomes. None of them is a sale, and all of them leave the owner with information and dignity, which is what makes an eventual no credible rather than punitive.',
    example:
      'A fictional diner asks for funding to cover repeated operating losses with no change to pricing, costs or demand. The request is real and the need is urgent, but the underlying condition is a shortfall that recurs every month, and another obligation adds a payment to that shortfall. A fictional caterer asks for the same amount while waiting on an invoice from a customer who has already acknowledged the work. Both owners need money and both sound similar on the phone, but one request has an identifiable conversion event and the other has none. The useful response to the diner is not a lecture about discipline. It is a specific question about what could change: which costs could move, whether pricing has been reviewed, what the existing providers have been told, and whether a professional review is available. The useful response to the caterer is a collection date and a comparison of a short bridge against waiting for the payment. The same tool, applied honestly, produces a sale in one case and a referral in the other.',
    depth: {
      definitions:
        'Repayment ability is the capacity of business cash flow to service an obligation. Rolling is funding a payment with new borrowing rather than with operating cash. A shortfall is a recurring gap between receipts and committed outflows. Qualifying out is ending a pursuit because the evidence does not support a sustainable plan. A referral is an introduction to a party whose role fits the problem, such as an accountant or qualified counsel.',
      mechanism:
        'Adding an obligation changes the future cash requirement, so a plan that funds todays payment with new money raises tomorrows payment by more than it relieved today. That arithmetic is why repeated borrowing against an operating shortfall accelerates rather than resolves the problem: each cycle consumes availability and adds a debit to a calendar that was already negative, until the calendar can no longer be funded at all. Lenders reach the same conclusion through repayment analysis, which is why SBA ties eligibility to repayment ability rather than to the size of the request. A broker who recognizes the pattern early spends the conversation on diagnosis, which is more useful to the owner than a chase that ends in a decline at the provider stage, after documents and hope have been spent.',
      secondExample:
        'Consider a fictional manufacturer with a large confirmed order that pays in ninety days, funded partly by a line of credit that is currently drawn to its limit. The near-term gap is a timing problem with a named source of repayment, so a bridge can be evaluated against the order and its collection terms. Now consider a fictional service company whose revenue has fallen because its largest customer left six months ago, and whose expenses have not changed. There is no conversion event and no named source, so the same bridge would fund a permanent gap for a while and then run out. The distinction is not the amount and not the character of the owner; it is whether a future receipt can be identified, dated and evidenced.',
      mistake:
        'The common error is to keep the conversation alive because the owner is hopeful, which delays the harder conversation and often damages the relationship when the decline finally arrives. The opposite error is to deliver a moral verdict, treating a cash shortfall as evidence of bad character, which shuts down the disclosure the broker needs in order to be useful. A third error is to promise that a renewal will cover the next cycle, when a renewal is a new underwriting decision that nobody involved has authority to guarantee.',
      application:
        'Write a practice script for the diner case with three moves: name the pattern in business terms, ask one diagnostic question, and offer one referral or review. Avoid adjectives about the owner and avoid predictions about approval. Then write the sentence that would end the conversation if the owner declines the review, and keep it courteous. Finally, list the three documents that would change your view, such as a signed contract, a collection confirmation or a cost reduction plan, so the qualification decision rests on evidence rather than on optimism.',
      summary:
        'If the next payment depends on the next advance, capacity has not been established. Say so in business terms, offer a real alternative, and leave the owner with dignity.',
    },
    readings: [
      {
        title: 'SBA, Loans',
        url: 'https://www.sba.gov/funding-programs/loans',
        note: 'Read the loan overview for how SBA frames eligibility around the business, its purpose and repayment, with lender review deciding the outcome. The lesson adds the sales-side discipline: a broker can identify a pattern that fails repayment logic without inventing a threshold or a decision.',
      },
      {
        title: 'OpenStax, Principles of Finance: 19.3 Cash Management',
        url: 'https://openstax.org/books/principles-finance/pages/19-3-cash-management',
        note: 'Read 19.3 for the techniques a business uses to manage receipts and payments, including short-term sources and the use of float. The lesson uses that material to separate a timing gap with a defined conversion event from a recurring operating shortfall that new debt cannot close.',
      },
    ],
    visual: {
      title: 'Test whether a request has a repayment source',
      description:
        'A qualification sequence for a practice case with no obvious conversion event, read in order.',
      steps: [
        'Ask what will produce the cash that services this obligation',
        'If the answer is another advance or a renewal, name that pattern plainly',
        'Ask one diagnostic question about costs, pricing or customer demand',
        'List the evidence that would change the view, such as a signed contract or a collection date',
        'Offer a specific alternative: a cash review, an accountant or a hardship contact at the provider',
        'Close with a courteous sentence that leaves the decision with the owner',
      ],
    },
  },
  '07': {
    explanation:
      'A feature is what a product does; relevance is why that feature might fit this particular business. Speed, flexibility and a fixed payment are all features, and each can be genuinely useful to one owner and irrelevant to another. None of them erases cost, and a comparison that lists features without cost and timing is a description rather than an analysis. The New York disclosure framework distinguishes the funding received, the finance charges, the timing of payments and the repayment mechanics, and those four dimensions belong inside a fair comparison whatever the product is called. Turning a feature into relevance means attaching a condition: a revolving line may match recurring inventory needs, subject to availability and borrowing conditions, whereas a term structure may be easier to evaluate for a one-time machine purchase. The conditional form is not hedging for its own sake; it states exactly what has to be true for the feature to help. It also protects the owner from a claim that cannot be withdrawn, such as unlimited cash whenever you want, which no commercial product actually offers. A broker who answers the better question by naming the four comparison dimensions gives the owner a frame they can reuse with a different provider, and a frame that works against the offer of the salesperson is the one that earns trust.',
    example:
      'A fictional Harbor Bakery asks what makes one option better than another. A weak answer names a benefit and stops: it is faster, or everyone gets approved. A useful answer attaches the feature to the purpose. Because the oven purchase is a one-time durable asset, a term structure with a defined maturity and a fixed schedule is easier to compare and easier to hold against the life of the equipment, so the relevant claim is that repayment matches the years the oven will work. If the same bakery later needs to fund flour and packaging before customer collections, a revolving line may be the closer fit, and the honest phrasing is that it may match recurring inventory needs subject to availability and current terms. Payroll is a constraint in both cases, so the payment calendar has to be laid over payroll dates before either option is called affordable. The price is stated separately in both branches, because speed and fit do not answer the cost question.',
    depth: {
      definitions:
        'A feature is a capability of a product, such as a draw facility, a fixed payment or an accelerated funding date. Relevance is the connection between a feature and a specific business need. A conditional claim states what must be true for the feature to help. An unconditional superiority claim asserts that one option is better without naming the measure or the constraint.',
      mechanism:
        'Owners buy reasons, not catalogues, so a feature becomes decision-relevant only when it is tied to the purpose, the timing and the cash constraints already identified in discovery. The tie is what makes the comparison testable: if the claim is that a structure matches a durable asset, the test is the useful life and the maturity date. If the claim is that a facility matches a recurring cycle, the test is the cycle length and the availability conditions. Without the tie, the salesperson is asserting a preference that the owner cannot check, and the owner has to decide on the strength of the assertion rather than on the fit.',
      secondExample:
        'Two fictional owners hear the same sentence about flexibility. A contractor with unpredictable material purchases in a seasonal cycle can use a facility whose availability follows documented receivables, because the borrowing need moves with the work in progress. A restaurant replacing a walk-in cooler has a one-time dated need and no use for a facility that must be monitored and renewed, since monitoring adds administration without adding value to a single purchase. The feature is identical in both conversations; the relevance is opposite. Describing the feature without the condition would lead the restaurant toward a product whose administration it cannot use, and would undersell the contractor, who does have a recurring need.',
      mistake:
        'The usual error is to answer a comparison question with a superlative: better, best, fastest. A second is to answer with the preference of the salesperson rather than the constraint of the owner, which sounds helpful and is not evidence. A third is to treat a feature as a guarantee, as in everyone gets approved or unlimited availability, which invites the owner to plan around something the contract does not promise.',
      application:
        'Take three features you are likely to describe and write each as a conditional sentence, naming the business condition and the limitation. Then write the four comparison dimensions you will always present: funding received, all costs, payment timing and repayment mechanics. Use them in a practice call on a fictional case and ask the owner which dimension matters most for the decision. If the owner names one, present the numbers for that dimension first rather than the one you usually lead with.',
      summary:
        'Name the feature, attach the condition, and compare on funding, cost, timing and repayment. A benefit without a condition is a claim the owner cannot check.',
    },
    readings: [
      {
        title: 'OpenStax, Entrepreneurship: 9.2 Special Funding Strategies',
        url: 'https://openstax.org/books/entrepreneurship/pages/9-2-special-funding-strategies',
        note: 'Read 9.2 for the range of funding routes an early business may consider and the different conditions each one carries. The lesson supplies the sales discipline that section does not: a feature must be tied to a specific business purpose and stated with its limits before it is called a fit.',
      },
      {
        title: 'SBA, Manage your finances',
        url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
        note: 'Read the finance overview for the ongoing tasks a business must run alongside any borrowing, including forecasting and record keeping. The lesson adds the comparison frame of funding received, all costs, payment timing and repayment mechanics, applied to whichever product is under discussion.',
      },
    ],
    visual: {
      title: 'Convert a product feature into a conditional relevance claim',
      description:
        'A rewrite sequence that turns a benefit statement into something an owner can test, read in order.',
      steps: [
        'State the feature in the words of the owner, without a superlative',
        'Name the business condition that would make the feature useful',
        'Name the limitation or availability condition attached to it',
        'Test the claim against the date and the size of the need from discovery',
        'Present funding received, all costs, payment timing and repayment mechanics',
        'Withdraw the claim if the condition fails rather than softening it',
      ],
    },
  },
  '08': {
    explanation:
      'A request to send information can mean genuine interest, a shortage of time or a polite refusal, and the three deserve different responses. The clarification should be simple and should not trap the owner: ask which material would help, and ask whether the owner prefers to read first or to schedule a review. That question converts an ambiguous request into a concrete commitment without making the owner repeat the refusal. Approved channels matter because information sent by an unapproved route, or to a personal device, may not be the material the firm has reviewed, and the owner has no way to tell. Collect only necessary data, consistent with the FTC recommendation that a business know what information it holds and minimize it, and treat a brochure request as exactly that. A request for an overview is not permission to submit applications to multiple providers, not consent for a credit inquiry and not an agreement to join a sequence of calls. The distinction is worth stating out loud at the point of sending, because it also protects the broker from a later misunderstanding. If the owner asks for no follow-up, that preference is part of the instruction, and honoring it converts a possible future relationship into a credible one.',
    example:
      'An owner says to send information. A useful reply is: "Certainly. Would a product overview or a side-by-side cost checklist help most? Would you prefer to contact me after reading, or schedule a review?" Suppose the owner answers that a cost checklist is what they want and that they will make contact. The next step is to send only that checklist through the approved channel, with the comparison dimensions visible, and to note the preference for contact to be initiated by the owner. A weak alternative is to send a prefilled application with a note that it saves time, which quietly converts a document request into a submission and may authorize an inquiry the owner did not intend. A second weak alternative is to promise a daily call so nothing falls through the cracks, which ignores the stated preference and is a route to an unwanted-contact complaint.',
    depth: {
      definitions:
        'A consent-based follow-up is contact the owner has agreed to receive, on a channel the owner has accepted. Approved channels are the systems a firm authorizes for sending client material. Necessary data is the minimum information required for the purpose at hand. An authorization for a credit inquiry is a specific permission, distinct from a request for general information.',
      mechanism:
        'The request of the owner answers a question about delivery and nothing else. Sales processes often treat any response as a stage advance, which is why an information request is processed as a warm lead and followed by applications, calls and text sequences. That reading is not supported by what the owner said. The practical remedy is to make the delivery explicit: what will be sent, by which channel, and what the owner will do next. Anything beyond that delivery is a new request for permission, which the owner can refuse without undoing the first.',
      secondExample:
        'Contrast two fictional owners. One asks for a cost checklist and says plainly that they will review it with an accountant next month. The other asks for a checklist, then calls back the same afternoon with a question about a specific invoice and asks what documents a provider would need. The first exchange is a delivery with a deferral; the second contains a new and specific request. The distinction is legible in what the owner said, and it tells the broker where to stop in one case and where permission exists to continue in the other. Treating both as equivalent, in either direction, misreads one of them.',
      mistake:
        'The predictable error is to treat information delivery as an opening for a submission, so a checklist arrives with an application attached. A related error is to use the request to justify repeated contact, or to move the conversation to a channel the owner did not choose for convenience. A third is to promise that the material is not an application when it authorizes an inquiry, which is a material misstatement about the document being sent.',
      application:
        'Prepare two short documents you would actually send: a product overview and a one-page cost checklist showing funding received, all costs, payment timing and repayment mechanics. In a practice call, ask which the owner wants and how they want to continue, then record the preference in one sentence. Draft the confirmation message that states the channel, the contents and the fact that no application has been submitted. Finish by writing the sentence you would use if the owner attaches a do-not-call instruction to the request.',
      summary:
        'Send what was asked for, through the approved channel, and state what was not sent. A document request authorizes delivery, not submission or a call sequence.',
    },
    readings: [
      {
        title: 'SBA, Write your business plan',
        url: 'https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan',
        note: 'Read the planning guide for the written material an owner is commonly asked to produce and review before seeking money. The lesson adds the handling of a document request in a sales conversation: deliver the specific material, name the channel, and never convert reading material into an application.',
      },
      {
        title: 'OpenStax, Entrepreneurship: 11.4 The Business Plan',
        url: 'https://openstax.org/books/entrepreneurship/pages/11-4-the-business-plan',
        note: 'Read 11.4 for what each section of a business plan is meant to communicate and to whom, which is useful context for judging what an owner asking for information actually needs. The lesson applies it to consent: the request defines the scope, and anything beyond it needs fresh permission.',
      },
    ],
    visual: {
      title: 'Handle a send-me-information request without trapping the owner',
      description:
        'A delivery sequence that keeps consent explicit from request to confirmation, read in order.',
      steps: [
        'Ask which material would help: an overview or a cost checklist',
        'Ask whether the owner will make contact, or wants a review scheduled',
        'Send only the requested material through the approved channel',
        'State clearly that no application has been submitted and no inquiry made',
        'Record any follow-up preference, including do not call, in one sentence',
        'Confirm the delivery and stop unless the owner makes a new request',
      ],
    },
  },
  '09': {
    explanation:
      'A clean no is a valid outcome, not a challenge to overcome and not a signal that the pitch was not good enough. The ethical standard in this course is to stop the pitch and record the preference through the approved procedures, because a refusal that is not recorded will be repeated by someone else on the next list. Calling, texting, recording and consent rules vary by channel and by jurisdiction, so compliance review is required before any real outreach and no script substitutes for it. A business number is not blanket permission to call indefinitely, and an owner who says remove me has given an instruction that does not require interpretation. The practical test of a professional process is what happens in the ten seconds after the refusal. Continuing with a rate, a last chance offer or a question about why not converts a preference into a dispute and usually ends any chance of a later conversation on better terms. Escalation matters when the removal cannot be processed immediately: tell the owner what will happen and by when, and do not claim the request is already complete when it is only queued. Honest handling of a refusal is also how a broker learns, because a recorded refusal is data about the list, the timing and the opening.',
    example:
      'An owner says that they are not interested and asks to be removed from the calls. A useful reply is: "Understood. I will record the do-not-contact request through our process and end the call." Then the call ends, and the preference goes into the system that governs future contact, not into a note only the individual will see. Compare a reply that argues: "Before you go, this is your last chance, and you have not heard the rate yet." That sentence manufactures urgency, ignores the refusal and invites a complaint that is entirely documented. A third version is also wrong in a subtler way: promising that the removal is complete when the request is only queued. The truthful version states what was done and what happens next, and it does not require the owner to police the outcome.',
    depth: {
      definitions:
        'A refusal is an instruction against further solicitation, whether or not the owner uses a formal phrase. A do-not-contact record is the entry in a firm system that governs future outreach. A consent rule is the requirement, set by channel and jurisdiction, that contact rest on permission. Escalation is routing an instruction to whoever can execute it when the salesperson cannot.',
      mechanism:
        'Outreach operates from lists, and lists are refreshed from records. If a refusal stays in the memory of one salesperson, the same owner appears on another list and is called again, which is how a single rude call becomes a pattern of complaints. Recording the preference breaks that loop by changing the data the next campaign reads. The mechanism also explains why the escalation path has to be known in advance: the person taking the call usually cannot edit every system, so the instruction needs an owner and a deadline rather than a hope.',
      secondExample:
        'Two fictional owners give the same instruction in different words. The first says remove me from your list, which maps directly to a do-not-contact record. The second says we are all set for now, which is more ambiguous and might mean the business already has funding arranged. The second deserves one clarifying question that is easy to answer, such as whether the owner prefers no further calls or a call in six months, and then whatever answer comes is honored. The first does not need a question. Treating both as identical wastes the time of one owner; treating the second as a refusal to be overcome is the same conduct error as ignoring the first.',
      mistake:
        'The common error is to hear not interested as a price objection and answer with a rate, because the rate was the only thing not yet said. A second error is to keep the record privately. A third is to over-promise, telling the owner it is done when the request has merely been queued, which produces a second unwanted call and a justified complaint.',
      application:
        'Write the exact sentences you will use for three cases: the clear refusal, the ambiguous deferral, and the refusal that names a channel. Then find out, inside your own organization, where a do-not-contact instruction is recorded and who executes it, and write that path on a practice card. Rehearse the refusal reply until it contains no argument, no rate and no question, and time it: a professional close on a refusal should take less than ten seconds.',
      summary:
        'Record the no, end the call, and do not argue with a rate. A refusal is an instruction, and honoring it is what makes any future permission meaningful.',
    },
    readings: [
      {
        title: 'SBA, Local Assistance',
        url: 'https://www.sba.gov/local-assistance',
        note: 'Read the assistance finder for the free and low-cost public channels an owner can use without any sales relationship, including district offices and small business development centers. The lesson adds the ethical use of that list: when an owner declines, pointing to public resources is a complete response rather than a reason to keep calling.',
      },
      {
        title: 'OpenStax, Entrepreneurship: 14.3 Managing Resources over the Venture Life Cycle',
        url: 'https://openstax.org/books/entrepreneurship/pages/14-3-managing-resources-over-the-venture-life-cycle',
        note: 'Read 14.3 for how resource needs change across the stages of a business, which is the reason a no today is not a permanent judgment about the business itself. The lesson applies it to conduct: the correct response to a refusal is a record and an exit, not an argument about timing.',
      },
    ],
    visual: {
      title: 'Close a refused call cleanly and record the preference',
      description:
        'A four-step sequence for the end of a call the owner has declined, read in order.',
      steps: [
        'Acknowledge the refusal in one short sentence with no argument',
        'State what you will do about it, using the approved process language',
        'End the call without a rate, a question or a last chance offer',
        'Record the preference in the system that governs future outreach',
        'Escalate to whoever executes the change if you cannot complete it',
        'Tell the owner honestly what is done and what is still queued',
      ],
    },
  },
  '10': {
    explanation:
      'A discovery close is an agreement about the next investigative step, not an agreement to accept financing, and the distinction has to be audible to the owner. The teach-back is the tool: summarize the purpose, the constraint and the open question in the words of the owner, then ask for correction. A summary the owner edits is worth more than a summary the owner accepts, because the correction is where the real constraint usually appears. The SBA application process depends on the lender and the circumstances, so collecting documents establishes a file and nothing more, and no salesperson can convert a document request into an approval. Evidence requests should be narrow and secure, consistent with data-minimization practice, and each request should carry a reason the owner can understand. Closing discovery well also protects the next conversation: if the summary names the comparison the owner wants and the document checklist the provider actually requires, the following call has a defined purpose. If the summary instead implies that sending statements means approval, the next conversation has to undo a false belief, which is harder than never creating it. A teach-back also surfaces disagreement early, while the owner is still comfortable saying that the summary is wrong.',
    example:
      'A useful discovery close for a fictional Harbor Bakery sounds like this: "You want to replace the oven, you cannot disrupt payroll, and you want to compare equipment financing with other options. Is that accurate? If you want, we can request the document checklist from the provider before any application." The owner corrects one item, which is the point of the exercise: payroll is not the constraint, a lease payment on the van is. The summary changes and the comparison improves. Suppose the owner then asks whether sending statements means approval. The answer is that it does not, that documents support review, that only the provider decides after its own process, and that the owner still chooses whether to proceed. A weak close states that the paperwork is a formality and the funding is all but done, which produces an owner who believes a decision has been made and a file that still has to be underwritten.',
    depth: {
      definitions:
        'A teach-back is a summary the listener corrects, used to confirm shared understanding. A discovery close is the end of the questioning stage, defined by an agreed next step. A document checklist is the list a specific provider requires for review. An approval is a decision of that provider, made under its own process, which no broker can grant.',
      mechanism:
        'Owners often describe a need in the terms available to them, which may be a product name from an advertisement or a number from a previous offer. A summary in the words of the broker therefore has two possible outcomes: it either matches the meaning of the owner or it reveals a mismatch. Only the owner can tell which, so the summary is offered for correction rather than for agreement. The same mechanism applies to documents. A request is understood as a stage of approval unless it is framed otherwise, because in many sales processes documents do come after a soft yes. Naming the actual purpose of the collection prevents that inference and keeps the consent of the owner meaningful.',
      secondExample:
        'Contrast two fictional closes. In the first, the summary is a sentence the owner cannot correct because it is too general: you need working capital and want to grow. The owner agrees and learns nothing. In the second, the summary is specific: you need 40,000 for a machine that ships in eight weeks, you cannot take a weekly debit during your slow quarter, and you want to see whether a bank term loan is realistic before considering other options. The second summary invites a correction about the shipping date and reveals that the slow quarter is longer than assumed. The difference is not length; it is whether the summary contains claims specific enough to be wrong.',
      mistake:
        'The recurring error is to ask a closing question that sounds like a commitment, such as shall we get you started, which converts the end of discovery into a soft sale. A second error is to imply that documents equal approval, either directly or by describing a checklist as the last step. A third is to collect a broad bundle of statements to save a round trip, which exceeds the purpose and creates a data problem as well as a consent problem.',
      application:
        'Write a four-part summary template: purpose, amount and date, the constraint the owner named, and the comparison the owner wants. Use it in a practice call and count the corrections. Then write the document request sentence, including the provider that asked for each item and the purpose of each. Finally rehearse the answer to the approval question until it is three sentences or fewer and contains no encouragement that a decision has effectively been made.',
      summary:
        'Close discovery with a summary the owner can correct and a narrow, explained document request. Documents support review; they never constitute approval.',
    },
    readings: [
      {
        title: 'SBA, 7(a) loans',
        url: 'https://www.sba.gov/funding-programs/loans/7a-loans',
        note: 'Read the 7(a) page for how an application is made through a participating lender and how requirements follow the lender and the circumstances. The lesson adds the conversational rule that follows from it: a document request is the start of review, and no broker sentence may imply that an approval already exists.',
      },
      {
        title: 'OpenStax, Entrepreneurship: 9.4 Developing Startup Financial Statements and Projections',
        url: 'https://openstax.org/books/entrepreneurship/pages/9-4-developing-startup-financial-statements-and-projections',
        note: 'Read 9.4 for the statements and projections a business is usually asked to produce when seeking money. The lesson applies that list to a narrow and explained document request at the end of discovery, so the owner knows what each item is for before anything is sent.',
      },
    ],
    visual: {
      title: 'Close discovery with a teach-back and a narrow request',
      description:
        'A four-part summary sequence followed by a document request, read in order.',
      steps: [
        'State the purpose in the words of the owner and let the owner correct it',
        'State the amount and the date the money is needed',
        'State the constraint the owner named, such as payroll or an existing payment',
        'State the comparison the owner wants, including waiting or not proceeding',
        'Ask whether the summary is accurate and record every correction',
        'Request only the items a named provider requires, each with its purpose',
      ],
    },
  },
  '11': {
    explanation:
      'A merchant cash advance is commonly structured as a purchase of future receivables: the funder pays an upfront amount for an agreed purchased amount, and collects it through specified remittances, often as a share of receipts or as a fixed debit. That structure is written into the contract, but the contract label does not settle its legal character. The New York Attorney General has described a case in which loans were disguised as merchant cash advances, and that outcome is a judgment about those facts rather than a statement about every provider or every contract. Classification depends on the facts of the arrangement and on the jurisdiction, and the facts that matter are typically whether repayment is genuinely contingent on receipts, whether reconciliation is meaningful, and what recourse the funder retains. A broker who says not a loan, so no rules apply has replaced analysis with a slogan and has told the owner something they cannot rely on. The sales obligation is narrower and clearer: describe the mechanics accurately, show the purchased amount, the remittance basis and the reconciliation terms, and refer legal interpretation to qualified counsel. The classification question is not one the owner should have to solve alone, and it is not one the broker should answer confidently.',
    example:
      'A fictional Harbor Bakery is offered a receivables purchase. The offer states an upfront amount, an agreed purchased amount and an estimated daily debit, with a reconciliation clause the owner has not read. The useful questions are specific. What happens when sales fall, and how does the remittance change? Is reconciliation a real procedure with a defined evidence standard and a stated response time, or a discretionary courtesy? Is there recourse to the owner personally if receipts are insufficient, and what triggers a default? Asking those questions is not legal advice; it is the broker showing the owner where the contract does work that a label cannot do. The owner may then ask whether the arrangement is a loan. The answer is that the name alone does not decide it, that the terms, the conduct and the jurisdiction need review, and that legal interpretation belongs with qualified counsel rather than with the person selling the product.',
    depth: {
      definitions:
        'A merchant cash advance is a financing structure commonly framed as the purchase of future receivables for an agreed purchased amount. Reconciliation is the contractual process for adjusting remittances to actual receipts. Recourse is the ability of the funder to pursue the owner or the business beyond the purchased receipts. Legal character refers to how the arrangement is classified in law, which is a question of substance and jurisdiction.',
      mechanism:
        'Classification follows how an arrangement actually operates, so the design choices inside the contract decide most of the argument. If remittances vary with receipts and reconciliation is prompt and evidentiary, the purchase framing has operational support. If remittances are fixed regardless of receipts, if reconciliation requires a request the funder can decline, and if a personal guarantee stands behind the balance, the economics resemble a repayment obligation more than a purchase of an uncertain stream. The enforcement record illustrates why the label alone is not decisive, and it also illustrates why a salesperson should not resolve the question in either direction.',
      secondExample:
        'Two fictional contracts carry the same title. The first sets a remittance at a percentage of daily card receipts, requires the funder to adjust on request with statements as evidence, and gives the owner a right to contest a reconciliation within a stated period. The second sets a fixed weekday debit, states that the funder may reconcile in its sole discretion, and adds a personal guarantee. Reading only the title, both are merchant cash advances. Reading the remittance and reconciliation terms, the two arrangements impose different risks on the owner and would likely be analyzed differently, which is precisely why the task of the broker is to surface those clauses rather than to name the product.',
      mistake:
        'The standard error is the exemption slogan: it is a purchase, so lending rules do not apply. A second error is the opposite slogan, borrowed from an enforcement headline, that all such products are disguised loans, which overstates what a single case establishes. A third is to answer a question about personal exposure by pointing at the product category instead of the guarantee and recourse terms in the document.',
      application:
        'Take a practice offer and answer four questions on paper: what is the remittance basis, what happens to the remittance when receipts fall, what evidence and deadlines does reconciliation require, and what recourse exists if receipts do not cover the purchased amount. Mark each answer with the clause it came from, and mark any answer you cannot find as unresolved rather than as none. Then write the sentence that refers classification to qualified counsel, and keep it short enough to say out loud without sounding evasive.',
      summary:
        'A receivables purchase is described by its remittance, reconciliation and recourse terms, not by its title. Show the clauses and send classification to qualified counsel.',
    },
    readings: [
      {
        title: 'OpenStax, Entrepreneurship: 9.2 Special Funding Strategies',
        url: 'https://openstax.org/books/entrepreneurship/pages/9-2-special-funding-strategies',
        note: 'Read 9.2 for how alternative funding routes differ in cost structure and in what the funder receives in return. The lesson adds the contract-reading discipline a survey cannot supply: the remittance, reconciliation and recourse clauses decide what the owner has actually taken on.',
      },
      {
        title: 'OpenStax, Principles of Finance: 17.2 The Costs of Debt and Equity Capital',
        url: 'https://openstax.org/books/principles-finance/pages/17-2-the-costs-of-debt-and-equity-capital',
        note: 'Read 17.2 for why the cost of capital depends on the claim the funder holds and the risk it bears. The lesson applies that idea to a purchase framing: whether the funder or the owner bears receipt risk is the question the contract answers, not the name on the cover.',
      },
    ],
    visual: {
      title: 'Read a receivables purchase offer for what it does',
      description:
        'A clause-by-clause reading sequence for a practice merchant cash advance offer, in order.',
      steps: [
        'Find the upfront amount and the agreed purchased amount',
        'Identify whether the remittance is a percentage of receipts or a fixed debit',
        'Read what the remittance does when receipts fall',
        'Read the reconciliation procedure: evidence, deadlines and response time',
        'Identify recourse, guarantees and default triggers',
        'Mark every unresolved clause and refer legal classification to counsel',
      ],
    },
  },

  '12': {
    explanation:
      'A business line of credit permits draws under a stated limit and under the conditions in the agreement, and repayment may restore availability when the facility is genuinely revolving. Those two words, under a stated limit and under the conditions, carry most of the teaching, because a limit is a ceiling and not a balance. Availability can be reduced by an outstanding balance, by a borrowing base tied to eligible collateral, by covenants, by a freeze right or by a monitoring requirement that has not been satisfied. Renewal is a separate question from availability: many facilities have a stated term and renew only by a decision, so a line that exists this quarter is not a permanent resource. The SBA Working Capital Pilot explicitly offers monitored lines of credit, which is a useful reminder that monitoring is a normal feature of these products rather than an insult to the borrower. Fees also deserve their own line in any comparison, because draw fees, unused-line fees and annual charges are not interest and do not appear in a headline rate. A product marketed as a line may in fact make separate advances with separate costs, and the only way to know is to read the agreement rather than the brochure.',
    example:
      'A fictional wholesaler buys inventory thirty days before customer collections and wants a facility that follows that cycle. The offer shows a limit of 60,000 with a borrowing base of 80 percent of eligible receivables, monthly monitoring reports, and a freeze right if a report is late. In a good month eligible receivables of 70,000 support 56,000, above the drawn balance, so availability looks comfortable. In a slow month, if aging pushes 20,000 of invoices past the eligibility window, the base falls and availability falls with it, exactly when the wholesaler needs it most. The owner reads the 60,000 headline and concludes that the cash is always there. The useful conversation is not about the headline. It is about the monitoring schedule, the definition of eligible, the timing of report submission and the consequence of a late report, followed by a comparison of the total cost of draws against a term loan for the durable part of the need.',
    depth: {
      definitions:
        'A limit is the maximum outstanding amount permitted under the agreement. Availability is what can actually be drawn at a moment after balances, reserves and conditions. A borrowing base ties draws to eligible collateral. A covenant is a contractual promise the borrower must keep. A freeze right lets the lender suspend draws on a defined trigger. Revolving means repaid principal restores availability, subject to those conditions.',
      mechanism:
        'A line is designed to fund a cycle, so its monitoring is designed to confirm that the cycle is behaving. That is why eligibility rules, reporting requirements and freeze rights cluster together: they let the lender reconfirm the collateral position each period and adjust availability without renegotiating the facility. The practical consequence for the owner is that availability moves with the health of the business and can therefore fall at the moment working capital is tightest. Understanding the mechanism changes the planning: a line can be a sound tool for a predictable cycle and a poor substitute for a reserve, because its availability is correlated with the conditions that create the need.',
      secondExample:
        'Consider a fictional caterer with a large contract that pays in stages after each event. A line with a receivables base would expand after invoicing and contract before the next event, which matches the pattern of the work but leaves a gap whenever a customer pays slowly. A term loan of a fixed amount would not expand and contract, so it costs interest on the full balance whether or not the need is present, but it also cannot be withdrawn by a monitoring trigger. Neither is universally better; the comparison depends on how reliably the cycle repeats and on how much the owner values certainty over cost. A broker who describes only the flexibility has omitted the correlation risk, and one who describes only the certainty has omitted the cost of unused money.',
      mistake:
        'The common error is equating the headline limit with spendable cash, so an owner plans payroll against a number that cannot be drawn. A second is to assume that repayment restores availability, when a stated term, a renewal decision or a reduced base may prevent it. A third is to compare a line against a term loan on the interest rate alone, ignoring draw fees, monitoring obligations and the cost of maintaining an unused facility.',
      application:
        'For a practice offer, write the availability formula from the agreement: limit, less outstanding, less reserves, subject to base and conditions. Test it with one favorable and one adverse month, and note the date each monitoring report is due. List every fee with its trigger, separating draw fees, unused-line fees and periodic charges from interest. Then write the two sentences you would use to explain to the owner that a limit is a ceiling and that availability can fall when receipts slow.',
      summary:
        'A limit is a ceiling, not a balance. Availability depends on eligibility, monitoring and covenants, and can tighten exactly when the business needs it.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 19.1 What Is Working Capital?',
        url: 'https://openstax.org/books/principles-finance/pages/19-1-what-is-working-capital',
        note: 'Read 19.1 for the operating cycle a line of credit is designed to fund, including the gap between paying suppliers and collecting from customers. The lesson adds the facility mechanics: how eligibility and monitoring rules convert that cycle into a drawable amount that can move.',
      },
      {
        title: 'SBA, Loans',
        url: 'https://www.sba.gov/funding-programs/loans',
        note: 'Read the loan overview for how SBA describes its working capital lending and the lender review that accompanies it. The lesson applies the general point that availability is conditional to a specific line of credit, with a borrowing base and a monitoring schedule the owner must be able to meet.',
      },
    ],
    visual: {
      title: 'Calculate availability under a monitored line',
      description:
        'A sequence for turning a stated limit into a drawable amount, read in order.',
      steps: [
        'Start with the stated limit and write it down as a ceiling',
        'Subtract the outstanding balance',
        'Apply the borrowing base to eligible collateral for the period',
        'Deduct contractual reserves and any availability blocks',
        'Check that covenants are met and monitoring reports are current',
        'Compare the result with payroll and supplier dates before calling it available',
      ],
    },
  },
  '13': {
    explanation:
      'A term loan advances funds with a repayment schedule and a maturity date, and the schedule is where the cost lives. Reviewing principal, interest, fees, collateral, guarantees and any balloon is the minimum, because a monthly payment alone reports a fraction of the obligation. Two loans can have the same payment and very different totals once the term, the fees and a final payment are counted. SBA explains that most 7(a) term loans are repaid with monthly principal-and-interest payments and that payments on variable-rate loans can change, which is a feature of that program rather than a rule for every lender. Conventional lenders set their own terms, so SBA features do not automatically apply to a conventional offer, and a broker who imports them has described a product the owner is not being offered. A balloon is the clearest example of why the schedule matters: a payment that looks comfortable can end with a large balance that must be refinanced or paid from cash the business has not yet earned. Asset life is the sizing test. An obligation that outlives the asset it funded leaves payments behind after the benefit has gone, and one that ends far sooner concentrates the cost.',
    example:
      'Fictional Harbor Bakery needs an oven with an expected service life of ten years. A conventional equipment term loan offers a five-year schedule with a fixed monthly payment of 720 on 38,000 borrowed, and the offer includes a 2 percent origination fee and a personal guarantee. A short remittance product offers a weekly debit that costs less per month in the first half of the season and more in the second. The longer term reduces the immediate strain, and the owner notices that first. Whether it is preferable depends on the numbers nobody has yet assembled: total payments across five years, the fee added at funding, the guarantee exposure, and whether the oven will still be productive when the last payment is made. The comparison is not between 720 per month and a weekly debit; it is between two dated schedules with all costs attached, evaluated against a business that must keep payroll covered through a slow winter quarter.',
    depth: {
      definitions:
        'Principal is the amount borrowed. Interest is the charge for the use of funds over time. A maturity date is the date the final payment is due. A balloon is a final payment larger than the preceding ones. Collateral is property securing the obligation. A guarantee is a separate promise by a person or entity to be liable if the borrower does not pay. Amortization is the pattern in which principal is reduced across the term.',
      mechanism:
        'A term structure prices the time value of money across the whole term, so lengthening the schedule lowers each payment and raises the total interest paid. That trade is not a defect; it is the product. It becomes a problem when the term is longer than the life of the funded asset, because the business keeps paying for something that no longer produces revenue, or when a final balloon lands on a date the business was never asked about. Variable-rate payments add a second moving part: the payment can change with the index, so a stress case must assume a higher payment rather than the current one. Reading the schedule as a dated list of outflows makes all three visible at once.',
      secondExample:
        'Suppose two fictional offers for the same 40,000 machine. The first is a four-year schedule with a fixed payment and no balloon. The second has a lower payment for three years and a final payment of 9,000. An owner focused on the monthly figure prefers the second and is not wrong about the monthly figure. The owner who maps the full schedule sees that the second requires a funding decision in year three, on top of the 9,000, and that if sales are weak at that date the choice may be a refinance at whatever terms then exist. The first offer was more expensive per month and required no future decision. Naming that difference is the comparison; deciding between them belongs to the owner.',
      mistake:
        'The recurring error is choosing on the smallest monthly payment, which is easy to present and hides term, fees and balloon. A related error is assuming that a future refinance will cover a final payment, which converts a known obligation into an assumption about a future approval. A third is to quote SBA program features as though they applied to a conventional loan, or to describe a conventional loan as though a government guarantee existed.',
      application:
        'Build a one-page schedule for any practice offer: funding date, net proceeds, every payment date, the final payment and any fees at each stage. Add a stress row showing the payment if a variable rate rises by two percentage points. Then compare the last payment date with the useful life of the thing being funded and state whether the obligation outlives the asset. Finish by writing the sentence you would use to raise a balloon with an owner who has not noticed it.',
      summary:
        'A term loan is its schedule: principal, interest, fees, guarantees and any balloon. Match the maturity to the asset life and never choose on the monthly payment alone.',
    },
    readings: [
      {
        title: 'SBA, 7(a) loans',
        url: 'https://www.sba.gov/funding-programs/loans/7a-loans',
        note: 'Read the 7(a) page for how the program describes terms and repayment, including the note that payments on variable-rate loans can change. The lesson adds the comparison method: total payments, fees, maturity and any balloon, assessed against the working life of what the money buys.',
      },
      {
        title: 'OpenStax, Principles of Finance: 17.2 The Costs of Debt and Equity Capital',
        url: 'https://openstax.org/books/principles-finance/pages/17-2-the-costs-of-debt-and-equity-capital',
        note: 'Read 17.2 for how the cost of debt reflects the term and the risk the lender carries. The lesson applies it to the borrower view: a longer term lowers periodic strain and raises total cost, so both figures belong in the same sentence when offers are compared.',
      },
    ],
    visual: {
      title: 'Audit a term loan as a dated schedule',
      description:
        'A comparison sequence that turns a monthly payment into a full obligation, read in order.',
      steps: [
        'Write the amount funded and the net proceeds after fees',
        'List every payment date and amount through maturity',
        'Identify any balloon or final payment larger than the rest',
        'List collateral, guarantees and any personal exposure',
        'Stress a higher variable payment rather than assuming the current one',
        'Compare the maturity date with the working life of the funded asset',
      ],
    },
  },
  '14': {
    explanation:
      'The SBA 7(a) program provides guarantees to participating lenders, and the business applies through the lender rather than through a salesperson claiming to be the SBA. That structure is the whole lesson, because every misunderstanding in this area follows from collapsing the guarantee and the decision into one thing. Eligible uses include working capital, equipment and certain refinancing, subject to program rules and lender review, so a funding request that would be eligible in principle can still be declined by the lender in front of it. The guarantee supports the lender against a defined portion of loss; it does not approve the owner, does not make the transaction risk free, and does not remove the repayment obligation or any personal guarantee the lender requires. A broker may assist truthfully within its role, which means describing the process accurately and refusing to call an ordinary product SBA approved. Exact eligibility, rates and funding dates change with program rules and lender policy, so any statement about them should be checked against current materials rather than recalled from a previous conversation. The practical discipline is to identify the lender and its process out loud, and let the owner hear who actually evaluates the file.',
    example:
      'Fictional Ridge Manufacturing wants to fund a machine and some working capital. The owner has heard that the government guarantees the loan and asks whether that means the business cannot lose. The useful answer is that the guarantee is for the lender and the owner still owes the debt, still signs whatever guarantee the lender requires, and still has to service the schedule. The next step is procedural: identify a participating lender, ask what that lender requires for a file of this kind, and prepare records accordingly. A broker may assist within its role, for example by helping the owner assemble a complete file and understand the process, and it must not describe an ordinary merchant cash advance as SBA approved or imply that an application has been filed when it has not. The owner should leave the conversation knowing which institution evaluates the file and what happens next.',
    depth: {
      definitions:
        'A guarantee, in this context, is the SBA commitment to a participating lender covering a defined portion of loss. A participating lender is a financial institution authorized to make SBA-backed loans. Lender review is the credit decision of the lender. A personal guarantee is a separate promise by an individual to be liable for the debt. Program eligibility is the set of rules defining which businesses and uses qualify.',
      mechanism:
        'The guarantee reduces the risk to the lender on a defined portion of the loan, which is why lenders participate and why terms can differ from what they would offer without it. It operates between the agency and the lender. The borrower relationship remains with the lender: the application, the underwriting, the servicing and the collections all run through that institution. Confusing the layers produces two opposite errors, both damaging. One treats the guarantee as an approval and stops preparing a file. The other treats it as irrelevant and never asks whether a participating lender is available. The accurate model keeps both facts: a real program benefit to the lender, and a real credit decision the owner still faces.',
      secondExample:
        'Two fictional owners ask about the same program. The first asks whether approval is easier, and the useful answer describes the lender review, the file requirements and the fact that eligibility rules and lender standards both apply. The second asks whether a product a broker has been pitching is SBA approved. If that product is an ordinary merchant cash advance from a private funder, the answer is no, and there is no softer version of that answer. The first conversation keeps a realistic path open and the second prevents a false claim from entering a decision, and both depend on the same habit: name the institution and the process rather than the program label.',
      mistake:
        'The standard error is to say SBA approved about a product the agency has never reviewed. A related error is to describe the guarantee as insurance for the owner, which inverts who is protected. A third is to quote a rate, an eligibility rule or a funding timeline from memory when program terms and lender policies change and vary.',
      application:
        'Write a short factual explanation of the program in four sentences, then check every factual element against the current SBA page rather than against recollection. In a practice call, answer the cannot lose question in three sentences that mention the lender, the repayment obligation and any personal guarantee. Then write the sentence you would use when a product being discussed is not part of the program, keeping it plain and free of any implication that the product is illegitimate.',
      summary:
        'The guarantee protects the lender, not the owner. The lender evaluates the file, the debt remains, and no private product becomes SBA approved by being called that.',
    },
    readings: [
      {
        title: 'SBA, 7(a) loans',
        url: 'https://www.sba.gov/funding-programs/loans/7a-loans',
        note: 'Read the 7(a) page for the program description, the eligible uses and the fact that the loan is obtained through a participating lender. The lesson adds the conduct rule for sales conversations: describe who evaluates the file and never label a private product as SBA approved.',
      },
      {
        title: 'SBA, 504 loans',
        url: 'https://www.sba.gov/funding-programs/loans/504-loans',
        note: 'Read the 504 page to see a second program with a different structure, delivered through certified development companies and aimed at fixed assets. Comparing the two shows why the phrase SBA loan is too vague to describe an offer, and why the delivery channel belongs in any accurate explanation.',
      },
    ],
    visual: {
      title: 'Explain an SBA-backed loan without merging the layers',
      description:
        'A four-layer sequence for describing program financing accurately, read in order.',
      steps: [
        'Name the program and the agency role as a guarantee to the lender',
        'Name the participating lender and the fact that it makes the credit decision',
        'State the eligible uses and note that lender standards still apply',
        'State that repayment and any personal guarantee remain the obligation of the owner',
        'Refuse to describe any private product as SBA approved',
        'Check current program terms before quoting a rate or a timeline',
      ],
    },
  },
  '15': {
    explanation:
      'Equipment can be financed with a loan or acquired under a lease, and the two differ in ownership, security, insurance, maintenance, end-of-term conditions and total cash outlay. A loan normally leaves the business owning the asset while the lender holds a security interest in it. A lease normally leaves ownership with the lessor until a buyout or a return is completed, so the payment pattern is not the only difference and is often not the most important one. The New York commercial-finance framework treats lease financing as a distinct disclosure category, which reflects how differently the cash flows and the obligations run. A low lease payment does not establish ownership at the end, and a lease described as a rental with an option is not the same as a purchase with a final payment. SBA financing also includes asset-oriented alternatives, including the 504 program for fixed assets, which is a reminder that the funding menu for equipment is wider than a loan or a lease. The comparison that serves the owner is the complete acquisition path: all payments, the option or buyout price, maintenance and insurance obligations, tax treatment left to the accountant, and what happens if the equipment no longer fits the business.',
    example:
      'Fictional Harbor Bakery receives two offers for the same oven. The first is a loan with a five-year schedule, a security interest in the oven and ownership on completion. The second is a lease with 48 monthly payments, a stated buyout of 3,000 at the end, insurance and maintenance obligations on the lessee, and a return requirement if the buyout is not exercised. The lease payment is lower and the owner notices. The complete comparison lists the total of the 48 payments plus the buyout against the total of the loan, adds the insurance and maintenance obligations that the loan does not impose, and states plainly that ownership transfers only if the buyout is paid. A third offer might be a lease with a 1,000 buyout and no maintenance obligation, which changes the conclusion again. The word lease has not disclosed anything about the end of the term; the buyout clause has.',
    depth: {
      definitions:
        'A loan advances funds to purchase an asset, with ownership in the borrower and a security interest held by the lender. A lease grants use of an asset for a term, with ownership retained by the lessor. A buyout is an end-of-term price at which the lessee may acquire the asset. A return condition is the obligation to give the asset back in a stated condition. Total cash outlay is every payment and fee across the acquisition path.',
      mechanism:
        'The structure decides who carries residual value risk. Under a purchase, the business carries the risk that the asset is worth less than expected and keeps the benefit if it is worth more. Under a lease, the lessor carries that risk and is compensated through the payment structure and the buyout price. Maintenance and insurance obligations shift operating cost between the parties, and a return condition shifts the risk of wear back to the lessee. None of these is hidden by the payment amount, so a comparison on payment alone systematically favors the structure that has moved obligations elsewhere rather than removed them.',
      secondExample:
        'A fictional landscaping company needs a truck it will keep for eight years and drive hard. Ownership lets it depreciate the asset, sell it at the end and control maintenance, which fits a long holding period. A fictional caterer needs a refrigerated trailer for one seasonal contract and expects the work to end after two seasons. A lease with a modest buyout and a return option gives that business an exit from an asset it may not need again. The same two products appear in both conversations; the fit depends on how long the business expects to keep the asset and how much it values avoiding residual risk. Reversing the fits would saddle each business with the structure that suits the other.',
      mistake:
        'The usual error is to compare a lease payment with a loan payment and stop there, which ignores the buyout, the total payments and the obligations that moved. A second is to assume that ownership transfers at the end of a lease automatically, when it depends on an exercised option or a completed purchase. A third is to present tax or accounting treatment as advice; that belongs with the accountant, who can see the position of the entity.',
      application:
        'For each practice offer, write five lines: total payments, upfront amounts, buyout or final payment, obligations moved to the business such as insurance and maintenance, and what happens at the end of the term. Then state the expected holding period and mark whether the structure or the holding period is the mismatch. Ask the accountant about tax and accounting treatment in one written question, and record the answer rather than inferring it.',
      summary:
        'Compare who owns the asset, what it costs to keep or return it, and every payment along the way. A low lease payment says nothing about ownership.',
    },
    readings: [
      {
        title: 'SBA, 504 loans',
        url: 'https://www.sba.gov/funding-programs/loans/504-loans',
        note: 'Read the 504 page for a fixed-asset financing structure delivered through certified development companies, which is a third route beyond a conventional loan or a lease. The lesson applies the same comparison discipline: ownership, obligations, total cash outlay and what happens at the end of the term.',
      },
      {
        title: 'OpenStax, Principles of Finance: 4.1 Cash versus Accrual Accounting',
        url: 'https://openstax.org/books/principles-finance/pages/4-1-cash-versus-accrual-accounting',
        note: 'Read 4.1 for how acquiring an asset is recorded and why the timing of cash payments differs from the recognition of cost. The lesson uses that distinction to keep the equipment cash comparison honest, and refers tax and accounting treatment to the accountant rather than guessing it.',
      },
    ],
    visual: {
      title: 'Compare an equipment loan with a lease on the same asset',
      description:
        'A five-line comparison sequence for a practice equipment offer, read in order.',
      steps: [
        'Write the total of all payments under each structure',
        'Add upfront amounts, fees and any security deposit',
        'Record the buyout or final payment and whether it is optional or required',
        'List obligations moved to the business, including insurance and maintenance',
        'State what happens at the end of the term: ownership, return or renegotiation',
        'Compare the expected holding period with the length of the obligation',
      ],
    },
  },
  '16': {
    explanation:
      'Invoice financing and factoring are related and not identical. Invoice financing generally uses receivables to support borrowing, so the business borrows against invoices and repays, while still collecting from its customers. Factoring involves selling receivables under a purchase agreement, so the factor buys the invoice, advances a portion, holds a reserve and collects from the customer directly. The New York commercial-finance framework distinguishes factoring and asset-based financing as separate categories, which reflects the difference in what the funder owns and what it may do with the relationship. Terminology varies by provider, so the label on an offer is a weaker guide than the mechanics. The questions that settle it are concrete: which invoices are eligible, what percentage is advanced, how the reserve is released and when, what fees apply at each stage, who controls collection and the customer relationship, how disputes are handled, and what recourse the funder retains if the customer does not pay. Nonrecourse is not a promise that every nonpayment or dispute is covered, and a disputed or unearned invoice is not the same asset as an accepted one. Describing an invoice as undisputed when it is not is a misstatement that can void the arrangement and damage the customer relationship at the same time.',
    example:
      'Fictional Tide Catering has an acknowledged invoice for a completed event from an established customer. A factor may advance 80 percent of the face value, hold the remainder as a reserve, notify the customer that payment goes to the factor, and release the reserve less a fee when the invoice is paid in full. A different invoice covers an event that has not yet happened and has not been accepted, and a third is disputed over a delivery issue. The three invoices look similar on a spreadsheet and are not equivalent as collateral or as a purchased asset. The useful conversation states which invoice is being submitted, how the customer will be notified, who answers the questions of the customer about payment instructions, and what happens if the event date slips or the dispute escalates. If the owner says the customer is disputing delivery, that fact belongs in the process before submission rather than after.',
    depth: {
      definitions:
        'Invoice financing is borrowing supported by receivables, with the business typically still responsible for collection. Factoring is the sale of receivables to a funder. A reserve is the portion of the invoice withheld until collection. Recourse is the right of the funder to recover from the business if the customer does not pay. Eligibility describes which invoices the arrangement will accept, and dilution describes reductions between the invoice amount and the cash collected, such as credits or disputes.',
      mechanism:
        'The structure decides who carries credit risk on the customer. In a borrowing arrangement the receivable remains an asset of the business and the loan must be repaid, so customer nonpayment is a problem for the borrower first. In a purchase arrangement the funder owns the receivable and its recovery depends on the purchase terms, which is where recourse terms do their work. Either way, a dispute changes the asset: an invoice the customer disputes may not be collectible in full, so the funder either excludes it, prices it as recourse exposure, or bears a loss it did not intend. That is why disclosure of disputes is not a courtesy but a condition of accurate pricing.',
      secondExample:
        'A fictional printer has one large invoice from a municipal customer and several small invoices from local businesses. The municipal invoice is slow but reliable, and a factor may be willing to advance against it with a reserve, while the small invoices are numerous and expensive to verify. A line secured by receivables might be cheaper for the slow but reliable customer, but its availability would fall if aging rules excluded the municipal invoice before it paid. The same receivable base supports two different structures with different costs and different control over the customer relationship, and which is better depends on concentration, customer volume and how much the owner wants to keep collection in house.',
      mistake:
        'The common error is to accept nonrecourse as a promise that no liability survives, when the agreement may still allocate disputes, dilution and fraud exposure to the business. A second is to present a disputed or unearned invoice as clean collateral. A third is to overlook who controls the customer relationship after notification, which can affect repeat business and how disputes are resolved.',
      application:
        'Take a practice invoice list and mark each invoice as accepted, unearned or disputed, with the evidence for the label. Then answer five questions about any offer in writing: eligible invoices, advance rate, reserve release conditions, fees at each stage, and recourse terms. Add who notifies the customer and who answers their questions. If any answer is missing from the agreement, mark it unresolved rather than assuming the most favorable version.',
      summary:
        'Decide whether the funder is lending against receivables or buying them, then test eligibility, reserve release, fees and recourse. The label is weaker than the mechanics.',
    },
    readings: [
      {
        title: 'OpenStax, Principles of Finance: 19.1 What Is Working Capital?',
        url: 'https://openstax.org/books/principles-finance/pages/19-1-what-is-working-capital',
        note: 'Read 19.1 for how receivables sit in the operating cycle and why their collection timing drives the need for short-term funding. The lesson builds on that to separate borrowing against receivables from selling them, and to show why a disputed invoice behaves differently from an accepted one.',
      },
      {
        title: 'OpenStax, Entrepreneurship: 9.2 Special Funding Strategies',
        url: 'https://openstax.org/books/entrepreneurship/pages/9-2-special-funding-strategies',
        note: 'Read 9.2 for how short-term funding routes differ in what the provider receives and what the business gives up. The lesson applies that to factoring and invoice financing, where the decisive differences are advance rate, reserve, collection control and recourse rather than the product name.',
      },
    ],
    visual: {
      title: 'Trace one invoice through an advance and a reserve release',
      description:
        'A sequence that follows a single receivable through either structure, read in order.',
      steps: [
        'Confirm the invoice is accepted, earned and undisputed, and record the evidence',
        'Identify whether the arrangement lends against receivables or purchases them',
        'Record the advance percentage and the amount of the reserve',
        'State who notifies the customer and who collects the payment',
        'List every fee and the condition for releasing the reserve',
        'Read the recourse terms for what happens if the customer does not pay in full',
      ],
    },
  },
  '17': {
    explanation:
      'A home equity line of credit is an open-end line secured by equity in a home, and it is not a business line of credit with a different name. The CFPB explains that failure to repay can result in the loss of the home, that rates are usually variable, and that repayment after the draw period may rise substantially because the principal must then be repaid rather than serviced at interest only. Those three facts change the nature of the decision rather than its price. Business failure and personal housing risk are being combined, so a bad quarter in the business can become a housing problem, and that transfer of risk is the thing an owner most needs to see clearly. This course discusses the consumer product as an educational comparison and not as a recommendation to pledge a home to fund business distress. A lower rate is a feature of the secured structure, not a discount granted to the business, and describing it as a business advantage omits the collateral. Actual purpose and legal coverage require specialist review, including whether the lender permits business use of the funds and what the tax treatment is.',
    example:
      'The owner of fictional Harbor Bakery asks whether a home equity line could cover payroll during a slow quarter. The cash would reach the business, and the rate would likely be lower than an unsecured commercial option. The risk is different in kind. The line is secured by the home, the rate can rise because it is variable, and when the draw period ends the balance must be repaid over a schedule that may be much shorter than the period over which the money was spent. Two fictional outcomes illustrate the asymmetry. If the bakery recovers, the owner has moved a business cost onto a household balance sheet and paid it back with interest. If the bakery does not recover, the owner has a business problem and a housing exposure, and the housing exposure is the one that is hardest to solve. This course discusses that comparison as education; it does not recommend pledging a home for business distress, and it does not pretend the lower rate is free.',
    depth: {
      definitions:
        'A home equity line of credit is an open-end credit line secured by a lien on a home, drawn as needed up to a limit. Equity is the difference between the value of the property and the debts secured by it. A draw period is the initial period during which the borrower may draw, often with interest-only payments. A repayment period follows, during which principal must be repaid. A variable rate changes with an index, so the payment can change.',
      mechanism:
        'Secured consumer credit is cheaper than unsecured credit because the lender has collateral it can take if the borrower does not pay. That is the whole explanation for the lower rate, and it is also the whole explanation for the risk: the collateral is the home. The draw period structure adds a timing problem, because a small interest payment during the draw period can become a much larger principal-and-interest payment later, at a rate that may have risen. A business plan that only tests the draw-period payment has tested the easiest phase of the obligation and will be surprised by the harder one.',
      secondExample:
        'Contrast two fictional uses. In the first, an owner uses part of an existing home equity line for a one-week bridge while a customer payment clears, and repays it within the month. The exposure exists but is brief and small relative to the balance. In the second, an owner draws the full available amount to cover six months of operating losses with no change in pricing or costs, and the balance remains outstanding as the draw period ends. The second use converts a temporary business shortfall into a long-term household debt at a variable rate, and the household cannot service it from the business if the business has not recovered. Same product, different exposure, and the difference is duration and whether the underlying problem is temporary.',
      mistake:
        'The common error is to describe a home equity line as just another business line, which hides the collateral and the household risk behind a familiar product category. A second is to quote the current rate as though a variable rate were fixed. A third is to treat the draw-period payment as the real payment, which understates the obligation after the draw period ends.',
      application:
        'Write the comparison honestly for a practice case: cash received, rate type, collateral, draw-period payment, repayment-period payment and what happens to the household if the business fails to recover. Present it as education, not advice, and note that whether business use is permitted and how the interest is treated are questions for the lender and a tax adviser. If the owner says the home cannot be at risk, record that boundary and stop proposing the product rather than returning to it later.',
      summary:
        'A home equity line puts the home behind the borrowing, with a variable rate and a repayment shock after the draw period. That is a different risk, not a cheaper business line.',
    },
    readings: [
      {
        title: 'CFPB, What is a home equity line of credit (HELOC)?',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/',
        note: 'Read the CFPB answer for how a HELOC works, including the draw period, the repayment period and the warning that the lender can take the home if the loan is not repaid. The lesson adds the business comparison and the conduct rule that this is education rather than a recommendation to pledge a home.',
      },
      {
        title: 'CFPB, What is a home equity loan?',
        url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-loan-en-104/',
        note: 'Read the CFPB answer for how a closed-end home equity loan differs from a line, including the fixed amount and the scheduled repayment. The lesson uses the contrast to show why an open-end line with a draw period has a payment that can change for reasons unrelated to the rate.',
      },
    ],
    visual: {
      title: 'Set a home-secured line beside a business obligation',
      description:
        'A comparison sequence that makes the collateral and the repayment change visible, read in order.',
      steps: [
        'Write the cash the business would receive and the rate type: fixed or variable',
        'Name the collateral explicitly, including the home',
        'Record the draw-period payment and the repayment-period payment separately',
        'State what happens to the household if business cash does not recover',
        'Confirm with the lender whether business use of the funds is permitted',
        'Leave the tax treatment question with a qualified adviser, not the salesperson',
      ],
    },
  },
};

