export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "971504821930";

export const OFFICIAL_EMAIL = "hello@debzero.com";
export const UAE_DESK_HOURS = "Sunday – Friday, 9:00 AM – 6:00 PM GST";

export interface CoreService {
  slug: string;
  title: string;
  audience: "Individual" | "SME Business" | "Individual & SME";
  badge: string;
  tagline: string;
  summary: string;
  idealFor: string[];
  whatsIncluded: string[];
  deliverables: string[];
  turnaround: string;
  disclaimer: string;
}

export type PricedService = CoreService;

export const SERVICE_PROCESS_STEPS = [
  {
    number: "01",
    title: "Intake",
    subtitle: "Confidential snapshot without sign-in",
    description:
      "Share your current challenges and basic financial snapshot confidentially—no account login required to start.",
    whatHappens: [
      "Select the challenges you are facing and share your preferred contact channel.",
      "Our UAE advisory desk reviews your initial submission discreetly.",
      "Receive a clear confirmation reference before any next step.",
    ],
    whatToPrepare: "A rough list of active cards, loans, or recent notices.",
  },
  {
    number: "02",
    title: "Assess",
    subtitle: "Complete financial & priority review",
    description:
      "Our UAE specialists review your active obligations, cash flow, and immediate priorities to map realistic pathways.",
    whatHappens: [
      "Every active bank liability and monthly commitment is organised into one clear overview.",
      "We assess affordability and identify which advisory track fits your stage.",
      "All applicable service charges are communicated clearly in writing during consultation before you proceed.",
    ],
    whatToPrepare: "Recent monthly statements and approximate income/expense outline.",
  },
  {
    number: "03",
    title: "Validate",
    subtitle: "Documentation & explicit authorisation",
    description:
      "We verify statements, lender requirements, and written consent before initiating any structured coordination.",
    whatHappens: [
      "We obtain your authorisation before communicating with any creditor on your behalf.",
      "Supporting hardship, restructuring, or settlement files are organised cleanly.",
      "Every milestone and expectation is explained clearly with no false promises.",
    ],
    whatToPrepare: "Supporting income records, bank correspondence, or formal notices if applicable.",
  },
  {
    number: "04",
    title: "Settle",
    subtitle: "Structured coordination & direct payment",
    description:
      "Execute structured deferment, restructuring, or settlement coordination with clarity at every step.",
    whatHappens: [
      "Proposals and bank correspondence are tracked stage by stage.",
      "Settlement payments are made directly to your bank or creditor—DebZero never collects settlement funds.",
      "You stay informed with timely updates throughout the advisory process.",
    ],
    whatToPrepare: "Written lender confirmations and formal clearance letters.",
  },
  {
    number: "05",
    title: "Rebuild",
    subtitle: "Credit health & long-term clarity",
    description:
      "Protect your progress with disciplined repayment tracking, clearance verification, and sustainable financial habits.",
    whatHappens: [
      "Confirm closure letters and formal liability release records.",
      "Establish a practical monthly budget and credit health routine.",
      "Optionally continue staying on top of monthly commitments with DebZero 360°.",
    ],
    whatToPrepare: "Your ongoing monthly commitment calendar and savings goals.",
  },
];

