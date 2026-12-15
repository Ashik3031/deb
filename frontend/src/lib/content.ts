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
    expectedTimeline: "Initial strategy review typically within 5–10 working days after complete intake.",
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
    expectedTimeline: "Assessment completed following document readiness; external timelines depend on lender review cycles.",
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
    expectedTimeline: "Onboarding session within 5 working days, followed by structured monthly checkpoints.",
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
      "DebZero supports individuals in the UAE who are managing multiple credit cards, personal loans, overdue commitments, or high monthly repayment pressure and want confidential, professional advisory to map out a structured path forward.",
  },
  {
    category: "Getting Started",
    question: "Is DebZero a bank or a direct lender?",
    answer:
      "No. DebZero is an independent debt advisory and financial wellness platform. We do not issue loans or credit cards. Our focus is helping you understand your complete position, evaluate realistic strategies, and stay organized throughout resolution.",
  },
  {
    category: "Process & Outcomes",
    question: "Does DebZero guarantee a specific debt reduction or bank approval?",
    answer:
      "No. Every restructuring, repayment modification, or settlement decision is made solely by the relevant financial institution based on its policies and your verified circumstances. We never promise guaranteed savings or guaranteed settlement outcomes—we provide transparent, disciplined advisory and preparation.",
  },
  {
    category: "Process & Outcomes",
    question: "How do I track my advisory request after registering?",
    answer:
      "Once you create your account and submit a request, you receive a unique case reference (e.g., DZ-2026-XXXXXX) inside the mobile-first DebZero Customer Portal. You can view your current stage across all 5 milestones, complete action checklists, read advisor updates, and message your advisory desk securely.",
  },
  {
    category: "Privacy & Security",
    question: "How is my personal and financial information protected?",
    answer:
      "Confidentiality is foundational to DebZero. Customer sessions use secure HTTP-only cookies, passwords are encrypted with bcrypt, and sensitive portal data is never stored in public offline caches. We do not share your enquiry details with third parties without your explicit authorization.",
  },
  {
    category: "Customer Portal & App",
    question: "Can I install DebZero on my phone like an app?",
    answer:
      "Yes. DebZero is built as an installable Progressive Web App (PWA). On supported Android and desktop browsers, you can install it directly from your Profile settings; on iOS Safari, you can add it to your Home Screen via the Share menu for a clean, standalone app experience.",
  },
];
