export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  sectionId: string;
  title: string;
  description: string;
  order: number;
  xpReward: number;
  videoUrls: string[];
  keyConcepts: string[];
  frameworks: string[];
  practicePrompt: string;
  quizQuestions: QuizQuestion[];
  skillTags: string[];
}

export interface Unit {
  id: string;
  sectionId: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

export interface Section {
  id: string;
  title: string;
  description: string;
  order: number;
  units: Unit[];
}

export const curriculum: Section[] = [
  // ─────────────────────────────────────────
  // SECTION 1 — FOUNDATIONS
  // ─────────────────────────────────────────
  {
    id: "s1",
    title: "Foundations of Copywriting",
    description: "Understand what copywriting is, how it works, and the mindset that separates pros from amateurs.",
    order: 1,
    units: [
      {
        id: "u1-1",
        sectionId: "s1",
        title: "What Is Copywriting?",
        description: "Define copywriting, understand its purpose, and see why it's the most valuable writing skill in business.",
        order: 1,
        lessons: [
          {
            id: "l1-1-1",
            unitId: "u1-1",
            sectionId: "s1",
            title: "Copywriting vs. Content Writing",
            description: "Understand the critical difference between copy that sells and content that informs — and why this distinction shapes every word you write.",
            order: 1,
            xpReward: 20,
            videoUrls: ["https://www.youtube.com/watch?v=A3Rkn1K_lVg"],
            keyConcepts: [
              "Copywriting = salesmanship in print (Claude Hopkins)",
              "Content educates/entertains; copy drives a specific action",
              "Every piece of copy has one measurable goal",
              "The reader is always asking: 'What's in it for me?' (WIIFM)",
              "Copy can appear in ads, emails, landing pages, product pages, video scripts",
            ],
            frameworks: ["Features vs. Benefits", "The 1-Reader Rule", "WIIFM"],
            practicePrompt: "Choose a product you use every day. Write two versions of a 3-sentence description: one as 'content' (informational) and one as 'copy' (selling). Notice the difference in tone and focus.",
            skillTags: ["foundations", "psychology"],
            quizQuestions: [
              {
                id: "q1-1-1-1",
                question: "What is the primary goal of copywriting?",
                options: ["To inform the reader about a topic", "To entertain the reader with stories", "To persuade the reader to take a specific action", "To rank highly on search engines"],
                correctIndex: 2,
                explanation: "Copywriting's primary goal is always to drive a specific action — a purchase, a click, a sign-up. Everything else is secondary.",
              },
              {
                id: "q1-1-1-2",
                question: "What does 'WIIFM' stand for?",
                options: ["Write It In Formal Manner", "What's In It For Me", "When Investing In Full Marketing", "Words Influence Feelings Mechanically"],
                correctIndex: 1,
                explanation: "WIIFM (What's In It For Me) is the lens through which every reader evaluates your copy. If they can't answer it quickly, they leave.",
              },
              {
                id: "q1-1-1-3",
                question: "Which of the following is an example of copy (not content)?",
                options: ["A blog post explaining how email marketing works", "A 'Buy Now' button with 'Get Instant Access — Risk Free'", "A Twitter thread sharing marketing statistics", "A how-to guide for setting up a Facebook ad account"],
                correctIndex: 1,
                explanation: "Copy drives immediate action. 'Get Instant Access — Risk Free' is engineered to remove hesitation and prompt a click — that's copy.",
              },
            ],
          },
          {
            id: "l1-1-2",
            unitId: "u1-1",
            sectionId: "s1",
            title: "The Copywriting Mindset",
            description: "Adopt the research-first, reader-obsessed mindset that separates 6-figure copywriters from amateurs.",
            order: 2,
            xpReward: 20,
            videoUrls: ["https://www.youtube.com/watch?v=FKJNKRta_mY"],
            keyConcepts: [
              "Research is 80% of the job — writing is just 20%",
              "You are not the audience — your opinions don't matter",
              "Copy is a one-on-one conversation, not a broadcast",
              "Specificity sells; vague claims kill trust",
              "Voice of Customer (VoC) data is your goldmine",
            ],
            frameworks: ["Voice of Customer (VoC)", "The Research-First Approach", "1:1 Conversation Model"],
            practicePrompt: "Go to Amazon and find a top-rated product in any category. Read 10 reviews. Write down 5 exact phrases customers used to describe the product (not your words — their words). Notice how powerful their language is.",
            skillTags: ["foundations", "research", "psychology"],
            quizQuestions: [
              {
                id: "q1-1-2-1",
                question: "Approximately what percentage of a copywriter's work is research?",
                options: ["20%", "40%", "60%", "80%"],
                correctIndex: 3,
                explanation: "Top copywriters spend roughly 80% of their time researching the audience, product, and competitors. The actual writing flows fast once you truly understand your reader.",
              },
              {
                id: "q1-1-2-2",
                question: "What is 'Voice of Customer' (VoC) data?",
                options: [
                  "Customer service call recordings",
                  "The exact words, phrases, and emotions customers use to describe their problems and desires",
                  "A formal survey you send to email subscribers",
                  "Social media comments about your competitors",
                ],
                correctIndex: 1,
                explanation: "VoC data is the actual language your customers use — found in reviews, forums, support tickets, and interviews. Using their words in your copy creates instant recognition and trust.",
              },
            ],
          },
        ],
      },
      {
        id: "u1-2",
        sectionId: "s1",
        title: "How the Brain Buys",
        description: "Learn the neuroscience of decision-making so you can write copy that works with the brain, not against it.",
        order: 2,
        lessons: [
          {
            id: "l1-2-1",
            unitId: "u1-2",
            sectionId: "s1",
            title: "Emotion vs. Logic in Buying Decisions",
            description: "Why people buy emotionally and justify logically — and how to use this to write more persuasive copy.",
            order: 1,
            xpReward: 25,
            videoUrls: ["https://www.youtube.com/watch?v=h1HxFGOEcgo"],
            keyConcepts: [
              "95% of purchase decisions are made subconsciously (Harvard Business School)",
              "People buy to feel something: hope, status, safety, belonging, excitement",
              "Logic is used to justify, not decide",
              "Pain avoidance is twice as powerful as pleasure-seeking (loss aversion)",
              "Benefits connect to emotion; features connect to logic",
            ],
            frameworks: ["Emotional Benefit Stack", "Pain vs. Pleasure Motivation", "The Feeling → Justification Loop"],
            practicePrompt: "Pick a product (car, software, clothing, anything). List 3 emotional reasons someone would buy it, then list the logical features they'd use to justify it to themselves afterward. Notice the difference.",
            skillTags: ["psychology", "foundations"],
            quizQuestions: [
              {
                id: "q1-2-1-1",
                question: "According to Harvard Business School research, what percentage of purchase decisions are made subconsciously?",
                options: ["45%", "65%", "80%", "95%"],
                correctIndex: 3,
                explanation: "Harvard research suggests ~95% of purchase decisions are subconscious. This is why emotional copy almost always outperforms purely rational copy.",
              },
              {
                id: "q1-2-1-2",
                question: "Which motivator is typically more powerful in driving buying decisions?",
                options: ["Gaining pleasure", "Avoiding pain", "Both are equally powerful", "Neither — logic is what drives buying"],
                correctIndex: 1,
                explanation: "Loss aversion (pain avoidance) is roughly 2x more motivating than an equivalent gain. 'Stop losing money on...' often outperforms 'Make more money with...'",
              },
            ],
          },
          {
            id: "l1-2-2",
            unitId: "u1-2",
            sectionId: "s1",
            title: "Cialdini's 7 Principles of Influence",
            description: "Apply the most scientifically validated persuasion principles in your copy — used by every top copywriter.",
            order: 2,
            xpReward: 30,
            videoUrls: ["https://www.youtube.com/watch?v=cFdCzN7RYbw"],
            keyConcepts: [
              "Reciprocity: give first, ask second — free value builds obligation",
              "Commitment & Consistency: small yeses lead to bigger yeses",
              "Social Proof: people follow the crowd to reduce risk",
              "Authority: expertise and credentials earn trust fast",
              "Liking: people buy from people (and brands) they like",
              "Scarcity: what's rare is perceived as more valuable",
              "Unity (7th principle): shared identity creates powerful bonds",
            ],
            frameworks: ["Cialdini's 7 Principles", "Social Proof Stack", "Authority Signals"],
            practicePrompt: "Take one product. Write 7 one-sentence copy snippets — one for each of Cialdini's principles. Each sentence must be under 20 words. Label each one.",
            skillTags: ["psychology", "social-ads", "foundations"],
            quizQuestions: [
              {
                id: "q1-2-2-1",
                question: "Which Cialdini principle is used when a SaaS company writes: '50,000 marketers already use this tool'?",
                options: ["Scarcity", "Authority", "Social Proof", "Reciprocity"],
                correctIndex: 2,
                explanation: "Social proof leverages herd behavior — showing that others have already made this choice reduces perceived risk and decision-making effort.",
              },
              {
                id: "q1-2-2-2",
                question: "Which principle is triggered by 'Only 3 spots left at this price — expires Friday'?",
                options: ["Commitment", "Scarcity", "Liking", "Unity"],
                correctIndex: 1,
                explanation: "Scarcity (limited quantity) combined with urgency (time limit) creates pressure to act now. This is one of the most powerful combinations in direct response copy.",
              },
              {
                id: "q1-2-2-3",
                question: "What is Cialdini's 7th principle, added in his second book 'Pre-Suasion'?",
                options: ["Urgency", "Unity", "Usefulness", "Uniqueness"],
                correctIndex: 1,
                explanation: "Unity is about shared identity — 'we' language, tribal belonging, and shared values. 'For people who refuse to settle for average' is unity-based copy.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // SECTION 2 — RESEARCH & AUDIENCE MASTERY
  // ─────────────────────────────────────────
  {
    id: "s2",
    title: "Research & Audience Mastery",
    description: "Learn how professional copywriters research audiences, products, and competitors to write copy that converts.",
    order: 2,
    units: [
      {
        id: "u2-1",
        sectionId: "s2",
        title: "Knowing Your Audience Deeply",
        description: "Build detailed audience profiles and find the exact language that resonates with your readers.",
        order: 1,
        lessons: [
          {
            id: "l2-1-1",
            unitId: "u2-1",
            sectionId: "s2",
            title: "Building Your Customer Avatar",
            description: "Go beyond demographics — understand the deep psychographic profile of your ideal buyer.",
            order: 1,
            xpReward: 25,
            videoUrls: ["https://www.youtube.com/watch?v=kIYiSBxp3dg"],
            keyConcepts: [
              "Demographics = who they are; Psychographics = why they buy",
              "The 5 levels of awareness (Eugene Schwartz): Unaware → Most Aware",
              "Identify their biggest fear, frustration, desire, and dream outcome",
              "What have they already tried (and failed at)?",
              "What words do they use to describe their problem?",
            ],
            frameworks: ["Customer Avatar Canvas", "Schwartz 5 Awareness Levels", "Jobs-to-Be-Done"],
            practicePrompt: "Pick a niche (fitness, finance, parenting, etc.). Write a 1-page customer avatar: name, age, job, biggest frustration, dream outcome, what they've already tried, and 3 exact phrases they'd use to describe their problem.",
            skillTags: ["research", "foundations", "psychology"],
            quizQuestions: [
              {
                id: "q2-1-1-1",
                question: "According to Eugene Schwartz, what is the 'Most Aware' level of customer awareness?",
                options: [
                  "The customer knows they have a problem but not the solution",
                  "The customer knows your product exists and just needs the right offer",
                  "The customer is completely unaware they have a problem",
                  "The customer has heard of your category but not your brand",
                ],
                correctIndex: 1,
                explanation: "At the 'Most Aware' level, the customer knows your product — they just need a compelling reason to buy (price, guarantee, bonus). Your copy can be short and offer-focused.",
              },
              {
                id: "q2-1-1-2",
                question: "What are psychographics?",
                options: [
                  "Age, gender, location, and income data",
                  "Values, beliefs, motivations, and lifestyle characteristics",
                  "Purchase history and browsing behavior",
                  "Educational background and job title",
                ],
                correctIndex: 1,
                explanation: "Psychographics reveal WHY people buy — their values, fears, aspirations, and beliefs. This is what makes copy feel personal and resonant.",
              },
            ],
          },
          {
            id: "l2-1-2",
            unitId: "u2-1",
            sectionId: "s2",
            title: "Mining Voice of Customer Data",
            description: "Find the exact words your customers use — and use them verbatim in your copy for instant resonance.",
            order: 2,
            xpReward: 30,
            videoUrls: ["https://www.youtube.com/watch?v=bTRntLINmtQ"],
            keyConcepts: [
              "Amazon reviews are the world's largest free copywriting research database",
              "1-star reviews reveal frustrations; 5-star reviews reveal desired outcomes",
              "Reddit, Quora, and Facebook groups surface raw, unfiltered customer language",
              "Survey your list with open-ended questions: 'What was your biggest struggle before finding us?'",
              "Copy their exact phrases into your headlines, bullets, and CTAs",
            ],
            frameworks: ["Amazon Review Mining", "Reddit/Forum Research", "Survey Copy Mining"],
            practicePrompt: "Go to Amazon and find a book or product in your niche with 100+ reviews. Read 10 reviews (mix of 3-5 stars). Write down 8 specific phrases customers used. Then write a 3-bullet benefit list using ONLY their language.",
            skillTags: ["research", "foundations"],
            quizQuestions: [
              {
                id: "q2-1-2-1",
                question: "Why is using customers' exact language in copy more effective than using your own polished language?",
                options: [
                  "It saves time writing",
                  "It creates an 'I feel seen' moment that builds instant trust and connection",
                  "It improves SEO rankings",
                  "It makes the copy sound more professional",
                ],
                correctIndex: 1,
                explanation: "When readers see their own words reflected back at them, they feel understood. This eliminates skepticism and makes them feel the product was made specifically for them.",
              },
            ],
          },
        ],
      },
      {
        id: "u2-2",
        sectionId: "s2",
        title: "Product & Competitor Research",
        description: "Learn to extract the most compelling angles from any product and understand the competitive landscape.",
        order: 2,
        lessons: [
          {
            id: "l2-2-1",
            unitId: "u2-2",
            sectionId: "s2",
            title: "Finding Your Unique Mechanism",
            description: "Identify the one thing that makes your product different — and lead every piece of copy with it.",
            order: 1,
            xpReward: 35,
            videoUrls: ["https://www.youtube.com/watch?v=xyLdVT6BFYM"],
            keyConcepts: [
              "The Unique Mechanism is WHY your solution works (not just what it does)",
              "It creates a new category — so you can't be compared to competitors",
              "Examples: 'The Slippery Elm Matrix', 'Our 3-Phase Detox Protocol', 'The Conversion Triangle'",
              "Proprietary processes, ingredients, methods, or frameworks all qualify",
              "Name it, explain it, show why nothing else works without it",
            ],
            frameworks: ["Unique Mechanism", "Proprietary Process", "New Category Creation"],
            practicePrompt: "Take a real or fictional product. Invent a 'Unique Mechanism' for it — give it a name, explain in 2 sentences why it works, and write a headline featuring it. Example: 'The Micro-Habit Stack that programs your brain for success while you sleep.'",
            skillTags: ["research", "positioning", "landing-pages"],
            quizQuestions: [
              {
                id: "q2-2-1-1",
                question: "What is a 'Unique Mechanism' in copywriting?",
                options: [
                  "A new copywriting formula you invented",
                  "The specific, named process or ingredient that explains WHY your product delivers results",
                  "A feature that no competitor has",
                  "The technology behind the product",
                ],
                correctIndex: 1,
                explanation: "The Unique Mechanism explains HOW and WHY your product works — it removes the reader's skepticism ('I've heard this before') by introducing a new, believable reason why this solution is different.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // SECTION 3 — CORE FRAMEWORKS & FORMULAS
  // ─────────────────────────────────────────
  {
    id: "s3",
    title: "Core Frameworks & Formulas",
    description: "Master the proven copywriting formulas used by the world's highest-paid writers.",
    order: 3,
    units: [
      {
        id: "u3-1",
        sectionId: "s3",
        title: "Classic Copywriting Formulas",
        description: "The foundational formulas that have driven billions in sales across every medium.",
        order: 1,
        lessons: [
          {
            id: "l3-1-1",
            unitId: "u3-1",
            sectionId: "s3",
            title: "AIDA: The Original Formula",
            description: "Master the 100-year-old formula that still drives more sales than any other structure.",
            order: 1,
            xpReward: 30,
            videoUrls: ["https://www.youtube.com/watch?v=HKWKK7fQN74"],
            keyConcepts: [
              "Attention: stop them with a headline or hook",
              "Interest: tell them something relevant to their life",
              "Desire: paint the picture of transformation",
              "Action: make the next step clear and frictionless",
              "AIDA works in any format: ads, emails, landing pages, video scripts",
            ],
            frameworks: ["AIDA", "Expanded AIDA (AIDCA — adding Conviction)"],
            practicePrompt: "Write a short ad (60-80 words) using AIDA for a meal-prep service targeting busy parents. Label each section: [A], [I], [D], [A]. Make sure each section flows naturally into the next.",
            skillTags: ["frameworks", "psychology", "email", "landing-pages"],
            quizQuestions: [
              {
                id: "q3-1-1-1",
                question: "In AIDA, what is the purpose of the 'Interest' stage?",
                options: [
                  "To grab the reader's attention with a shocking claim",
                  "To tell them how much the product costs",
                  "To connect the product to something relevant in the reader's world",
                  "To list the product's features",
                ],
                correctIndex: 2,
                explanation: "Interest bridges attention and desire — you've stopped them, now show them why this is relevant to their life. Talk about their world, their problem, their situation.",
              },
              {
                id: "q3-1-1-2",
                question: "Which stage of AIDA creates emotional want?",
                options: ["Attention", "Interest", "Desire", "Action"],
                correctIndex: 2,
                explanation: "Desire transforms intellectual interest into emotional want. This is where you paint a vivid picture of life after using the product — the transformation.",
              },
            ],
          },
          {
            id: "l3-1-2",
            unitId: "u3-1",
            sectionId: "s3",
            title: "PAS: The Most Powerful Short-Form Formula",
            description: "Problem, Agitate, Solution — the formula that works everywhere, from 50-word ads to 5,000-word sales letters.",
            order: 2,
            xpReward: 30,
            videoUrls: ["https://www.youtube.com/watch?v=j7xNOCrr5WY"],
            keyConcepts: [
              "Problem: name the pain the reader already feels",
              "Agitate: pour salt in the wound — make the pain vivid and urgent",
              "Solution: present your product as the logical rescue",
              "Agitation is the most neglected and most powerful step",
              "PAS is best for high-emotion, short-form copy",
            ],
            frameworks: ["PAS", "BAB (Before/After/Bridge)", "PASO (adding Outcome)"],
            practicePrompt: "Write a PAS email opener (100-120 words) for someone who struggles to sleep. Problem: name it. Agitate: describe exactly how it feels — the frustration, the consequences, the shame. Solution: hint at it without naming the product yet.",
            skillTags: ["frameworks", "psychology", "email"],
            quizQuestions: [
              {
                id: "q3-1-2-1",
                question: "In PAS, what is the purpose of the 'Agitate' step?",
                options: [
                  "To make the reader angry at competitors",
                  "To deepen the reader's emotional experience of the problem until they desperately want a solution",
                  "To list the negative features of alternative solutions",
                  "To summarize the problem in different words",
                ],
                correctIndex: 1,
                explanation: "Agitation turns a mild problem into an urgent one. You're not creating pain — you're amplifying what they already feel until they're actively seeking relief. Without strong agitation, the solution lands flat.",
              },
              {
                id: "q3-1-2-2",
                question: "What does 'BAB' stand for?",
                options: ["Build, Attract, Buy", "Before, After, Bridge", "Bold, Accurate, Brief", "Benefit, Authority, Bold claim"],
                correctIndex: 1,
                explanation: "BAB (Before/After/Bridge) shows the reader where they are (Before), where they want to be (After), and positions your product as the Bridge between the two. It's extremely powerful for testimonials and transformation-focused copy.",
              },
            ],
          },
          {
            id: "l3-1-3",
            unitId: "u3-1",
            sectionId: "s3",
            title: "The 4 P's, FAB & Other Power Formulas",
            description: "Expand your formula toolkit with 5 more proven structures for different copy challenges.",
            order: 3,
            xpReward: 35,
            videoUrls: ["https://www.youtube.com/watch?v=AqsKjMWFNjs"],
            keyConcepts: [
              "4 P's: Picture, Promise, Prove, Push",
              "FAB: Features, Advantages, Benefits — always end on the benefit",
              "QUEST: Qualify, Understand, Educate, Stimulate, Transition",
              "Star, Story, Solution: hook with a character, tell their story, reveal the solution",
              "The '4 C's' of good copy: Clear, Concise, Compelling, Credible",
            ],
            frameworks: ["4 P's", "FAB", "QUEST", "Star-Story-Solution", "4 C's"],
            practicePrompt: "Take a product feature ('our software auto-schedules your social posts'). Apply the FAB framework: state the Feature, the Advantage, and then the Benefit. Then rewrite just the Benefit as a headline.",
            skillTags: ["frameworks", "landing-pages", "social-ads"],
            quizQuestions: [
              {
                id: "q3-1-3-1",
                question: "In the FAB framework, which element should your copy always emphasize most?",
                options: ["Feature", "Advantage", "Benefit", "All three equally"],
                correctIndex: 2,
                explanation: "Benefits are what the customer actually cares about — how the feature improves their life. Features describe what it does; Benefits describe what it means for them. Always end on the benefit.",
              },
              {
                id: "q3-1-3-2",
                question: "What does the '4 C's' of copy stand for?",
                options: [
                  "Creative, Catchy, Clever, Concise",
                  "Clear, Concise, Compelling, Credible",
                  "Customer, Context, Copy, Conversion",
                  "Curiosity, Conflict, Climax, Call-to-action",
                ],
                correctIndex: 1,
                explanation: "The 4 C's (Clear, Concise, Compelling, Credible) are a quality checklist for any piece of copy. If your copy fails any of these four, it needs revision.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // SECTION 4 — HEADLINES & HOOKS
  // ─────────────────────────────────────────
  {
    id: "s4",
    title: "Headlines & Hooks",
    description: "Write the most important words in any copy — the ones that determine whether anyone reads the rest.",
    order: 4,
    units: [
      {
        id: "u4-1",
        sectionId: "s4",
        title: "Headline Mastery",
        description: "Engineer headlines that compel readers to stop, engage, and read every word.",
        order: 1,
        lessons: [
          {
            id: "l4-1-1",
            unitId: "u4-1",
            sectionId: "s4",
            title: "The Anatomy of a Great Headline",
            description: "Understand what makes headlines irresistible — the formulas, psychology, and testing methods used by legends.",
            order: 1,
            xpReward: 35,
            videoUrls: ["https://www.youtube.com/watch?v=rKat8bKzE7U"],
            keyConcepts: [
              "80% of people read the headline; only 20% read the body (David Ogilvy)",
              "The 4 U's: Useful, Urgent, Unique, Ultra-specific",
              "Benefit-driven headlines vs. curiosity-driven headlines — know when to use each",
              "Number headlines consistently outperform non-number headlines",
              "Write 25 headlines before choosing one (Ogilvy's rule)",
            ],
            frameworks: ["4 U's Formula", "How-To Headlines", "Number Headlines", "Reason-Why Headlines", "Question Headlines"],
            practicePrompt: "Write 15 headlines for a course teaching people to speak confidently in public. Use at least 5 different headline formulas (How-to, Number, Question, Benefit, Curiosity). Don't use the words 'confident' or 'speaking skills'.",
            skillTags: ["headlines", "social-ads", "landing-pages"],
            quizQuestions: [
              {
                id: "q4-1-1-1",
                question: "How many headlines did David Ogilvy recommend writing before choosing one?",
                options: ["3", "10", "25", "50"],
                correctIndex: 2,
                explanation: "Ogilvy wrote 25 headlines before selecting the best one. The first 5 are obvious; headlines 15-25 are where the real breakthroughs happen. Most amateurs stop after 3.",
              },
              {
                id: "q4-1-1-2",
                question: "Which of the '4 U's' is most often neglected by beginner copywriters?",
                options: ["Useful", "Urgent", "Unique", "Ultra-specific"],
                correctIndex: 3,
                explanation: "Beginners write 'lose weight fast' (vague) instead of 'lose 12 pounds in 6 weeks without giving up wine' (ultra-specific). Specificity is what makes claims believable.",
              },
              {
                id: "q4-1-1-3",
                question: "When should you use a curiosity-driven headline instead of a benefit-driven one?",
                options: [
                  "When the audience is already aware of the problem",
                  "When you want to rank on Google",
                  "When the benefit is too obvious or familiar — curiosity creates an open loop that demands to be closed",
                  "When you're writing for cold audiences who don't know your brand",
                ],
                correctIndex: 2,
                explanation: "If the benefit is something everyone claims ('make more money', 'lose weight'), a curiosity gap is more powerful because it introduces something new and unexplained that the reader must click to resolve.",
              },
            ],
          },
          {
            id: "l4-1-2",
            unitId: "u4-1",
            sectionId: "s4",
            title: "Scroll-Stopping Hooks for Social & Ads",
            description: "Write the first 1-2 sentences that stop the scroll on any social platform or ad — the modern headline.",
            order: 2,
            xpReward: 35,
            videoUrls: ["https://www.youtube.com/watch?v=5MKV-oQoB5Y"],
            keyConcepts: [
              "You have 1.7 seconds to earn attention on social media",
              "The hook IS the ad — most people never read further",
              "Pattern interrupts break the autopilot scrolling reflex",
              "The Bold Claim hook: say something most people believe but rarely hear stated",
              "The Story hook: drop into the middle of action ('I almost quit. Then this happened.')",
              "The Contrarian hook: challenge conventional wisdom",
            ],
            frameworks: ["Pattern Interrupt", "Bold Claim Hook", "Story Hook", "Contrarian Hook", "Question Hook", "Statistic Hook"],
            practicePrompt: "Write 6 hooks for a Facebook ad promoting an online photography course. Each must be under 20 words. Use 6 different hook types: Bold Claim, Story, Question, Contrarian, Statistic, Pattern Interrupt.",
            skillTags: ["headlines", "social-ads"],
            quizQuestions: [
              {
                id: "q4-1-2-1",
                question: "What is a 'pattern interrupt' in the context of social media copy?",
                options: [
                  "Using unconventional grammar or punctuation",
                  "Something unexpected that breaks the reader's passive scrolling reflex and demands attention",
                  "Posting at unusual times to avoid competition",
                  "Using unusual fonts or text formatting",
                ],
                correctIndex: 1,
                explanation: "The brain ignores what it expects. A pattern interrupt — an unexpected statement, image, or structure — forces the brain to stop and consciously process. It exploits our built-in novelty response.",
              },
              {
                id: "q4-1-2-2",
                question: "Why does the 'Story hook' work so well on social media?",
                options: [
                  "Stories are longer and signal quality",
                  "Stories trigger an automatic 'what happens next?' response that makes people keep reading",
                  "People prefer entertainment over sales on social media",
                  "Stories are easier to write than other hooks",
                ],
                correctIndex: 1,
                explanation: "The human brain is wired for narrative. Starting in the middle of action ('I lost $50,000 in one day. Here's what I learned.') triggers an open loop that the brain needs to close — so people keep reading.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // SECTION 5 — BODY COPY & STORYTELLING
  // ─────────────────────────────────────────
  {
    id: "s5",
    title: "Body Copy & Storytelling",
    description: "Write body copy that holds attention, builds desire, and moves readers smoothly toward the sale.",
    order: 5,
    units: [
      {
        id: "u5-1",
        sectionId: "s5",
        title: "Writing Compelling Body Copy",
        description: "Master the techniques that keep readers glued to your copy from the first word to the last.",
        order: 1,
        lessons: [
          {
            id: "l5-1-1",
            unitId: "u5-1",
            sectionId: "s5",
            title: "The Slippery Slide Technique",
            description: "Make every sentence pull the reader to the next — the secret to copy that never loses momentum.",
            order: 1,
            xpReward: 35,
            videoUrls: ["https://www.youtube.com/watch?v=Dm9bpBOSgCM"],
            keyConcepts: [
              "Joseph Sugarman: 'Your first sentence's job is to get them to read the second sentence'",
              "Short sentences create rhythm and momentum",
              "Open loops create irresistible curiosity: 'But that's not the most interesting part...'",
              "Bucket brigade phrases: 'Here's the thing...', 'And that means...', 'But wait...'",
              "Subheadings are headlines for skimmers — each one must earn the read",
            ],
            frameworks: ["Slippery Slide", "Open Loop", "Bucket Brigade Phrases"],
            practicePrompt: "Write 120-150 words of body copy for a premium standing desk. Use at least 3 bucket brigade phrases, at least one open loop, and make sure no sentence is longer than 18 words. Every sentence must make the reader want to read the next.",
            skillTags: ["storytelling", "landing-pages", "email"],
            quizQuestions: [
              {
                id: "q5-1-1-1",
                question: "What is an 'open loop' in copywriting?",
                options: [
                  "A question at the start of an email",
                  "A promise of information not yet delivered, creating a curiosity gap that compels reading",
                  "A paragraph without a conclusion",
                  "A call-to-action that links to a landing page",
                ],
                correctIndex: 1,
                explanation: "An open loop is an unanswered question or incomplete thought — 'But before I tell you that, you need to know...' The brain hates unresolved tension and will keep reading to close the loop.",
              },
              {
                id: "q5-1-1-2",
                question: "What is the primary job of a subheading in long-form copy?",
                options: [
                  "To improve SEO",
                  "To break up the visual block of text",
                  "To act as a mini-headline that pulls skimmers back into the body copy",
                  "To summarize the section above",
                ],
                correctIndex: 2,
                explanation: "Most people skim before they read. Subheadings must be compelling enough that a skimmer reading only the subheadings becomes interested enough to read the full copy.",
              },
            ],
          },
          {
            id: "l5-1-2",
            unitId: "u5-1",
            sectionId: "s5",
            title: "Writing Irresistible Bullet Points",
            description: "Master the 'fascination bullets' technique that Gary Halbert and Gary Bencivenga used to sell millions.",
            order: 2,
            xpReward: 30,
            videoUrls: ["https://www.youtube.com/watch?v=eCEjCr-d_xQ"],
            keyConcepts: [
              "Bullets are mini-headlines — each one must stand alone",
              "The 'secret' bullet: 'The little-known trick that...' creates massive curiosity",
              "Specificity makes bullets believable: '7 words' beats 'a few words'",
              "Combine a benefit + a curiosity gap in every bullet",
              "Bullets should make the reader feel they'd be foolish to miss this information",
            ],
            frameworks: ["Fascination Bullets", "Secret Bullets", "How-To Bullets", "Warning Bullets"],
            practicePrompt: "Write 8 fascination bullets for a book on negotiation tactics. Each bullet must combine a specific benefit AND a curiosity gap. Start each one differently — no two bullets can begin with the same word.",
            skillTags: ["storytelling", "landing-pages", "email"],
            quizQuestions: [
              {
                id: "q5-1-2-1",
                question: "What makes a 'fascination bullet' different from a regular bullet point?",
                options: [
                  "It starts with a number",
                  "It combines a specific benefit with a curiosity gap — revealing enough to intrigue but not enough to satisfy",
                  "It's written in bold",
                  "It includes a quote from a customer",
                ],
                correctIndex: 1,
                explanation: "Fascination bullets (pioneered by Gary Halbert) tease a benefit without fully revealing it. 'The one breakfast food you should never eat before a negotiation' creates a burning need to know — without giving the answer away.",
              },
            ],
          },
        ],
      },
      {
        id: "u5-2",
        sectionId: "s5",
        title: "Story Selling",
        description: "Use narrative to bypass skepticism and create the emotional connection that drives purchases.",
        order: 2,
        lessons: [
          {
            id: "l5-2-1",
            unitId: "u5-2",
            sectionId: "s5",
            title: "Story Selling Fundamentals",
            description: "Learn why stories sell better than facts, and the exact structure to make your stories irresistible.",
            order: 1,
            xpReward: 35,
            videoUrls: ["https://www.youtube.com/watch?v=Nj-hsfd7sHc"],
            keyConcepts: [
              "Stories bypass the analytical, skeptical brain",
              "The customer is always the hero — your product is the guide (the Yoda)",
              "The transformation arc: Before (broken) → Struggle → After (transformed)",
              "Specificity makes stories believable: names, dates, numbers, sensory details",
              "The 'Founder Story' and 'Customer Success Story' are the two most powerful story types",
            ],
            frameworks: ["Hero's Journey (Simplified)", "Before/Struggle/After", "Customer as Hero", "The Origin Story"],
            practicePrompt: "Write a 150-200 word story-driven opening for a fitness program landing page. The reader is a 38-year-old parent who has tried three diets and failed. The product is the guide — they are the hero. Include specific details: a name, a moment, a turning point.",
            skillTags: ["storytelling", "landing-pages", "email"],
            quizQuestions: [
              {
                id: "q5-2-1-1",
                question: "In story-driven copy, who should be positioned as the hero?",
                options: ["The brand", "The product", "The founder", "The customer"],
                correctIndex: 3,
                explanation: "The customer is always the hero. Your product is the guide (Yoda, Gandalf, Dumbledore). When you make your brand the hero, readers disengage — they want to see themselves in the story.",
              },
              {
                id: "q5-2-1-2",
                question: "Why does specificity make stories more believable?",
                options: [
                  "Specific details are harder to make up, so readers assume they're true",
                  "Specific details trigger sensory memory and immerse the reader in the scene",
                  "Both A and B",
                  "Neither — specificity doesn't affect believability",
                ],
                correctIndex: 2,
                explanation: "Specific details do both: they feel harder to fabricate (building credibility) AND they activate sensory memory that immerses the reader emotionally. 'She lost 22 lbs in 10 weeks' is more believable and more vivid than 'she lost significant weight quickly.'",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // SECTION 6 — EMAIL COPYWRITING
  // ─────────────────────────────────────────
  {
    id: "s6",
    title: "Email Copywriting",
    description: "Master the highest-ROI channel in digital marketing — from subject lines to full automated sequences.",
    order: 6,
    units: [
      {
        id: "u6-1",
        sectionId: "s6",
        title: "Subject Lines & Email Structure",
        description: "Get your emails opened, read, and clicked — every time.",
        order: 1,
        lessons: [
          {
            id: "l6-1-1",
            unitId: "u6-1",
            sectionId: "s6",
            title: "Subject Lines That Demand to Be Opened",
            description: "Master the art of the subject line — the one variable that determines whether your email lives or dies.",
            order: 1,
            xpReward: 40,
            videoUrls: ["https://www.youtube.com/watch?v=HxEHOSZcNLM"],
            keyConcepts: [
              "Subject line = headline for your inbox — its only job is to get the email opened",
              "Curiosity gap subject lines: 'I made a mistake...' outperforms 'Our latest update'",
              "Personalization ('Hey [name]') increases open rates by 20-26%",
              "Keep subject lines under 9 words / 50 characters for mobile",
              "Avoid spam triggers: FREE, %, guaranteed, act now, winner",
              "The preview text is your second subject line — optimize both",
            ],
            frameworks: ["Curiosity Gap Subject Lines", "Benefit Subject Lines", "Story Teaser Subject Lines", "Controversy Subject Lines"],
            practicePrompt: "Write 10 subject lines for an email announcing a 24-hour flash sale on a design course. Rules: no word 'sale', no '%', no 'discount'. Each must use a different approach. Include the preview text for your top 3.",
            skillTags: ["email", "headlines"],
            quizQuestions: [
              {
                id: "q6-1-1-1",
                question: "What is the primary goal of an email subject line?",
                options: [
                  "To explain the email's contents",
                  "To get the email opened",
                  "To build brand recognition",
                  "To avoid the spam filter",
                ],
                correctIndex: 1,
                explanation: "The subject line's ONLY job is to get the email opened. Not to sell. Not to inform. Just one click. Everything else is secondary.",
              },
              {
                id: "q6-1-1-2",
                question: "What is 'preview text' and why does it matter?",
                options: [
                  "A preview of the email's images before they load",
                  "The snippet of text shown next to or below the subject line in the inbox — a second chance to earn the open",
                  "The first paragraph of the email body",
                  "A/B test copy shown to a preview group",
                ],
                correctIndex: 1,
                explanation: "Preview text is the 40-90 character snippet visible in the inbox alongside the subject line. Most copywriters ignore it — which means it defaults to random filler text. Optimize it as a second hook.",
              },
            ],
          },
          {
            id: "l6-1-2",
            unitId: "u6-1",
            sectionId: "s6",
            title: "Writing Emails That Convert",
            description: "Structure every email with a clear job, a compelling story, and a single powerful CTA.",
            order: 2,
            xpReward: 40,
            videoUrls: ["https://www.youtube.com/watch?v=2jv0MXPD4Xg"],
            keyConcepts: [
              "Every email has exactly one job and one CTA — multiple CTAs kill conversion",
              "Plain text emails often outperform HTML (more personal, less promotional)",
              "The 'Seinfeld' daily email: entertainment-first, pitch-second",
              "Open with a hook, tell a story/make a point, transition to the offer",
              "The 'PS' line is the second-most-read part of an email — use it for a key benefit",
            ],
            frameworks: ["OATH Email Structure", "Story → Bridge → Offer", "The PS Line"],
            practicePrompt: "Write a complete email (150-200 words) for a personal finance newsletter promoting a budgeting course. Use: a curiosity subject line, a story-based opening, a smooth transition to the offer, one CTA, and a PS line. Keep it conversational — not corporate.",
            skillTags: ["email", "storytelling", "ctas"],
            quizQuestions: [
              {
                id: "q6-1-2-1",
                question: "Why is the 'PS' line at the bottom of an email so important?",
                options: [
                  "It's a place for legal disclaimers",
                  "It's the second-most-read part of an email — many readers skip to it, so it should contain your key benefit or CTA",
                  "It adds length which improves deliverability",
                  "It's a best practice for formal business communication",
                ],
                correctIndex: 1,
                explanation: "Eyetracking studies show that after the subject line and opening, the PS gets the most attention. Skimmers read the subject, the first line, and the PS. Use it for your strongest benefit, urgency reminder, or a repeat CTA.",
              },
              {
                id: "q6-1-2-2",
                question: "Why do plain text emails often outperform designed HTML emails?",
                options: [
                  "They load faster on slow connections",
                  "They look more personal and less like a mass-marketing blast — triggering 1:1 conversation mode in the reader",
                  "Email clients have better deliverability for plain text",
                  "They're easier to write",
                ],
                correctIndex: 1,
                explanation: "A visually designed email screams 'corporate blast.' A plain text email feels like a message from a person. When people think it's personal, they engage differently — they read it like a letter, not an ad.",
              },
            ],
          },
        ],
      },
      {
        id: "u6-2",
        sectionId: "s6",
        title: "Email Sequences That Print Money",
        description: "Build automated sequences that nurture, convert, and retain subscribers on autopilot.",
        order: 2,
        lessons: [
          {
            id: "l6-2-1",
            unitId: "u6-2",
            sectionId: "s6",
            title: "The Welcome & Indoctrination Sequence",
            description: "The most valuable email sequence you'll ever write — the first 5-7 emails that turn strangers into fans.",
            order: 1,
            xpReward: 45,
            videoUrls: ["https://www.youtube.com/watch?v=gbWKABCHp9M"],
            keyConcepts: [
              "Subscribers are most engaged in the first 48 hours — strike immediately",
              "Email 1: Deliver the promise + set expectations",
              "Email 2-3: Your origin story / why you built this",
              "Email 4-5: Big wins — proof that what you teach works",
              "Email 6-7: Introduce the offer naturally as the next logical step",
              "Every email should end with a cliffhanger or preview of the next",
            ],
            frameworks: ["Welcome Sequence (6-Email Framework)", "Indoctrination Sequence", "Soap Opera Sequence"],
            practicePrompt: "Write the first email of a welcome sequence for subscribers who joined a writing newsletter by downloading a free 'First Draft' guide. Goal: deliver value + tease what's coming in emails 2-5. Keep it under 200 words. Sound like a person, not a brand.",
            skillTags: ["email", "storytelling", "sequences"],
            quizQuestions: [
              {
                id: "q6-2-1-1",
                question: "Why is the welcome sequence the most important email sequence you can write?",
                options: [
                  "It goes to the most subscribers at once",
                  "It captures subscribers at peak interest and engagement — the window where brand perception is formed",
                  "It's required by email marketing platforms",
                  "It has the highest open rates of any sequence type",
                ],
                correctIndex: 1,
                explanation: "New subscribers are at peak curiosity and openness — they just opted in, so trust is high. This window shapes how they see your brand forever. If you don't capitalize on it immediately, you lose it.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // SECTION 7 — LANDING PAGES & SALES PAGES
  // ─────────────────────────────────────────
  {
    id: "s7",
    title: "Landing Pages & Sales Pages",
    description: "Build pages that convert cold traffic into buyers — from short landing pages to long-form sales letters.",
    order: 7,
    units: [
      {
        id: "u7-1",
        sectionId: "s7",
        title: "Landing Page Architecture",
        description: "Structure high-converting landing pages using the proven components that drive action.",
        order: 1,
        lessons: [
          {
            id: "l7-1-1",
            unitId: "u7-1",
            sectionId: "s7",
            title: "Above-the-Fold: Your Make-or-Break Section",
            description: "Master the hero section — the 5 elements above the fold that determine if visitors stay or bounce.",
            order: 1,
            xpReward: 45,
            videoUrls: ["https://www.youtube.com/watch?v=gD_3GdnNKmo"],
            keyConcepts: [
              "Above the fold = everything visible without scrolling",
              "5 elements: Headline, Subheadline, Hero image/video, CTA button, Trust indicator",
              "The headline must communicate the primary promise in under 8 seconds",
              "The CTA button copy matters: 'Start Free Trial' vs. 'Get Instant Access'",
              "Mobile-first: 60%+ of traffic is mobile — design above-the-fold for 375px wide screens",
            ],
            frameworks: ["Above-the-Fold Formula", "CTA Button Optimization", "Trust Signal Placement"],
            practicePrompt: "Write the above-the-fold copy for a landing page selling a $97 online course on freelance writing. Include: headline (primary promise), subheadline (who it's for + supporting promise), CTA button text, and one trust indicator sentence. Keep the headline under 10 words.",
            skillTags: ["landing-pages", "ctas", "headlines"],
            quizQuestions: [
              {
                id: "q7-1-1-1",
                question: "What is the primary job of the above-the-fold section?",
                options: [
                  "To explain the product in detail",
                  "To answer 'Am I in the right place?' — within 8 seconds — and give a reason to scroll",
                  "To capture the email address",
                  "To display social proof",
                ],
                correctIndex: 1,
                explanation: "Visitors decide within seconds whether to stay or leave. The above-the-fold must immediately confirm relevance, spark interest, and give a compelling reason to keep scrolling. Clarity beats cleverness here.",
              },
              {
                id: "q7-1-1-2",
                question: "Which CTA button copy would typically convert better?",
                options: ["Submit", "Click Here", "Get Instant Access", "Learn More"],
                correctIndex: 2,
                explanation: "'Get Instant Access' is benefit-oriented and specific. 'Submit' is the worst offender — it implies giving something up. Always use first-person, benefit-driven CTA copy: 'Give Me the Free Guide', 'Start My Free Trial', 'Yes, I Want This'.",
              },
            ],
          },
          {
            id: "l7-1-2",
            unitId: "u7-1",
            sectionId: "s7",
            title: "Objection Handling & Social Proof",
            description: "Systematically dismantle every reason a visitor might not buy — and prove your claims with evidence.",
            order: 2,
            xpReward: 45,
            videoUrls: ["https://www.youtube.com/watch?v=rOanUGGBCnk"],
            keyConcepts: [
              "Every visitor has objections — address them before they ask",
              "The 5 core objections: Price, Time, Trust, Need, Skepticism",
              "Testimonials must be specific: outcome + timeframe + name + photo",
              "Case studies are 10x more persuasive than anonymous testimonials",
              "FAQs are objection-handling in disguise — use them strategically",
              "Logos of known brands as social proof: 'As seen in Forbes/Inc/etc.'",
            ],
            frameworks: ["5-Objection Framework", "Testimonial Formula", "Social Proof Stack"],
            practicePrompt: "You're writing a landing page for a $297 copywriting course. List 5 likely objections a visitor would have. Then write one sentence of copy that handles each objection. Finally, write one testimonial (fictional) that handles the price objection specifically.",
            skillTags: ["landing-pages", "psychology", "ctas"],
            quizQuestions: [
              {
                id: "q7-1-2-1",
                question: "What makes a testimonial truly persuasive (vs. weak)?",
                options: [
                  "It's from a celebrity or well-known person",
                  "It's long and detailed",
                  "It includes a specific measurable outcome, timeframe, and a real name with photo",
                  "It's written in a formal tone",
                ],
                correctIndex: 2,
                explanation: "Vague testimonials ('It changed my life!') have almost zero impact. Specific ones do: 'I went from 0 to $8,400/month in 90 days — and I only had 2 hours per day to work on this.' — Sarah T., Denver CO. Specificity = credibility.",
              },
            ],
          },
        ],
      },
      {
        id: "u7-2",
        sectionId: "s7",
        title: "Long-Form Sales Pages",
        description: "Write the complete, high-converting long-form sales letter used by top direct response copywriters.",
        order: 2,
        lessons: [
          {
            id: "l7-2-1",
            unitId: "u7-2",
            sectionId: "s7",
            title: "The Sales Letter Blueprint",
            description: "Map the complete structure of a $1M sales letter — every section, its purpose, and how to write it.",
            order: 1,
            xpReward: 60,
            videoUrls: ["https://www.youtube.com/watch?v=nRaChSuMxuc"],
            keyConcepts: [
              "Long-form works because it answers every objection before the buy button",
              "Structure: Headline → Hook Story → Problem → Solution → Proof → Offer → Guarantee → CTA → Urgency",
              "The 'reason why' section — tell them exactly why the price is what it is",
              "The guarantee must be specific and bold (not wishy-washy)",
              "Close with a future pacing section: paint the vision of life after purchase",
            ],
            frameworks: ["Direct Response Sales Letter Structure", "Future Pacing", "Risk Reversal Close"],
            practicePrompt: "Write the 'Problem → Agitate → Solution' section (150-200 words) of a sales page for a $499 business coaching program. Assume the reader is a freelancer stuck at $2,000/month. Be specific about the pain. Then introduce the solution as the obvious next step.",
            skillTags: ["landing-pages", "direct-response", "storytelling"],
            quizQuestions: [
              {
                id: "q7-2-1-1",
                question: "What is 'future pacing' in a sales letter close?",
                options: [
                  "Telling the customer how quickly they'll receive the product",
                  "Painting a vivid picture of the customer's life after successfully using the product",
                  "Setting expectations for onboarding timelines",
                  "Showing a roadmap of future product updates",
                ],
                correctIndex: 1,
                explanation: "Future pacing transports the reader mentally into the life they want — 'Imagine waking up Monday morning, inbox full of client inquiries, knowing you have more work than you can handle...' This makes the purchase feel like a formality.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // SECTION 8 — SOCIAL MEDIA & ADS
  // ─────────────────────────────────────────
  {
    id: "s8",
    title: "Social Media & Ad Copywriting",
    description: "Write ads and social copy that stops the scroll, earns the click, and converts cold audiences.",
    order: 8,
    units: [
      {
        id: "u8-1",
        sectionId: "s8",
        title: "Facebook & Instagram Ads",
        description: "Write high-converting paid ad copy for the world's largest social platforms.",
        order: 1,
        lessons: [
          {
            id: "l8-1-1",
            unitId: "u8-1",
            sectionId: "s8",
            title: "The Anatomy of a Converting Facebook Ad",
            description: "Break down every element of a Facebook/Instagram ad and learn what separates a $0.50 CPC from a $5.00 CPC.",
            order: 1,
            xpReward: 45,
            videoUrls: ["https://www.youtube.com/watch?v=Uy2vHBuZIrA"],
            keyConcepts: [
              "Ad structure: Hook (line 1) → Story/Context → Bridge → CTA",
              "The first line must earn the 'See More' click — it's your second headline",
              "Awareness-matched copy: cold audience needs education; warm needs a nudge",
              "Emojis, line breaks, and formatting affect readability — use strategically",
              "Pain-point ads vs. aspiration ads — cold traffic usually responds to pain first",
            ],
            frameworks: ["Cold Traffic Ad Formula", "Awareness-Matched Copy", "Hook → Story → Offer"],
            practicePrompt: "Write a complete Facebook ad (primary text, 100-130 words) for a $27 Notion productivity template pack targeting side-hustlers. Cold traffic — they don't know the brand. Use the Hook → Story → Bridge → CTA structure. Include a headline and link description.",
            skillTags: ["social-ads", "headlines", "ctas"],
            quizQuestions: [
              {
                id: "q8-1-1-1",
                question: "Why is the first line of a Facebook ad so critical?",
                options: [
                  "Facebook only shows the first line in some placements",
                  "It's the only part that appears in the News Feed preview — it must earn the 'See More' click",
                  "The algorithm ranks ads based on first-line engagement",
                  "It determines the cost per click",
                ],
                correctIndex: 1,
                explanation: "In the News Feed, only 1-2 lines of ad copy are visible before 'See More.' Your first sentence must be so compelling that people click to read more — it's essentially a second headline within the ad.",
              },
            ],
          },
          {
            id: "l8-1-2",
            unitId: "u8-1",
            sectionId: "s8",
            title: "Writing for TikTok, Instagram Reels & Short-Form Video",
            description: "Write video scripts and captions that convert on short-form video platforms.",
            order: 2,
            xpReward: 40,
            videoUrls: ["https://www.youtube.com/watch?v=9u7mYFZFHdQ"],
            keyConcepts: [
              "Hook in the first 2 seconds or they're gone — visual AND spoken hook must align",
              "TikTok/Reels scripts: Hook (0-3s) → Problem (3-10s) → Solution (10-20s) → CTA (20-30s)",
              "Captions complement the video — they're not subtitles; they're a second layer of copy",
              "Native content converts better than polished ads — authenticity wins on TikTok",
              "Always include a text hook overlay — many watch on mute",
            ],
            frameworks: ["Short-Form Video Script Formula", "The Visual + Spoken Hook Stack", "CTA-First Scripting"],
            practicePrompt: "Write a 30-second TikTok/Reels video script (with on-screen text suggestions) promoting a $49 Lightroom preset pack for travel photographers. Hook must work even on mute (text overlay). Include: spoken script, on-screen text, and the caption.",
            skillTags: ["social-ads", "video-scripts", "headlines"],
            quizQuestions: [
              {
                id: "q8-1-2-1",
                question: "Why must TikTok/Reels hooks work even on mute?",
                options: [
                  "Many platforms auto-mute videos",
                  "Studies show 85% of Facebook videos and a significant portion of TikTok/Reels are watched without sound",
                  "Muted views count as engagement",
                  "Sound-off is a platform requirement for ads",
                ],
                correctIndex: 1,
                explanation: "Research shows ~85% of social video is watched without sound in public/work settings. If your hook only works audibly, you lose the majority of your potential audience in the first second.",
              },
            ],
          },
        ],
      },
      {
        id: "u8-2",
        sectionId: "s8",
        title: "Google Ads & Search Copy",
        description: "Write search ad copy that matches intent, earns clicks, and outperforms competitors.",
        order: 2,
        lessons: [
          {
            id: "l8-2-1",
            unitId: "u8-2",
            sectionId: "s8",
            title: "Google Search Ad Copywriting",
            description: "Write ads for buyers who are actively searching — understand intent, keywords, and the character limits that force precision.",
            order: 1,
            xpReward: 40,
            videoUrls: ["https://www.youtube.com/watch?v=v8kpxmL-o_A"],
            keyConcepts: [
              "Search intent: informational vs. navigational vs. transactional — target transactional",
              "Character limits demand precision: headline 30 chars, description 90 chars",
              "Include the keyword in headline 1 — relevance boosts Quality Score and CTR",
              "USP in headline 2; CTA in headline 3",
              "Ad extensions (callouts, sitelinks) are extra free copy — always use them",
              "Dynamic Keyword Insertion (DKI) automatically inserts the search query",
            ],
            frameworks: ["Responsive Search Ad (RSA) Formula", "Keyword + Benefit + CTA Structure", "Ad Extension Stack"],
            practicePrompt: "Write 5 RSA headlines (max 30 chars each) and 2 descriptions (max 90 chars each) for a plumber advertising emergency services in Austin, TX. Focus on urgency, trust, and local relevance. Every character counts.",
            skillTags: ["social-ads", "search", "ctas"],
            quizQuestions: [
              {
                id: "q8-2-1-1",
                question: "Why is it important to include the keyword in your Google ad headline?",
                options: [
                  "Google requires it for ad approval",
                  "It appears in bold in the search results, improving relevance and CTR, and boosts Quality Score",
                  "It lowers the cost per click",
                  "It improves organic rankings",
                ],
                correctIndex: 1,
                explanation: "When your headline matches the search query, Google bolds the matching words in the ad. This visual signal tells the searcher 'this is exactly what you searched for' — dramatically improving click-through rates.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // SECTION 9 — OFFERS, CTAs & DIRECT RESPONSE
  // ─────────────────────────────────────────
  {
    id: "s9",
    title: "Offers, CTAs & Direct Response",
    description: "Master the art of making irresistible offers, writing powerful CTAs, and direct response techniques used by the legends.",
    order: 9,
    units: [
      {
        id: "u9-1",
        sectionId: "s9",
        title: "Offer Engineering",
        description: "Build offers so compelling that saying no feels like a mistake.",
        order: 1,
        lessons: [
          {
            id: "l9-1-1",
            unitId: "u9-1",
            sectionId: "s9",
            title: "Crafting an Irresistible Offer",
            description: "Learn why the offer often matters more than the copy — and how to build one that sells itself.",
            order: 1,
            xpReward: 50,
            videoUrls: ["https://www.youtube.com/watch?v=BO3gSWQiDqQ"],
            keyConcepts: [
              "The offer = what they get + what they pay + the terms",
              "Value stack: list every deliverable with its perceived dollar value",
              "Bonuses create disproportionate perceived value at low cost",
              "The guarantee must flip all risk to the seller — 'You only pay if you succeed'",
              "Payment plans increase conversions by making the number feel smaller",
              "Name your offer — 'The Conversion Blueprint System' beats 'My course'",
            ],
            frameworks: ["The Value Stack", "Risk Reversal Guarantee", "Reason-Why Pricing", "Offer Naming"],
            practicePrompt: "Build a complete offer for a $497 copywriting course. Include: a named offer, 5 deliverables with perceived value, 2 bonuses, and a specific guarantee. Format it as you'd see it on a sales page. Total perceived value must be at least 10x the price.",
            skillTags: ["ctas", "psychology", "landing-pages", "direct-response"],
            quizQuestions: [
              {
                id: "q9-1-1-1",
                question: "What is a 'value stack' in an offer?",
                options: [
                  "Listing all the technical features of the product",
                  "Presenting each component of the offer with its individual perceived value, totaling far more than the asking price",
                  "Adding multiple pricing tiers",
                  "Stacking testimonials to show value",
                ],
                correctIndex: 1,
                explanation: "A value stack makes the price feel like a bargain. '3 modules ($297 value) + workbooks ($97 value) + private community ($197 value) + bonus masterclass ($147 value) = $738 value for just $297' — when the math is obvious, objections dissolve.",
              },
              {
                id: "q9-1-1-2",
                question: "Why should you give your offer a specific name?",
                options: [
                  "To get trademark protection",
                  "To prevent competitors from copying it",
                  "A named offer feels like a distinct, proprietary thing rather than a generic 'course' — it also makes it easier to reference and remember",
                  "Naming increases SEO visibility",
                ],
                correctIndex: 2,
                explanation: "A named mechanism makes your offer feel unique and proprietary. 'The Launch Sequencing Framework' is far more compelling than 'my email course.' It also reinforces the unique mechanism and makes word-of-mouth easier.",
              },
            ],
          },
          {
            id: "l9-1-2",
            unitId: "u9-1",
            sectionId: "s9",
            title: "CTAs That Convert",
            description: "Write calls-to-action that remove friction, create urgency, and make clicking feel inevitable.",
            order: 2,
            xpReward: 40,
            videoUrls: ["https://www.youtube.com/watch?v=L4Xkq2a7Ml4"],
            keyConcepts: [
              "CTA placement: above the fold, after proof, and at the bottom — never just once",
              "First-person CTAs outperform second-person: 'Start My Free Trial' vs. 'Start Your Free Trial'",
              "Micro-copy below the button reduces anxiety: 'No credit card required. Cancel anytime.'",
              "Urgency must be real or it destroys trust",
              "The 'next step' CTA is often more effective than the 'buy now' CTA for cold traffic",
            ],
            frameworks: ["First-Person CTA Formula", "Urgency + Scarcity Stack", "Micro-Copy Anxiety Reducers"],
            practicePrompt: "Write 5 CTA buttons (with micro-copy below each) for 5 different scenarios: (1) a free lead magnet, (2) a $27 ebook, (3) a $497 course, (4) a $1,997 coaching program, (5) a free trial SaaS. Each CTA should match the commitment level of the ask.",
            skillTags: ["ctas", "landing-pages", "psychology"],
            quizQuestions: [
              {
                id: "q9-1-2-1",
                question: "Why do first-person CTAs ('Start My Free Trial') typically outperform second-person CTAs ('Start Your Free Trial')?",
                options: [
                  "They're more grammatically correct",
                  "They put the reader mentally in the experience before they click — activating ownership and commitment",
                  "They're shorter and fit better on buttons",
                  "First-person sounds more authoritative",
                ],
                correctIndex: 1,
                explanation: "First-person CTAs create micro-commitment — the reader is mentally saying the words as they read them. 'Start MY free trial' feels like a decision already made. Studies by Michael Aagaard showed first-person CTAs improved conversions by up to 90%.",
              },
            ],
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────
  // SECTION 10 — ADVANCED TECHNIQUES
  // ─────────────────────────────────────────
  {
    id: "s10",
    title: "Advanced Copywriting Techniques",
    description: "The techniques used by $10,000/day copywriters — advanced persuasion, positioning, and long-form mastery.",
    order: 10,
    units: [
      {
        id: "u10-1",
        sectionId: "s10",
        title: "Advanced Persuasion",
        description: "Go beyond basic psychology into the advanced persuasion mechanics used by top direct response writers.",
        order: 1,
        lessons: [
          {
            id: "l10-1-1",
            unitId: "u10-1",
            sectionId: "s10",
            title: "Pre-Suasion: Priming Your Reader",
            description: "Robert Cialdini's advanced concept — set the mental context before your message lands, and double its power.",
            order: 1,
            xpReward: 55,
            videoUrls: ["https://www.youtube.com/watch?v=vEBtTmMtPvE"],
            keyConcepts: [
              "Pre-Suasion: what people think about before your message shapes how they receive it",
              "Anchoring: the first number mentioned becomes the reference point for all future numbers",
              "Priming with imagery: a luxury background increases willingness to pay for premium products",
              "The 'I' vs. 'We' frame: first-person copy increases personal accountability for reading",
              "Strategic self-disclosure: vulnerability builds connection and trust faster than authority",
            ],
            frameworks: ["Anchoring", "Priming", "Pre-Suasion Frame Setting", "Strategic Vulnerability"],
            practicePrompt: "You're writing a landing page for a $1,997 coaching program. Write the first 100 words that 'pre-suade' the reader — set the frame so that when they see the price, it feels like a steal rather than a shock. Use anchoring and priming deliberately.",
            skillTags: ["psychology", "advanced", "landing-pages"],
            quizQuestions: [
              {
                id: "q10-1-1-1",
                question: "What is 'anchoring' in copywriting?",
                options: [
                  "Linking your brand to a well-known competitor",
                  "The first number or price mentioned becomes the mental reference point that shapes how readers evaluate subsequent numbers",
                  "Using a consistent brand voice across all copy",
                  "Repeating your key message multiple times",
                ],
                correctIndex: 1,
                explanation: "Anchoring exploits a cognitive bias — our brains rely heavily on the first piece of information offered. Show '$5,000 competitor price' before revealing your $997 price, and $997 feels like a bargain. Without the anchor, $997 might feel expensive.",
              },
            ],
          },
          {
            id: "l10-1-2",
            unitId: "u10-1",
            sectionId: "s10",
            title: "Positioning & The Big Idea",
            description: "Write copy built around a single, powerful idea that makes everything else in the market feel obsolete.",
            order: 2,
            xpReward: 60,
            videoUrls: ["https://www.youtube.com/watch?v=Oa_Rf2OvWoI"],
            keyConcepts: [
              "The Big Idea: one powerful, counterintuitive insight that reframes everything",
              "Positioning = owning a concept in the reader's mind that no competitor occupies",
              "Category creation: instead of competing, make a new category you automatically win",
              "The 'Enemy' frame: name and attack a common enemy (carbs, the boss, the algorithm)",
              "All successful control copy is built around one Big Idea — not a list of benefits",
            ],
            frameworks: ["The Big Idea Formula", "Enemy Framing", "Category Creation", "Positioning Statement"],
            practicePrompt: "Write a 'Big Idea' for a copywriting course (not this one — make it up). It must be counterintuitive, specific, and reframe the category. Write it as a headline. Then write 3 sentences explaining why this idea is true and why it makes traditional approaches wrong.",
            skillTags: ["advanced", "positioning", "direct-response"],
            quizQuestions: [
              {
                id: "q10-1-2-1",
                question: "What makes a 'Big Idea' different from a regular headline?",
                options: [
                  "It's longer and more detailed",
                  "It's a counterintuitive insight that reframes the reader's entire worldview — making everything else seem wrong or inadequate by comparison",
                  "It focuses on the product's features rather than benefits",
                  "It uses emotional language and metaphors",
                ],
                correctIndex: 1,
                explanation: "A Big Idea isn't just a clever headline — it's an insight that makes the reader think 'I never thought of it that way, but they're right.' Examples: 'Burn fat while you sleep' (challenges conventional exercise advice), 'The lazy man's way to riches' (challenges the work-hard narrative).",
              },
            ],
          },
        ],
      },
      {
        id: "u10-2",
        sectionId: "s10",
        title: "Building a Copywriting Career",
        description: "Go from skilled writer to in-demand professional — positioning, pricing, and landing clients.",
        order: 2,
        lessons: [
          {
            id: "l10-2-1",
            unitId: "u10-2",
            sectionId: "s10",
            title: "Positioning Yourself as a Copywriter",
            description: "How to niche down, build a portfolio, and position yourself as the expert clients pay premium rates for.",
            order: 1,
            xpReward: 50,
            videoUrls: ["https://www.youtube.com/watch?v=HNaHtYfCOw8"],
            keyConcepts: [
              "Generalists compete on price; specialists command 3-10x more",
              "Pick 1 niche + 1 format: 'I write email sequences for SaaS companies'",
              "Your portfolio needs 3-5 spec pieces — real results or well-constructed samples",
              "LinkedIn, cold email, and referrals are the three highest-leverage client channels",
              "Price by value (ROI), not by hour — a converting email sequence is worth thousands",
            ],
            frameworks: ["Niche Selection Matrix", "Spec Portfolio Strategy", "Value-Based Pricing"],
            practicePrompt: "Write your copywriter positioning statement: 'I help [specific audience] achieve [specific outcome] through [specific copy format].' Then write a cold outreach email (under 100 words) to a SaaS company as a specialist email copywriter. Make it specific to their product.",
            skillTags: ["career", "advanced"],
            quizQuestions: [
              {
                id: "q10-2-1-1",
                question: "Why do specialist copywriters earn significantly more than generalists?",
                options: [
                  "They have more years of experience",
                  "They can charge more for certifications",
                  "Clients pay premium rates for proven expertise in their specific niche — specialists reduce risk and promise better results",
                  "They work more hours",
                ],
                correctIndex: 2,
                explanation: "A business owner trusts a specialist who 'only writes for SaaS companies' far more than a generalist who 'writes everything.' Specialization signals deep expertise, reduces client risk, and justifies premium pricing.",
              },
            ],
          },
          {
            id: "l10-2-2",
            unitId: "u10-2",
            sectionId: "s10",
            title: "Advanced Testing & Optimization",
            description: "Think like a data-driven direct response writer — test, measure, and systematically improve your conversion rates.",
            order: 2,
            xpReward: 55,
            videoUrls: ["https://www.youtube.com/watch?v=JUoVNGHmAcg"],
            keyConcepts: [
              "A/B test one variable at a time — never change headline AND CTA simultaneously",
              "Headlines have the highest leverage — test them first, always",
              "Statistical significance: need 95%+ confidence before declaring a winner",
              "The Pareto principle: 80% of conversions come from 20% of your copy elements",
              "Direct response legend: 'The copy that tests best IS the best copy'",
              "Keep a swipe file of winning controls — your most valuable copywriting asset",
            ],
            frameworks: ["A/B Testing Framework", "Copy Optimization Hierarchy", "The Control vs. Challenger Model"],
            practicePrompt: "You have a landing page converting at 2.3%. You can only test one element. List the top 5 elements you'd consider testing (in priority order) and explain why you chose your #1 to test first. Then write an alternative headline and CTA for that element.",
            skillTags: ["advanced", "analytics", "direct-response"],
            quizQuestions: [
              {
                id: "q10-2-2-1",
                question: "In A/B testing copy, what is the most important rule?",
                options: [
                  "Always run tests for at least 30 days",
                  "Test only one variable at a time so you can attribute results correctly",
                  "Test the longest copy against the shortest",
                  "Always test price first",
                ],
                correctIndex: 1,
                explanation: "If you change multiple elements simultaneously, you can't know which change drove the result. Test one variable — ideally the headline first — and isolate the impact before moving to the next element.",
              },
              {
                id: "q10-2-2-2",
                question: "What is a 'control' in direct response copywriting?",
                options: [
                  "The original unedited version of your copy",
                  "The currently best-performing version of a piece of copy — the benchmark all challengers must beat",
                  "A copy template provided by the client",
                  "A compliance-reviewed version of the copy",
                ],
                correctIndex: 1,
                explanation: "The 'control' is the reigning champion — the version that's currently converting best. Every new piece of copy is a 'challenger' trying to beat the control. Great direct response copywriters obsessively track and protect their controls.",
              },
            ],
          },
        ],
      },
    ],
  },
];

export function getAllLessons(): Lesson[] {
  return curriculum.flatMap((s) => s.units.flatMap((u) => u.lessons));
}

export function getAllUnits(): Unit[] {
  return curriculum.flatMap((s) => s.units);
}