export const CORE_SERVICES: CoreService[] = [
  {
    slug: "early-deferment",
    title: "Early Deferment",
    audience: "Individual",
    badge: "Proactive Relief",
    tagline:
      "Request structured short-term payment relief before accounts fall overdue.",
    summary:
      "Designed for UAE residents facing temporary cash-flow pressure who want to proactively organize bank deferment requests before late fees, missed-payment marks, or collection calls begin.",
    idealFor: [
      "Salaried professionals experiencing a temporary income delay or unexpected expense",
      "Borrowers still current on payments who want breathing room for 1–3 cycles",
      "Individuals wanting properly documented deferment requests submitted cleanly",
    ],
    whatsIncluded: [
      "Rapid review of active UAE credit cards and loan due dates",
      "Affordability and hardship justification framing aligned with lender standards",
      "Structured written deferment request preparation and checklist",
      "Guidance on protecting your AECB credit standing during temporary relief",
    ],
    deliverables: [
      "Prioritized Deferment Action Sheet",
      "Lender-Ready Request Templates & Supporting Checklist",
      "Post-Deferment Cash-Flow Re-Entry Plan",
    ],
    turnaround: "2–4 working days after intake validation.",
    disclaimer:
      "All applicable service charges are communicated clearly during your consultation before you proceed. Deferment approval and grace periods are determined solely by each respective UAE financial institution.",
  },
  {
    slug: "settlement-and-restructuring",
    title: "Settlement & Restructuring",
    audience: "Individual",
    badge: "Core Advisory",
    tagline:
      "Comprehensive individual debt restructuring and settlement advisory across UAE banks.",
    summary:
      "End-to-end advisory for individuals managing multiple credit cards, personal loans, or overdue facilities—mapping sustainable repayment restructuring or structured settlement options.",
    idealFor: [
      "Individuals carrying multiple high-interest UAE credit cards and personal loans",
      "Residents with high monthly debt-to-burden ratios seeking realistic restructuring",
      "Borrowers navigating overdue balances who need structured settlement preparation",
    ],
    whatsIncluded: [
      "Full mapping of every active UAE banking commitment, rate, and arrears status",
      "Sustainable household cash-flow modeling and affordability blueprint",
      "Structured restructuring and settlement proposal dossier preparation",
      "Step-by-step lender communication guidance and clearance verification checklist",
    ],
    deliverables: [
      "Complete Financial Position & Priority Dossier",
      "Tailored Restructuring / Settlement Strategy",
      "Lender Coordination & Clearance Letter Checklist",
      "Dedicated 5-Stage Case Tracking (Intake → Rebuild)",
    ],
    turnaround: "5–10 working days for complete assessment and strategy dossier.",
    disclaimer:
      "All applicable service charges are communicated clearly during your consultation before you proceed. Restructuring terms, tenure extensions, and settlement waivers are decided strictly by individual lenders; DebZero does not guarantee discounts or approvals.",
  },
  {
    slug: "sme-settlement-and-restructuring",
    title: "SME Settlement & Restructuring",
    audience: "SME Business",
    badge: "Business Advisory",
    tagline:
      "Structured multi-facility debt restructuring and settlement guidance for UAE SMEs.",
    summary:
      "Specialized commercial advisory for UAE business owners and SMEs managing business loans, working capital facilities, trade credit, and personal guarantee exposure.",
    idealFor: [
      "UAE SME founders managing multiple commercial banking facilities and credit lines",
      "Growing businesses experiencing temporary working-capital or receivables pressure",
      "Directors seeking structured restructuring proposals that preserve business continuity",
    ],
    whatsIncluded: [
      "Comprehensive liability mapping across business loans, overdrafts, and trade lines",
      "Operating cash-flow and debt-service capacity review",
      "Commercial restructuring or phased settlement proposal preparation",
      "Stakeholder documentation readiness and formal release verification checklist",
    ],
    deliverables: [
      "SME Debt Position & Cash-Flow Viability Summary",
      "Commercial Restructuring / Settlement Proposal Pack",
      "Creditor Priority & Communication Roadmap",
      "Dedicated Senior Advisory Support",
    ],
    turnaround: "7–12 working days following receipt of business financials.",
    disclaimer:
      "All applicable service charges are communicated clearly during your consultation before you proceed. Commercial facility modifications remain subject to individual bank credit committee approvals.",
  },
  {
    slug: "credit-health-guidance",
    title: "Credit Health Guidance",
    audience: "Individual",
    badge: "Credit Clarity",
    tagline:
      "Understand your AECB profile, optimize utilization, and rebuild credit confidence.",
    summary:
      "Focused advisory session and action roadmap helping UAE residents interpret credit health factors, reduce revolving utilization drag, and build a clean trajectory after financial stress.",
    idealFor: [
      "Residents preparing to rebuild credit health after settling or closing facilities",
      "Cardholders unsure how credit limits, utilization, and DBR impact their profile",
      "Individuals who want a clear 90-day personal credit hygiene plan",
    ],
    whatsIncluded: [
      "Detailed walkthrough of UAE credit health & DBR fundamentals",
      "Revolving utilization and payoff-order optimization review",
      "Verification checklist for closed accounts and bank clearance letters",
      "Personalized 90-day credit stability & budgeting roadmap",
    ],
    deliverables: [
      "Personal Credit Health Review Summary",
      "Payoff & Utilization Optimization Plan",
      "90-Day Credit Rebuild Checklist",
    ],
    turnaround: "3–5 working days.",
    disclaimer:
      "All applicable service charges are communicated clearly during your consultation before you proceed. DebZero provides independent financial education and guidance; credit bureau scores are calculated solely by Al Etihad Credit Bureau (AECB).",
  },
  {
    slug: "legal-assisted-support",
    title: "Legal-Assisted Support",
    audience: "Individual & SME",
    badge: "Escalated Cases",
    tagline:
      "Structured case preparation and coordination alongside licensed UAE legal partners.",
    summary:
      "High-care advisory for complex or escalated debt situations involving formal legal notices, bounced cheque concerns, or civil case coordination—ensuring your financial documentation is organized for licensed UAE legal counsel.",
    idealFor: [
      "Individuals or business owners who have received formal legal demand notices",
      "Cases involving escalated collection proceedings or travel-restriction concerns",
      "Clients needing coordinated financial settlement dossiers alongside licensed legal guidance",
    ],
    whatsIncluded: [
      "Urgent intake triage and chronological case documentation assembly",
      "Financial affordability and settlement-readiness dossier preparation",
      "Structured coordination pathway with licensed UAE legal professionals",
      "Clear milestone tracking through resolution and formal closure verification",
    ],
    deliverables: [
      "Escalated Case Documentation Dossier",
      "Financial Resolution & Settlement Readiness Pack",
      "Coordinated Legal-Advisory Action Roadmap",
      "Priority Case Support Across All 5 Stages",
    ],
    turnaround: "Priority triage within 24–48 working hours.",
    disclaimer:
      "All applicable service charges are communicated clearly during your consultation before you proceed. DebZero is a debt advisory platform and not a law firm; formal legal representation and court filings are conducted exclusively by licensed UAE legal counsel.",
  },
];

