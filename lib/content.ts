export const rcilContent = {
  nav: {
    links: [
      { label: "What we do", href: "/#what-we-do" },
      { label: "About us", href: "/about" },
      { label: "Our Cohorts", href: "/#cohorts" },
      { label: "News", href: "/#news" },
      { label: "AI platform", href: "/#ai-platform" },
      { label: "Give feedback", href: "/#feedback" },
    ],
    donateLabel: "Donate",
    signInLabel: "Sign in",
  },

  hero: {
    eyebrow: "RESEARCH COMPANIONSHIP AND INTELLIGENCE LAB",
    h1: "Developing and enriching universities from within.",
    sub: "RCIL places trained companions beside university students through their whole research journey, backed by an AI that challenges how an argument is built without writing it for them.",
    ctas: {
      companion: "Be a companion",
      university: "Register your university",
      research: "Research with us",
    },
    demoCard: {
      uploadTitle: "Upload your paper for me to flag and challenge you",
      uploadSub: "I read it, mark where the argument is thin, and challenge you on it. You keep the writing.",
      exampleHeader: "EXAMPLE OF COMPANION AI FEEDBACK",
      studentLabel: "STUDENT PARAGRAPH, CLAIM",
      studentClaim: "Strong monitoring systems lead to project success.",
      dataLabel: "STUDENT RESEARCH DATA",
      studentData: "Survey of road projects: monitoring score set against time to completion.",
      aiLabel: "COMPANION AI",
      aiFeedback1: "This claim names a cause and an outcome. What connects them? Which part of your data supports that link?",
      aiFeedback2: "Your survey and the published project reports may define success differently. Compare both before you decide which one your claim rests on.",
      whereToCheckLabel: "Where to check:",
      whereToCheckLink: "dataset link",
      challengeLabel: "YOUR TURN, CHALLENGE IT BACK",
      challengePlaceholder: "Defend your claim with your data, or revise it. The AI answers back.",
      challengeButton: "Challenge back",
      chips: ["Show me an example", "How could this section be stronger?"],
    },
  },

  believe: {
    eyebrow: "WHAT WE BELIEVE",
    h2: "Research at universities deserves the attention it is owed.",
    p1: "The students who write theses and research papers today become the policymakers of tomorrow. Their work shapes policymakers, and in time it shapes policy itself.",
    p2: "Policies are built on an understanding of systems through data, evidence, morality, and values. At RCIL we believe we can contribute to fair and deliberate policy by shaping policymakers inside the institutions that nurture them: universities.",
  },

  whatWeDo: {
    eyebrow: "WHAT WE DO",
    h2: "We walk with students, we do not write for them.",
    cards: [
      {
        num: "01",
        title: "Trained companions",
        body: "We deploy trained companions to a university. Each one sits with students throughout their journey in research, from the first question to the final defense.",
      },
      {
        num: "02",
        title: "An AI that challenges",
        body: "Our AI flags a student's paper and questions how the argument is built. It never says what to write. A student can ask, with examples, how any section could be made better.",
      },
      {
        num: "03",
        title: "Structure around the curriculum",
        body: "Support is structured and built around the curriculum the university already teaches, so companions strengthen the institution instead of competing with it.",
      },
    ],
    threadNodes: [
      { id: "claim", title: "Claim" },
      { id: "evidence", title: "Evidence" },
      { id: "reasoning", title: "Reasoning" },
      { id: "conclusion", title: "Conclusion" },
    ],
  },

  companionDoes: {
    eyebrow: "WHAT A COMPANION DOES",
    h2: "Twice a week, at your university.",
    p1: "You meet your companion twice a week at your own university. Each session is structured, with support and learning built around the university's curriculum.",
    p2: "A companion is a trained fellow and may bring new and greater ideas. Their role is to support around a curriculum that is already made, and to help students think, argue, and write with it.",
  },

  aiPlatform: {
    eyebrow: "THE AI PLATFORM",
    h2: "A second reader that asks better questions.",
    p: "Upload a section and the platform marks where the argument is thin, where a claim lacks evidence, and where the reasoning skips a step. Then ask it how that section could improve and it answers with examples, never with your sentences written for you.",
    cta: "Use our AI platform",
    cards: [
      {
        tone: "amber" as const,
        label: "FLAGS",
        body: "Claims without evidence, weak links between claim and data, and sections where the thread breaks.",
      },
      {
        tone: "blue" as const,
        label: "CHALLENGES",
        body: "Questions that make the student defend each step of the argument.",
      },
      {
        tone: "teal" as const,
        label: "GROUNDS IT IN DATA",
        body: "Uses statistical facts and links you to where the data lives. It compares data across sources to challenge you with the strongest evidence available, and flags possible mistakes in your argument.",
      },
      {
        tone: "rose" as const,
        label: "NEVER",
        body: "Writes the paper. The words and the thinking stay with the student.",
      },
    ],
  },

  travelToTransform: {
    eyebrow: "TRAVEL TO TRANSFORM",
    h2: "Data gathered where the challenges are.",
    p1: "We also run a period of travel in which our cohort goes to places where challenges are most prevalent and gathers data first hand.",
    p2: "We check that the data is correct before it leaves the field. It is then sold to people who want to understand the issues facing Rwanda, which gives students real fieldwork experience and gives decision makers evidence they can trust.",
    dataEyebrow: "TRAVEL TO TRANSFORM DATA",
    dataH2: "Buy data from Travel to Transform.",
    dataP: "Researchers, planners, and organisations can buy the data our cohort gathers and verifies in the field, to understand the issues facing Rwanda with evidence they can trust.",
    cta: "Buy data",
  },

  getInvolved: {
    eyebrow: "GET INVOLVED",
    h2: "Three ways to join the work.",
    cards: [
      {
        type: "companion" as const,
        title: "Be a companion",
        body: "Apply to be trained as a fellow and sit with students through their research.",
        cta: "Apply as a companion",
      },
      {
        type: "university" as const,
        title: "Register your university",
        body: "Bring a team of companions, train your own university scholars to be companions, and deploy our AI to your institutions.",
        cta: "Register your university",
      },
      {
        type: "research" as const,
        title: "Research with us",
        body: "Work alongside us on research and on the field data we gather through Travel to Transform.",
        cta: "Research with us",
      },
    ],
  },

  supportWork: {
    eyebrow: "SUPPORT THE WORK",
    h2: "Fund the people and the tools that do the work.",
    cards: [
      {
        target: "cohort" as const,
        title: "Fund our cohort",
        body: "Give directly to the students in our first cohort.",
        cta: "Donate",
      },
      {
        target: "companion" as const,
        title: "Support ticket for a companion",
        body: "Cover the cost of sending a companion to a university.",
        cta: "Send a companion",
      },
      {
        target: "model" as const,
        title: "Fund our model",
        body: "Back the training, curriculum, and AI platform that make the model work.",
        cta: "Fund the model",
      },
      {
        target: "laptop" as const,
        title: "Fund a laptop",
        body: "Give a student in our cohort the device they need to do research.",
        cta: "Fund a laptop",
      },
    ],
  },

  cohorts: {
    eyebrow: "OUR COHORTS",
    h2: "Our Ambassadors to Ripple.",
  },

  news: {
    eyebrow: "LATEST FROM RCIL",
    h2: "News",
  },

  feedbackBand: {
    h2: "Tell us what we should do better.",
    p: "Students, professors, funders, and partners all shape this model. Your feedback goes straight to the team building it.",
    cta: "Give us feedback",
  },

  footer: {
    summary:
      "Research Companionship and Intelligence Lab. Developing and enriching universities from within.",
    exploreLinks: [
      { label: "What we do", href: "/#what-we-do" },
      { label: "About us", href: "/about" },
      { label: "Our Cohorts", href: "/#cohorts" },
      { label: "News", href: "/#news" },
      { label: "Use our AI platform", href: "/portal/ai" },
    ],
    getInvolvedLinks: [
      { label: "Be a companion", action: "companion" as const },
      { label: "Register your university", action: "university" as const },
      { label: "Research with us", action: "research" as const },
      { label: "Donate", action: "pledge" as const },
    ],
  },
} as const;
