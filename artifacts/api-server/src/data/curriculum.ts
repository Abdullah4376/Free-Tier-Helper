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
  {
    id: "s1",
    title: "Foundations",
    description: "Understand what copywriting is, how it works, and the psychology behind it.",
    order: 1,
    units: [
      {
        id: "u1-1",
        sectionId: "s1",
        title: "What is Copywriting?",
        description: "The basics of persuasive writing and why it matters.",
        order: 1,
        lessons: [
          {
            id: "l1-1-1",
            unitId: "u1-1",
            sectionId: "s1",
            title: "Copywriting 101: Words That Sell",
            description: "Understand the difference between copywriting and content writing, and why copy drives revenue.",
            order: 1,
            xpReward: 20,
            videoUrls: ["https://www.youtube.com/watch?v=OC0nBt3nuDg"],
            keyConcepts: [
              "Copywriting is salesmanship in print",
              "Copy drives action; content builds relationships",
              "Every word must earn its place",
              "The reader is always asking: what's in it for me?",
            ],
            frameworks: ["Features vs. Benefits", "The 1 Reader Rule"],
            practicePrompt: "Write 3-5 sentences introducing a product you use every day. Focus only on benefits — not features. Pretend you're explaining it to a friend who's never heard of it.",
            skillTags: ["storytelling", "psychology"],
            quizQuestions: [
              {
                id: "q1-1-1-1",
                question: "What is the primary goal of copywriting?",
                options: ["To inform the reader", "To entertain the reader", "To persuade the reader to take an action", "To rank on search engines"],
                correctIndex: 2,
                explanation: "Copywriting is salesmanship in print — its primary goal is always to persuade the reader to take a specific action.",
              },
              {
                id: "q1-1-1-2",
                question: "What does 'WIIFM' stand for in copywriting?",
                options: ["Write It In Full Moments", "What's In It For Me", "When Investing In Full Marketing", "Words Influence Feelings Mechanically"],
                correctIndex: 1,
                explanation: "WIIFM (What's In It For Me) reminds copywriters to always frame copy from the reader's perspective and focus on their benefits.",
              },
            ],
          },
          {
            id: "l1-1-2",
            unitId: "u1-1",
            sectionId: "s1",
            title: "The Copywriting Mindset",
            description: "Adopt the mental framework of a professional copywriter.",
            order: 2,
            xpReward: 20,
            videoUrls: ["https://www.youtube.com/watch?v=2tJTzdaZa7E"],
            keyConcepts: [
              "Research is 80% of the job",
              "You are not the audience",
              "Copy is a conversation, not a speech",
              "Specificity sells; vagueness kills",
            ],
            frameworks: ["Voice of Customer (VoC)", "The Research-First Approach"],
            practicePrompt: "Find a product online and write 5 bullet points that describe its benefits — make each one specific with a number or concrete detail (e.g. 'saves 2 hours per week' not 'saves time').",
            skillTags: ["research", "psychology"],
            quizQuestions: [
              {
                id: "q1-1-2-1",
                question: "Approximately what percentage of a copywriter's work is research?",
                options: ["20%", "40%", "60%", "80%"],
                correctIndex: 3,
                explanation: "Top copywriters spend roughly 80% of their time researching the audience, product, and competitors before writing a single word.",
              },
            ],
          },
        ],
      },
      {
        id: "u1-2",
        sectionId: "s1",
        title: "Psychology & Persuasion",
        description: "Master the psychological triggers that make people buy.",
        order: 2,
        lessons: [
          {
            id: "l1-2-1",
            unitId: "u1-2",
            sectionId: "s1",
            title: "Cialdini's 6 Principles of Influence",
            description: "Apply the most proven persuasion principles in your copy.",
            order: 1,
            xpReward: 25,
            videoUrls: ["https://www.youtube.com/watch?v=OC0nBt3nuDg&t=3600"],
            keyConcepts: [
              "Reciprocity: give before you ask",
              "Scarcity: what's rare is valuable",
              "Social proof: others have gone first",
              "Authority: expertise builds trust",
              "Liking: people buy from people they like",
              "Commitment: small yeses lead to big yeses",
            ],
            frameworks: ["Cialdini's 6 Principles", "Social Proof Stack"],
            practicePrompt: "Take a simple product (a pen, a coffee mug, anything). Write one sentence for each of Cialdini's 6 principles that could be used to sell it. Keep each sentence under 20 words.",
            skillTags: ["psychology", "social-ads"],
            quizQuestions: [
              {
                id: "q1-2-1-1",
                question: "Which Cialdini principle is used when a SaaS company says '10,000 companies already use us'?",
                options: ["Scarcity", "Authority", "Social Proof", "Reciprocity"],
                correctIndex: 2,
                explanation: "Social proof leverages the fact that people follow the crowd — showing that others have already made the same choice reduces perceived risk.",
              },
              {
                id: "q1-2-1-2",
                question: "Which principle is activated by 'Only 3 spots left at this price'?",
                options: ["Commitment", "Scarcity", "Liking", "Authority"],
                correctIndex: 1,
                explanation: "Scarcity creates urgency by signaling limited availability — real or perceived scarcity increases perceived value.",
              },
            ],
          },
          {
            id: "l1-2-2",
            unitId: "u1-2",
            sectionId: "s1",
            title: "AIDA & PAS Frameworks",
            description: "The two most foundational copywriting formulas every writer must know.",
            order: 2,
            xpReward: 30,
            videoUrls: ["https://www.youtube.com/playlist?list=PL56Rdybt5tTTiC3ZLIqAPIn_xtnnD243y"],
            keyConcepts: [
              "AIDA: Attention, Interest, Desire, Action",
              "PAS: Problem, Agitate, Solution",
              "AIDA is better for longer-form copy",
              "PAS is powerful for short, high-emotion copy",
              "Both require a clear single call-to-action",
            ],
            frameworks: ["AIDA", "PAS", "BAB (Before/After/Bridge)"],
            practicePrompt: "Write a short paragraph (50-80 words) using the PAS framework for someone who struggles to stay focused while working from home. Don't name the solution — just Problem, Agitate, and hint at Solution.",
            skillTags: ["psychology", "email", "landing-pages"],
            quizQuestions: [
              {
                id: "q1-2-2-1",
                question: "In the PAS framework, what does the 'A' stand for?",
                options: ["Action", "Attention", "Agitate", "Appeal"],
                correctIndex: 2,
                explanation: "In PAS, 'Agitate' means deepening the reader's pain — making them feel the problem more acutely before presenting the solution.",
              },
              {
                id: "q1-2-2-2",
                question: "Which part of AIDA is responsible for creating emotional want?",
                options: ["Attention", "Interest", "Desire", "Action"],
                correctIndex: 2,
                explanation: "Desire transforms interest into emotional want — this is where you paint the vision of what life looks like with your product.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "s2",
    title: "Core Frameworks & Writing Skills",
    description: "Master the fundamental copywriting skills and formulas used by professionals.",
    order: 2,
    units: [
      {
        id: "u2-1",
        sectionId: "s2",
        title: "Headlines & Hooks",
        description: "Write headlines that stop the scroll and demand to be read.",
        order: 1,
        lessons: [
          {
            id: "l2-1-1",
            unitId: "u2-1",
            sectionId: "s2",
            title: "The Anatomy of a Great Headline",
            description: "Break down what makes headlines irresistible and how to engineer them.",
            order: 1,
            xpReward: 30,
            videoUrls: ["https://www.youtube.com/playlist?list=PL56Rdybt5tTTiC3ZLIqAPIn_xtnnD243y"],
            keyConcepts: [
              "80% of people read the headline; only 20% read the body",
              "4 U's: Useful, Urgent, Unique, Ultra-specific",
              "Benefit-driven vs. curiosity-driven headlines",
              "Number headlines consistently outperform",
              "Test 10 headlines before choosing one",
            ],
            frameworks: ["4 U's Formula", "How-To Headlines", "Number Headlines", "Question Headlines"],
            practicePrompt: "Write 10 different headlines for a productivity app that helps people finish their to-do list. Use at least 3 different headline formulas. Don't use the word 'productivity'.",
            skillTags: ["headlines", "social-ads"],
            quizQuestions: [
              {
                id: "q2-1-1-1",
                question: "What percentage of people typically read only the headline and not the body copy?",
                options: ["30%", "50%", "65%", "80%"],
                correctIndex: 3,
                explanation: "Studies show roughly 80% of readers never get past the headline — which is why David Ogilvy said spending half your time on the headline is justified.",
              },
              {
                id: "q2-1-1-2",
                question: "Which of the '4 U's' is often most neglected by beginner copywriters?",
                options: ["Useful", "Urgent", "Unique", "Ultra-specific"],
                correctIndex: 3,
                explanation: "Beginners often write vague claims like 'lose weight fast' instead of ultra-specific ones like 'lose 11 pounds in 30 days' — specificity is what makes claims believable.",
              },
            ],
          },
          {
            id: "l2-1-2",
            unitId: "u2-1",
            sectionId: "s2",
            title: "Hooks for Social Media & Ads",
            description: "Write the first line that stops the scroll on any platform.",
            order: 2,
            xpReward: 35,
            videoUrls: ["https://www.youtube.com/playlist?list=PLjflPnnP2Li_5Whxs2Rrjah-r5hKEcRqB"],
            keyConcepts: [
              "You have 3 seconds to earn the next 3 seconds",
              "Pattern interrupts break autopilot scrolling",
              "Emotional hooks outperform logical ones",
              "The bold claim hook: state something controversial",
              "The story hook: start in the middle of action",
            ],
            frameworks: ["Pattern Interrupt", "Bold Claim Hook", "Story Hook", "Question Hook"],
            practicePrompt: "Write 5 different opening hooks (first 1-2 sentences only) for a Facebook ad promoting an online cooking course. Each hook must use a different formula. Aim to stop someone mid-scroll.",
            skillTags: ["headlines", "social-ads"],
            quizQuestions: [
              {
                id: "q2-1-2-1",
                question: "What is a 'pattern interrupt' in copywriting?",
                options: [
                  "Breaking grammar rules to seem more casual",
                  "Saying something unexpected that breaks the reader's autopilot scanning behavior",
                  "Using bold text in unexpected places",
                  "Interrupting the sales argument with a story",
                ],
                correctIndex: 1,
                explanation: "A pattern interrupt surprises the reader's brain out of passive scrolling — something unexpected forces them to stop and pay attention.",
              },
            ],
          },
        ],
      },
      {
        id: "u2-2",
        sectionId: "s2",
        title: "Body Copy & Storytelling",
        description: "Write body copy that builds desire and keeps readers hooked.",
        order: 2,
        lessons: [
          {
            id: "l2-2-1",
            unitId: "u2-2",
            sectionId: "s2",
            title: "Slippery Slide Body Copy",
            description: "Make every sentence lead compulsively to the next.",
            order: 1,
            xpReward: 30,
            videoUrls: ["https://www.youtube.com/watch?v=OC0nBt3nuDg&t=7200"],
            keyConcepts: [
              "Each sentence's job: get them to read the next",
              "Short sentences create momentum",
              "Use open loops and curiosity gaps",
              "Bucket brigade phrases: 'Here's the thing…', 'But wait…'",
              "Subheadings are headlines for skimmers",
            ],
            frameworks: ["Slippery Slide", "Open Loop", "Bucket Brigade"],
            practicePrompt: "Write 100-150 words of body copy for a premium coffee subscription. Use at least 2 bucket brigade phrases and at least one open loop. Every sentence should make the reader want to read the next.",
            skillTags: ["storytelling", "email", "landing-pages"],
            quizQuestions: [
              {
                id: "q2-2-1-1",
                question: "What is the 'slippery slide' technique?",
                options: [
                  "Using increasingly emotional language",
                  "Making each sentence so compelling that readers slide through to the end",
                  "Starting with a strong claim and weakening it gradually",
                  "Using short paragraphs that get shorter as you go",
                ],
                correctIndex: 1,
                explanation: "Joseph Sugarman's slippery slide: each sentence's only job is to get the reader to read the next — create a frictionless reading experience that pulls them through.",
              },
            ],
          },
          {
            id: "l2-2-2",
            unitId: "u2-2",
            sectionId: "s2",
            title: "Story Selling",
            description: "Use narrative to create emotional connection and desire.",
            order: 2,
            xpReward: 35,
            videoUrls: ["https://www.youtube.com/watch?v=2tJTzdaZa7E&t=5400"],
            keyConcepts: [
              "Stories bypass the analytical brain",
              "Hero's Journey applied to customer transformation",
              "The customer is the hero, not your product",
              "Before/After/Bridge narrative structure",
              "Specificity makes stories believable",
            ],
            frameworks: ["Hero's Journey", "Before/After/Bridge", "Customer as Hero"],
            practicePrompt: "Write a 150-200 word story-driven opening for a landing page selling an online fitness program. The reader is a 35-year-old parent who's tried and failed at diets before. The product is the guide, not the hero — they are.",
            skillTags: ["storytelling", "landing-pages"],
            quizQuestions: [
              {
                id: "q2-2-2-1",
                question: "In story-driven copy, who should be the hero of the story?",
                options: ["The brand", "The product", "The founder", "The customer"],
                correctIndex: 3,
                explanation: "The customer is always the hero of the story — your product is the guide (like Yoda to Luke). This shift makes copy far more emotionally resonant.",
              },
            ],
          },
        ],
      },
      {
        id: "u2-3",
        sectionId: "s2",
        title: "CTAs & Offers",
        description: "Turn readers into buyers with compelling calls-to-action and irresistible offers.",
        order: 3,
        lessons: [
          {
            id: "l2-3-1",
            unitId: "u2-3",
            sectionId: "s2",
            title: "Crafting Irresistible Offers",
            description: "The offer is often more important than the copy. Learn to make it undeniable.",
            order: 1,
            xpReward: 40,
            videoUrls: ["https://www.youtube.com/playlist?list=PLjflPnnP2Li_5Whxs2Rrjah-r5hKEcRqB"],
            keyConcepts: [
              "The offer is what you give and what you get",
              "Value stack: make the offer feel like a steal",
              "Risk reversal: remove the fear of buying",
              "Bonuses create disproportionate perceived value",
              "Urgency and scarcity must be real to work long-term",
            ],
            frameworks: ["Value Stack", "Risk Reversal", "Reason Why Copy"],
            practicePrompt: "Create an offer for an online business coaching program priced at $497. Write the offer section (100-150 words) — what's included, the value stack, and a guarantee. Do not use hype. Make it feel like the buyer would be foolish to say no.",
            skillTags: ["ctas", "psychology", "landing-pages"],
            quizQuestions: [
              {
                id: "q2-3-1-1",
                question: "What is 'risk reversal' in an offer?",
                options: [
                  "Listing the risks of NOT buying your product",
                  "Removing the buyer's risk by offering guarantees or refunds",
                  "Pricing the product lower than competitors",
                  "Using testimonials to prove the product works",
                ],
                correctIndex: 1,
                explanation: "Risk reversal shifts the risk of the transaction from the buyer to the seller — a strong money-back guarantee dramatically lowers the psychological barrier to purchase.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "s3",
    title: "Specific Formats",
    description: "Master the most in-demand copywriting formats: email, landing pages, social ads, and video.",
    order: 3,
    units: [
      {
        id: "u3-1",
        sectionId: "s3",
        title: "Email Copywriting",
        description: "Write emails that get opened, read, and clicked.",
        order: 1,
        lessons: [
          {
            id: "l3-1-1",
            unitId: "u3-1",
            sectionId: "s3",
            title: "Subject Lines That Get Opened",
            description: "Master the art of the subject line — the most important words in email marketing.",
            order: 1,
            xpReward: 35,
            videoUrls: ["https://www.youtube.com/watch?v=OC0nBt3nuDg&t=10800"],
            keyConcepts: [
              "Subject lines are headlines for your inbox",
              "Curiosity gaps drive opens",
              "Personalization increases open rates",
              "Avoid spam trigger words",
              "Test plain text vs. styled subject lines",
            ],
            frameworks: ["Curiosity Gap", "Benefit Subject Line", "Story Teaser"],
            practicePrompt: "Write 8 different subject lines for an email promoting a flash sale on an online design course (50% off, 24 hours only). Each must use a different approach. None can use the words 'sale', 'discount', or '50% off'.",
            skillTags: ["email", "headlines"],
            quizQuestions: [
              {
                id: "q3-1-1-1",
                question: "What is the primary job of an email subject line?",
                options: [
                  "To explain what the email is about",
                  "To get the email opened",
                  "To make the brand look professional",
                  "To avoid the spam filter",
                ],
                correctIndex: 1,
                explanation: "The subject line's only job is to get the email opened — not to sell, not to explain, just to create enough curiosity or desire that they click.",
              },
            ],
          },
          {
            id: "l3-1-2",
            unitId: "u3-1",
            sectionId: "s3",
            title: "Email Sequences That Convert",
            description: "Build automated sequences that nurture leads and drive sales.",
            order: 2,
            xpReward: 45,
            videoUrls: ["https://www.youtube.com/watch?v=2tJTzdaZa7E&t=8000"],
            keyConcepts: [
              "Welcome sequence: set expectations and build trust",
              "Indoctrination emails establish your voice",
              "Sales sequences follow the Rule of 7",
              "Every email needs one job and one CTA",
              "Plain text emails often outperform HTML",
            ],
            frameworks: ["Welcome Sequence", "Indoctrination Sequence", "Launch Sequence"],
            practicePrompt: "Write email #1 of a welcome sequence for a new subscriber to a personal finance newsletter. The reader just downloaded a free guide on budgeting. Goal: make them feel they made the right choice and tease what's coming. Keep it under 200 words.",
            skillTags: ["email", "storytelling"],
            quizQuestions: [
              {
                id: "q3-1-2-1",
                question: "What is the 'Rule of 7' in email marketing?",
                options: [
                  "Send emails at 7am for best open rates",
                  "A prospect needs to see your message at least 7 times before they're ready to buy",
                  "Limit each email to 7 sentences",
                  "Use 7 CTAs per email sequence",
                ],
                correctIndex: 1,
                explanation: "The Rule of 7 states that a prospect needs to encounter your brand or message approximately 7 times before they're ready to take action — this is why sequences work better than one-off emails.",
              },
            ],
          },
        ],
      },
      {
        id: "u3-2",
        sectionId: "s3",
        title: "Landing Pages & Sales Pages",
        description: "Build pages that convert visitors into buyers.",
        order: 2,
        lessons: [
          {
            id: "l3-2-1",
            unitId: "u3-2",
            sectionId: "s3",
            title: "Landing Page Architecture",
            description: "Understand the structure of high-converting landing pages.",
            order: 1,
            xpReward: 45,
            videoUrls: ["https://www.youtube.com/playlist?list=PL56Rdybt5tTQsV53Blf7wglGGo0uKiHes"],
            keyConcepts: [
              "Above the fold: headline, subhead, hero CTA",
              "Objection handling throughout the page",
              "Testimonials placed at key decision points",
              "FAQ sections resolve final hesitations",
              "One page, one goal, one CTA",
            ],
            frameworks: ["AIDA Landing Page Structure", "Objection Handling Stack"],
            practicePrompt: "Write the above-the-fold section of a landing page for a meal-prep delivery service targeting busy professionals. Include: headline, subhead (one sentence), and CTA button text. The reader is 30-45, health-conscious, no time to cook.",
            skillTags: ["landing-pages", "headlines", "ctas"],
            quizQuestions: [
              {
                id: "q3-2-1-1",
                question: "What does 'above the fold' mean on a landing page?",
                options: [
                  "The footer section",
                  "Any section with a CTA button",
                  "The visible content before the reader scrolls",
                  "The header and navigation bar",
                ],
                correctIndex: 2,
                explanation: "Above the fold is everything visible before scrolling — it must communicate your core value proposition and hook the reader hard enough to scroll down.",
              },
            ],
          },
        ],
      },
      {
        id: "u3-3",
        sectionId: "s3",
        title: "Social Media & Ads",
        description: "Write scroll-stopping ads and organic posts that drive engagement.",
        order: 3,
        lessons: [
          {
            id: "l3-3-1",
            unitId: "u3-3",
            sectionId: "s3",
            title: "Facebook & Instagram Ad Copy",
            description: "Write paid social ads that attract clicks and sales.",
            order: 1,
            xpReward: 40,
            videoUrls: ["https://www.youtube.com/playlist?list=PLjflPnnP2Li_5Whxs2Rrjah-r5hKEcRqB"],
            keyConcepts: [
              "Hook in the first line or lose them",
              "Address pain before presenting solution",
              "Social proof in ad copy increases CTR",
              "Clear CTA tells them exactly what to do next",
              "Short-form ad copy (under 150 words) often wins",
            ],
            frameworks: ["Hook-Story-Offer", "PAS for Ads", "AIDA Short-Form"],
            practicePrompt: "Write a Facebook ad (100-130 words) for a sleep supplement targeting adults aged 35-55 who struggle with sleep anxiety. Use the Hook-Story-Offer structure. The product is a melatonin-free, herbal blend.",
            skillTags: ["social-ads", "headlines", "psychology"],
            quizQuestions: [
              {
                id: "q3-3-1-1",
                question: "In Facebook ad copy, what is the most critical element?",
                options: ["The image description", "The first 1-2 lines visible before 'see more'", "The CTA button text", "The URL slug"],
                correctIndex: 1,
                explanation: "On Facebook, users see only the first 1-2 lines before the 'see more' button — if those lines don't hook them, the rest of your copy never gets read.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "s4",
    title: "Advanced Techniques",
    description: "Elevate your writing with advanced research methods, direct response principles, and editing mastery.",
    order: 4,
    units: [
      {
        id: "u4-1",
        sectionId: "s4",
        title: "Advanced Research & Strategy",
        description: "Conduct deep research that separates professional copy from amateur work.",
        order: 1,
        lessons: [
          {
            id: "l4-1-1",
            unitId: "u4-1",
            sectionId: "s4",
            title: "Voice of Customer Research",
            description: "Mine reviews, forums, and interviews for the exact language your audience uses.",
            order: 1,
            xpReward: 50,
            videoUrls: ["https://www.youtube.com/watch?v=2tJTzdaZa7E&t=18000"],
            keyConcepts: [
              "Amazon reviews reveal exact pain/desire language",
              "Reddit threads show unfiltered thinking",
              "1-star reviews reveal the biggest fears",
              "5-star reviews give you your best copy angles",
              "Mirror the audience's exact words back to them",
            ],
            frameworks: ["VoC Research Method", "Review Mining", "Jobs-To-Be-Done"],
            practicePrompt: "Find 5 Amazon reviews (real or imagined for practice) for a standing desk. Extract the exact phrases people use to describe their problem and their result. Then write 3 bullet points for a standing desk ad using only their language.",
            skillTags: ["research", "psychology"],
            quizQuestions: [
              {
                id: "q4-1-1-1",
                question: "Why are 1-star reviews valuable for copywriting research?",
                options: [
                  "They show you how to attack competitors",
                  "They reveal the biggest fears and objections your copy must address",
                  "They give you ideas for product improvements",
                  "They identify your most engaged customers",
                ],
                correctIndex: 1,
                explanation: "1-star reviews expose the fears, doubts, and disappointments your ideal customer wants to avoid — addressing these proactively in your copy removes objections before they form.",
              },
            ],
          },
        ],
      },
      {
        id: "u4-4",
        sectionId: "s4",
        title: "Editing Mastery",
        description: "Kill your darlings and write tighter, more powerful copy.",
        order: 4,
        lessons: [
          {
            id: "l4-4-1",
            unitId: "u4-4",
            sectionId: "s4",
            title: "Self-Editing Like a Pro",
            description: "The techniques professionals use to tighten copy by 30% without losing impact.",
            order: 1,
            xpReward: 45,
            videoUrls: ["https://www.youtube.com/watch?v=OC0nBt3nuDg&t=25200"],
            keyConcepts: [
              "Read it out loud — awkward = rewrite",
              "Kill every adverb that weakens a verb",
              "Replace passive voice with active",
              "One idea per sentence",
              "The 'so what?' test for every line",
            ],
            frameworks: ["Self-Editing Checklist", "The 'So What?' Test", "Hemingway Method"],
            practicePrompt: "Take this weak copy and identify ONLY the problems — do not rewrite it: 'Our revolutionary product has been specifically designed to very effectively help busy professionals who are struggling with the incredibly difficult challenge of managing their time in a more efficient and productive manner.' List every issue you find.",
            skillTags: ["storytelling", "research"],
            quizQuestions: [
              {
                id: "q4-4-1-1",
                question: "What is the 'so what?' test in editing?",
                options: [
                  "Asking if your headline is strong enough",
                  "Asking whether each line earns its place by delivering value or momentum",
                  "Testing whether the offer is compelling",
                  "Checking if the CTA is specific",
                ],
                correctIndex: 1,
                explanation: "For every line, ask 'so what?' — if you can't justify why it's there, cut it. This eliminates filler and keeps copy tight.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "s5",
    title: "Portfolio & Career",
    description: "Build a real portfolio, land clients, and turn your skills into a career.",
    order: 5,
    units: [
      {
        id: "u5-1",
        sectionId: "s5",
        title: "Building Your Portfolio",
        description: "Create spec work that gets you hired even with no clients.",
        order: 1,
        lessons: [
          {
            id: "l5-1-1",
            unitId: "u5-1",
            sectionId: "s5",
            title: "Spec Work That Wins Clients",
            description: "How to build a portfolio from scratch without a single paying client.",
            order: 1,
            xpReward: 60,
            videoUrls: ["https://www.youtube.com/watch?v=2tJTzdaZa7E&t=30000"],
            keyConcepts: [
              "Spec work is copy you write for real brands unprompted",
              "Pick brands you understand well",
              "Show before/after rewrites of real bad copy",
              "Annotate your work to show your thinking",
              "Quality beats quantity — 5 great pieces beat 20 mediocre ones",
            ],
            frameworks: ["Spec Work Strategy", "Portfolio Curation"],
            practicePrompt: "Choose a real brand whose copy you think is weak. Write a short proposal (100 words) explaining what's wrong with their current copy and what you'd improve. This is your 'before' analysis — the first step in any spec project.",
            skillTags: ["research", "storytelling"],
            quizQuestions: [
              {
                id: "q5-1-1-1",
                question: "What is 'spec work' in copywriting?",
                options: [
                  "Work done according to a client's technical specifications",
                  "Copy written for real brands without being hired, to build your portfolio",
                  "Work that specializes in a specific niche",
                  "Copy written speculatively about future trends",
                ],
                correctIndex: 1,
                explanation: "Spec (speculative) work means writing copy for real brands on your own initiative — not because you were hired. It demonstrates your skills with recognizable brands and shows initiative.",
              },
            ],
          },
        ],
      },
      {
        id: "u5-3",
        sectionId: "s5",
        title: "AI-Assisted Copywriting",
        description: "Use AI as a research and brainstorm tool — while keeping your human edge.",
        order: 3,
        lessons: [
          {
            id: "l5-3-1",
            unitId: "u5-3",
            sectionId: "s5",
            title: "AI as Your Research Assistant",
            description: "Use AI to accelerate research and ideation without letting it write for you.",
            order: 1,
            xpReward: 50,
            videoUrls: ["https://www.youtube.com/watch?v=OC0nBt3nuDg"],
            keyConcepts: [
              "AI is excellent for research and ideation, not final copy",
              "Use AI to generate angles, then write the best one yourself",
              "AI-generated copy lacks specificity and human insight",
              "Prompt engineering determines output quality",
              "Human editors outperform AI editors consistently",
            ],
            frameworks: ["AI-Augmented Research", "Human-in-the-Loop Writing"],
            practicePrompt: "Use an AI tool (or imagine using one) to generate 10 headline angles for a weight-loss app. Then, critically evaluate each: which are generic? Which have potential? Rewrite your top 2 using what you've learned in this course — make them specific, emotionally resonant, and audience-aware.",
            skillTags: ["research", "headlines"],
            quizQuestions: [
              {
                id: "q5-3-1-1",
                question: "What is AI BEST used for in a professional copywriting workflow?",
                options: [
                  "Writing final copy drafts",
                  "Research, ideation, and generating raw angles to refine",
                  "Replacing the editing process",
                  "Replacing customer research",
                ],
                correctIndex: 1,
                explanation: "AI excels at speed and breadth — use it to rapidly generate angles, research competitors, and brainstorm. The human copywriter's job is to select, refine, and inject the specificity and emotional intelligence AI lacks.",
              },
            ],
          },
        ],
      },
    ],
  },
];