export const PRICED_SERVICES = CORE_SERVICES;

export interface SituationChoice {
  id: string;
  label: string;
  pathway: string;
  mappedServiceSlug: string | null;
  iconKey:
    | "credit-card"
    | "calendar-clock"
    | "briefcase-off"
    | "alert-circle"
    | "phone-incoming"
    | "scale"
    | "building"
    | "activity"
    | "compass";
}

export const SITUATION_CHOICES: SituationChoice[] = [
  {
    id: "credit-cards",
    label: "I am struggling with credit card payments.",
    pathway: "Settlement & Restructuring",
    mappedServiceSlug: "settlement-and-restructuring",
    iconKey: "credit-card",
  },
  {
    id: "monthly-emis",
    label: "My monthly EMIs are becoming difficult.",
    pathway: "Restructuring assessment",
    mappedServiceSlug: "settlement-and-restructuring",
    iconKey: "calendar-clock",
  },
  {
    id: "job-loss",
    label: "I recently lost my job.",
    pathway: "Financial hardship assessment",
    mappedServiceSlug: "settlement-and-restructuring",
    iconKey: "briefcase-off",
  },
  {
    id: "miss-next-payment",
    label: "I may miss my next payment.",
    pathway: "Early Deferment",
    mappedServiceSlug: "early-deferment",
    iconKey: "alert-circle",
  },
  {
    id: "collection-calls",
    label: "I am receiving collection calls.",
    pathway: "Debt advisory assessment",
    mappedServiceSlug: "settlement-and-restructuring",
    iconKey: "phone-incoming",
  },
  {
    id: "legal-notice",
    label: "I have received a legal notice.",
    pathway: "Legal-Assisted Support",
    mappedServiceSlug: "legal-assisted-support",
    iconKey: "scale",
  },
  {
    id: "business-struggling",
    label: "My business is struggling financially.",
    pathway: "SME Advisory",
    mappedServiceSlug: "sme-settlement-and-restructuring",
    iconKey: "building",
  },
  {
    id: "improve-credit",
    label: "I want to improve my credit health.",
    pathway: "Credit Health Guidance",
    mappedServiceSlug: "credit-health-guidance",
    iconKey: "activity",
  },
  {
    id: "unsure-start",
    label: "I am unsure where to start.",
    pathway: "Free Assessment",
    mappedServiceSlug: null,
    iconKey: "compass",
  },
];

export const CUSTOMER_PROTECTION_COMMITMENTS = [
  {
    id: "money-stays-with-you",
    title: "Your Money Stays With You",
    answer:
      "Settlement payments are made directly to your bank or creditor. DebZero does not collect settlement funds.",
  },
  {
    id: "privacy-matters",
    title: "Your Privacy Matters",
    answer:
      "Your personal and financial information is handled confidentially and responsibly.",
  },
  {
    id: "consent-comes-first",
    title: "Your Consent Comes First",
    answer:
      "We obtain your authorisation before communicating with creditors on your behalf.",
  },
  {
    id: "no-false-promises",
    title: "No False Promises",
    answer:
      "We do not guarantee discounts, settlement approvals or debt reductions.",
  },
  {
    id: "transparent-service-fees",
    title: "Transparent Service Fees",
    answer:
      "All applicable service charges are communicated before you proceed.",
  },
  {
    id: "security-matters",
    title: "Your Security Matters",
    answer:
      "We will never ask for your banking passwords, PINs, CVVs or OTPs.",
  },
  {
    id: "no-pressure",
    title: "No Pressure, No Judgment",
    answer:
      "We respect your circumstances and your right to make informed decisions.",
  },
  {
    id: "stay-informed",
    title: "You Stay Informed",
    answer:
      "Track your case progress and receive updates throughout the advisory process.",
  },
];

export interface ServiceDefinition {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Advisory" | "Restructuring" | "Settlement" | "Wellness";
  tagline: string;
  summary: string;
  idealFor: string[];
  whatWeCover: string[];
  deliverables: string[];
  expectedTimeline: string;
  importantNote: string;
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "debt-restructuring",
    title: "Debt Restructuring Advisory",
    shortTitle: "Debt Restructuring",
    category: "Restructuring",
    tagline: "Realign monthly obligations with sustainable cash flow.",
    summary:
      "Structured assessment of multiple UAE banking facilities—credit cards, personal loans, and auto finance—to evaluate practical repayment restructuring approaches aligned with your current income.",
    idealFor: [
      "Salaried professionals experiencing high monthly debt-to-burden ratios",
      "Individuals managing multiple UAE bank cards and personal loans simultaneously",
      "Residents navigating a temporary income change who want a proactive plan",
    ],
    whatWeCover: [
      "Complete mapping of active facilities, profit/interest rates, and payment dates",
      "Cash-flow sustainability review against UAE living expenses",
      "Preparation of structured restructuring proposals and supporting case notes",
      "Guidance on communicating constructively with financial institutions",
    ],
    deliverables: [
      "Personal Financial Position Summary",
      "Prioritized Commitment Map",
      "Restructuring Readiness Checklist",
      "Dedicated Portal Case Tracking",
    ],
    expectedTimeline:
      "Initial strategy review typically within 5–10 working days after complete intake.",
    importantNote:
      "Restructuring terms are always subject to individual lender policies and eligibility criteria. DebZero provides independent advisory and preparation support and does not guarantee lender approval.",
  },
  {
    slug: "debt-settlement-advisory",
    title: "Debt Settlement Guidance",
    shortTitle: "Settlement Guidance",
    category: "Settlement",
    tagline: "Navigate overdue commitments with clarity and discipline.",
    summary:
      "Calm, confidential guidance for individuals facing overdue accounts or collection escalations who want to evaluate realistic lump-sum or phased settlement options.",
    idealFor: [
      "Individuals with overdue balances seeking a structured resolution path",
      "Former or current UAE residents clarifying legacy banking obligations",
      "Customers preparing to evaluate lump-sum or staged closure discussions",
    ],
    whatWeCover: [
      "Review of account standing, statements, and correspondence history",
      "Assessment of realistic settlement capacity without compromising essentials",
      "Documentation checklist for formal clearance and closure letters",
      "Ongoing guidance on maintaining verifiable written records",
    ],
    deliverables: [
      "Case Risk & Priority Assessment",
      "Settlement Preparation Dossier",
      "Communication & Clearance Checklist",
      "Milestone Tracking via Customer Portal",
    ],
    expectedTimeline:
      "Assessment completed following document readiness; external timelines depend on lender review cycles.",
    importantNote:
      "Settlement outcomes and any waiver or discount terms are determined solely by the respective creditor. DebZero never promises guaranteed reductions or specific settlement percentages.",
  },
  {
    slug: "credit-consolidation-planning",
    title: "Credit Consolidation Planning",
    shortTitle: "Consolidation Planning",
    category: "Advisory",
    tagline: "Simplify fragmented balances into a clear, trackable plan.",
    summary:
      "Objective evaluation of whether consolidating high-cost revolving credit into a single structured repayment pathway fits your financial profile in the UAE.",
    idealFor: [
      "Cardholders paying recurring minimum payments across several cards",
      "Borrowers wanting clearer visibility over total monthly outflows",
      "Residents preparing their credit profile before approaching a lender",
    ],
    whatWeCover: [
      "Comparison of revolving cost vs. structured fixed-tenure alternatives",
      "AECB credit health hygiene and utilization awareness",
      "Evaluation of total cost of borrowing before making facility changes",
      "Step-by-step payoff sequencing when consolidation is not appropriate",
    ],
    deliverables: [
      "Commitment Consolidation Comparison Matrix",
      "Payoff Sequencing Roadmap",
      "Credit Health Hygiene Guide",
    ],
    expectedTimeline: "Structured plan delivered within 5–7 working days of full intake.",
    importantNote:
      "DebZero is a financial advisory and wellness platform, not a bank or direct lender. Any credit facility decision rests with licensed UAE financial institutions.",
  },
  {
    slug: "financial-wellness-coaching",
    title: "Financial Wellness & Recovery Planning",
    shortTitle: "Financial Wellness",
    category: "Wellness",
    tagline: "Build durable habits that protect your fresh financial start.",
    summary:
      "Personalized budgeting architecture, emergency reserve planning, and forward-looking financial check-ins designed to keep you resilient well beyond debt resolution.",
    idealFor: [
      "Individuals completing a restructuring or payoff milestone",
      "Households looking for structured UAE monthly cash-flow discipline",
      "Professionals seeking clear goals for savings and credit resilience",
    ],
    whatWeCover: [
      "Zero-shame monthly cash-flow architecture",
      "Emergency buffer targets tailored to UAE living costs",
      "Card utilization boundaries and renewal calendar tracking",
      "Quarterly wellness reviews inside your customer portal",
    ],
    deliverables: [
      "Personal Cash-Flow Blueprint",
      "90-Day Stability Milestones",
      "Ongoing Wellness Check-in Schedule",
    ],
    expectedTimeline:
      "Onboarding session within 5 working days, followed by structured monthly checkpoints.",
    importantNote:
      "Financial wellness coaching focuses on personal budgeting and debt management education rather than investment or securities advice.",
  },
];

export const ADVISORY_STAGES = [
  {
    number: "01",
    key: "assess",
    title: "Assess Your Case",
    description:
      "Share your commitments confidentially. We map your complete obligations, income stability, and immediate priorities without judgment.",
  },
  {
    number: "02",
    key: "strategy",
    title: "Plan Your Strategy",
    description:
      "We organize realistic pathways—whether restructuring, payoff sequencing, or settlement preparation—grounded in transparent math.",
  },
  {
    number: "03",
    key: "advisory",
    title: "Professional Advisory",
    description:
      "Walk through every option with an advisor so you understand trade-offs, documentation needs, and lender expectations clearly.",
  },
  {
    number: "04",
    key: "coordination",
    title: "External Coordination",
    description:
      "Move forward with organized documentation, structured communication guidance, and clear milestones tracked inside your portal.",
  },
  {
    number: "05",
    key: "resolution",
    title: "Resolution and Next Steps",
    description:
      "Confirm formal closure records where applicable and transition into long-term financial wellness habits built to last.",
  },
];

export const UAE_EMIRATES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
];

export const COMMITMENT_BANDS = [
  "Under AED 50,000",
  "AED 50,000 – AED 150,000",
  "AED 150,000 – AED 350,000",
  "AED 350,000 – AED 750,000",
  "Above AED 750,000",
  "Prefer to discuss with advisor",
];

export interface EducationArticle {
  slug: string;
  category: "UAE Credit" | "Debt Strategy" | "Cash Flow" | "Mindset";
  readTime: string;
  title: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
}

export const EDUCATION_ARTICLES: EducationArticle[] = [
  {
    slug: "understanding-dbr-in-the-uae",
    category: "UAE Credit",
    readTime: "5 min read",
    title: "Understanding Debt-to-Burden Ratio (DBR) in the UAE",
    excerpt:
      "How UAE lenders evaluate monthly obligations relative to income, why high utilization creates pressure, and how to map your baseline accurately.",
    keyTakeaways: [
      "DBR measures total monthly credit commitments as a share of verified monthly income.",
      "Credit card limits—not only balances—can influence how institutions evaluate borrowing capacity.",
      "Mapping every facility in one view is the essential first step before requesting adjustments.",
    ],
    sections: [
      {
        heading: "Why visibility comes before negotiation",
        body: "When obligations are spread across multiple credit cards, personal finance agreements, and installment plans, it is easy to underestimate the combined monthly outflow. Listing every balance, profit or interest rate, minimum due, and due date transforms diffuse stress into concrete numbers.",
      },
      {
        heading: "How DBR shapes your available options",
        body: "Under UAE Central Bank retail lending frameworks, standard DBR limits generally cap monthly obligations at 50% of monthly income for employed individuals. When existing commitments exceed comfortable cash-flow thresholds, early structured planning helps you prioritize essentials and approach institutions proactively.",
      },
    ],
  },
  {
    slug: "minimum-payments-and-revolving-cost",
    category: "Debt Strategy",
    readTime: "6 min read",
    title: "Why Minimum Credit Card Payments Keep Balances Stagnant",
    excerpt:
      "A clear breakdown of how revolving monthly profit and interest charges compound, and practical methods to break the cycle.",
    keyTakeaways: [
      "Minimum due payments primarily cover monthly finance charges rather than reducing principal.",
      "Separating fixed-tenure loans from revolving credit clarifies which balances cost the most each month.",
      "Structured payoff ordering can significantly improve clarity and momentum.",
    ],
    sections: [
      {
        heading: "The hidden drag of revolving balances",
        body: "Paying only the minimum amount due keeps an account active, yet monthly finance charges on high-rate revolving cards can absorb the majority of that payment. Understanding how each dirham splits between charges and principal reveals why progress feels slow.",
      },
      {
        heading: "Choosing a disciplined payoff approach",
        body: "Whether prioritizing the highest-cost facility first or clearing smaller fragmented balances to free monthly cash flow, the strongest strategy is one your real monthly budget can sustain without relying on new credit.",
      },
    ],
  },
  {
    slug: "preparing-for-a-restructuring-review",
    category: "UAE Credit",
    readTime: "4 min read",
    title: "Preparing Documentation for a Constructive Lender Conversation",
    excerpt:
      "What records help demonstrate transparency and commitment when reviewing financial hardship or restructuring options.",
    keyTakeaways: [
      "Organized income, expense, and obligation summaries speed up advisory assessments.",
      "Always keep written copies of statements, reference numbers, and formal clearance documents.",
      "Proactive communication before prolonged arrears generally preserves more options.",
    ],
    sections: [
      {
        heading: "Build a clear, factual financial snapshot",
        body: "Financial institutions evaluate structured proposals based on verifiable affordability. Preparing recent salary or income documentation, a realistic household budget, and a list of all active commitments shows readiness and clarity.",
      },
      {
        heading: "Maintain clean written records",
        body: "Every agreement, revised schedule, or final liability clearance should be retained in writing. Clear documentation protects your peace of mind and supports accurate credit bureau updates.",
      },
    ],
  },
  {
    slug: "managing-financial-stress-with-structure",
    category: "Mindset",
    readTime: "4 min read",
    title: "Replacing Financial Overwhelm with a Calm Action Plan",
    excerpt:
      "Why avoidance amplifies debt anxiety and how structured, stage-by-stage progress restores confidence.",
    keyTakeaways: [
      "Uncertainty is often heavier than the numbers themselves.",
      "Breaking resolution into five manageable stages turns overwhelm into measurable milestones.",
      "Confidential professional support provides objective perspective when emotions run high.",
    ],
    sections: [
      {
        heading: "From avoidance to clarity",
        body: "Unopened statements and repeated reminder calls can make financial challenges feel permanent. Bringing everything into one confidential advisory space removes isolation and gives you a grounded starting point.",
      },
      {
        heading: "Focusing on controllable next steps",
        body: "You do not need to solve every obligation in a single day. Focusing on the immediate stage in front of you—assessment, strategy, preparation, coordination, and long-term habits—builds steady momentum.",
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    category: "Getting Started",
    question: "Who is DebZero designed to help?",
    answer:
      "DebZero supports individuals and SMEs in the UAE who are managing multiple credit cards, personal loans, overdue commitments, or high monthly repayment pressure and want confidential, professional advisory to map out a structured path forward.",
  },
  {
    category: "Getting Started",
    question: "Is DebZero a bank or a direct lender?",
    answer:
      "No. DebZero is an independent debt advisory and financial wellness platform. We do not issue loans or credit cards, and settlement payments are always made directly to your bank or creditor—DebZero does not collect settlement funds.",
  },
  {
    category: "Consultation & Fees",
    question: "How are advisory service fees communicated?",
    answer:
      "Your initial assessment is free and requires no sign-in. Because each case varies, all applicable advisory service charges are communicated clearly in writing during your consultation before you decide to proceed.",
  },
  {
    category: "Process & Outcomes",
    question: "Does DebZero guarantee a specific debt reduction or bank approval?",
    answer:
      "No. Every restructuring, repayment modification, or settlement decision is made solely by the relevant financial institution based on its policies and your verified circumstances. We never promise guaranteed savings, discounts, or approvals.",
  },
  {
    category: "DebZero 360°",
    question: "How does the DebZero 360° trial and subscription work?",
    answer:
      "DebZero 360° Personal Plan is AED 19.99/month after a 30-day free trial for new customers (or 3 months complimentary for existing DebZero advisory customers). You can start without a card; saving a payment method alone never authorises a charge, explicit opt-in is required for automatic renewal, and you can cancel anytime inside your customer dashboard.",
  },
  {
    category: "Privacy & Security",
    question: "How is my personal and financial information protected?",
    answer:
      "Confidentiality is foundational to DebZero. We will never ask for your banking passwords, PINs, CVVs, or OTPs. Customer sessions use secure HTTP-only cookies, passwords are encrypted with bcrypt, and we never share your details with third parties without your authorisation. Contact us anytime at hello@debzero.com.",
  },
  {
    category: "Customer Portal & App",
    question: "Can I install DebZero on my phone like an app?",
    answer:
      "Yes. DebZero is built as an installable Progressive Web App (PWA). On supported Android and desktop browsers, you can install it directly from your Profile settings; on iOS Safari, you can add it to your Home Screen via the Share menu for a clean, standalone app experience.",
  },
];
