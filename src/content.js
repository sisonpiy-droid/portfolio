// All the words on the site live here. Experience comes from piyushsisondia.cv and the CV; case studies are drafted
// from each project's README and docs. Check every fact.

export const profile = {
  name: 'Piyush Sisondia',
  title: "Founder's Office · Strategic Execution",
  location: 'Bengaluru, India',
  eyebrow: 'Builder by instinct. Operator by experience.',  // the small blue line above the headline
  headline: 'I think like a founder. I execute like an operator.',
  photo: '/me.jpg',
  intro: 'I’ve built businesses, scaled them, evaluated them and built one that didn’t work out. Currently at MESA School of Business, getting better at figuring out what works, what doesn’t, and why.',
  tagline: 'My career took a few interesting turns. So I built a village instead of a resume.',
  summary: 'Founder’s office and early-stage operator with 3+ years across startups, venture investing and wealth advisory. I have supported ₹50L+ capital discussions, secured ₹10L+ in allocations, scaled an investor network 9x, and founded LoyalTap, taking it from merchant interviews to a live pilot. Now at MESA School of Business, I also build the tools myself: you can drive past twelve of them here.',
  email: 'sisonpiy@gmail.com',
  linkedin: 'https://www.linkedin.com/in/piyush-sisondia',
  github: 'https://github.com/sisonpiy-droid',
  url: 'https://portfolio-piyush-mesa.vercel.app', // the site's own address: change it here when the custom domain is live
  elsewhere: ['https://piyushsisondia.cv'], // other pages about you, so search engines tie them together
  cv: '/Piyush-Sisondia-CV.pdf', // the CV button opens this PDF (public/Piyush-Sisondia-CV.pdf)
  education: [
    { what: 'Postgraduate programme', where: 'MESA School of Business', when: 'Class of 2027' },
    { what: 'BBA, Marketing', where: 'Manipal Academy of Higher Education', when: '2019 – 2022', note: 'Grade 8.73 · Management Head of Conscendo, a national undergraduate fest (team of 12, judges and sponsors).' },
  ],
  experience: [ // newest first; from piyushsisondia.cv
    { what: 'Founder & Business Lead, LoyalTap', where: 'Offline-first loyalty platform for small businesses', when: 'Jul 2024 – Dec 2025', note: '25+ merchant discovery conversations; pilots across 4 businesses with 60+ users.' },
    { what: 'Impact Manager', where: 'Bellwether Associates · wealth management and venture capital', when: 'Nov 2023 – Apr 2024', note: 'Secured ₹10L+ in capital allocations, supported ₹50L–₹1Cr investment discussions, and helped structure Cat I and Cat II fund allocations.' },
    { what: 'Founding Growth Manager', where: 'Meteor Venture · early-stage investment platform and angel network', when: 'May – Nov 2023', note: 'Grew individual investors 9x and the institutional pipeline 100x; built onboarding funnels and led 20+ interns.' },
    { what: 'Manager', where: 'JRG Financial Services · wealth and risk management', when: 'May 2022 – Apr 2023', note: 'Managed 30+ HNI relationships behind a 10x AUM roadmap (32% CAGR), and ran hiring, payroll, compliance and reporting.' },
  ],
  courses: ['Financial Markets · Yale', 'Business Analytics for Decision Making · Colorado', 'Foundations of Marketing Analytics · ESSEC', 'Six Sigma Yellow Belt', 'Google Project Management'],
};

// A few skills that matter, each with one line of proof.
export const skills = [
  { name: 'Zero to one', proof: 'Took LoyalTap from 25+ merchant interviews to a live pilot with 60+ users across 4 businesses.' },
  { name: 'Raising capital', proof: 'Grew an angel network’s investors 9x and supported ₹50L+ capital discussions.' },
  { name: 'Go-to-market', proof: 'Launched Mynt from day one, built the onboarding funnels and grew the institutional pipeline 100x.' },
  { name: 'Building the tools', proof: 'Shipped nine working products: a voice agent that books clients, an investor-intelligence app, a blind CV screener.' },
  { name: 'Running the machine', proof: 'Ran hiring, payroll and compliance at a wealth firm, and led 20+ interns with weekly execution tracking.' },
  { name: 'Thinking in numbers', proof: 'Modelled SaaS vs performance pricing for LoyalTap and a 10x AUM roadmap at 32% CAGR.' },
];

// The three featured projects first, then the rest; they all live together in the Projects gallery.
// A project only gets a Code link if its repo is public, and a Live link only if the app works (npm run check:links).
export const projects = [
  {
    id: 'vc-pipeline',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    featured: true,
    title: 'VC Pipeline Intelligence',
    tagline: 'Which investors should a first-time founder contact this week, and what public evidence says so?',
    category: 'Fundraising tool · AI + data',
    period: 'Oct 2026',
    stat: '82 of 82 investors refreshed, zero errors',
    context: 'MESA final evaluation, built for a case founder raising a seed round',
    problem: 'A first-time founder raising a seed round tracks around 80 investors in a spreadsheet and cannot tell who is active right now. Public signals are scattered, undated or simply wrong.',
    built: [
      'Searches public sources for each investor’s activity in the last 30 days, then verifies every piece of evidence: fetches the page, reads the publish date, checks the investor is actually named, and rejects stale, undated or duplicate items.',
      'Gemini classifies each signal; its output is schema-validated and every quoted excerpt must appear verbatim on the fetched page.',
      'A fixed, explainable 0–100 score (recency 30 · relevance 30 · evidence 20 · fit 15 · relationship 5) and a recommended action with a reason.',
      'The refresh runs as a database role that cannot read or overwrite the founder’s own notes and contact history, and a failed search is never shown as a quiet investor.',
    ],
    // Role lines are drawn from each repo's git history (single committer, Claude Code co-author trailers). Edit if you want them worded differently.
    role: 'Solo project, built end to end by me (81 commits, no other contributors) with Claude Code as the coding assistant: the scoring and data-safety design, the build, the tests and the deployment.',
    stack: ['Next.js', 'TypeScript', 'Postgres (Supabase)', 'Gemini Flash', 'Tavily search', 'Vercel cron', 'Vitest', 'Playwright'],
    result: [
      'Three production refreshes completed 82 of 82 investors with zero errors (logged in the repo).',
      '486 automated tests across 41 files, all passing.',
      'The refresh database role cannot read the founder’s notes; a test confirms the database itself refuses.',
      'The scheduled refresh runs twice a week; the last run I checked (19 Oct 2026) succeeded.',
    ],
    images: [{ src: '/projects/vc-pipeline.webp', w: 1200, h: 675, alt: 'The priority queue: 31 of 82 investors have a fresh, relevant signal.', caption: 'The priority queue, from the project’s demo video.' }],
    skills: ['Scoring design', 'Next.js', 'Postgres / Supabase', 'Gemini', 'Tavily search', 'Testing'],
    links: [{ label: 'Live app', url: 'https://vc-pipeline-intelligence-wine.vercel.app', primary: true }, { label: 'Code', url: 'https://github.com/sisonpiy-droid/vc-pipeline-intelligence' }],
  },
  {
    id: 'aangan',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    featured: true,
    title: 'Aangan AI Front Desk',
    tagline: 'A voice agent answers every call, qualifies the lead and books the consultation.',
    category: 'Voice AI · Ops automation',
    period: 'Oct 2026',
    stat: 'Answers 24/7 in English and Hindi',
    context: 'MESA case: an interior design studio',
    problem: 'An interior design studio was missing calls and spending designer time on enquiries that were never going to convert.',
    built: [
      'A voice agent answers 24/7 in English and Hindi.',
      'After each call Gemini turns the transcript into a structured lead, but written rules alone decide whether it is qualified, needs info, needs review, is declined or escalated. The model never sets a status, and a test enforces it.',
      'Flags agent lines that leak pricing or promise a slot.',
      'Supabase is the system of record; HubSpot gets a contact and a deal, qualified callers get a Calendly link for a real slot, and the team gets a Telegram handoff. Bookings flow back through a signed webhook.',
    ],
    role: 'Solo project, built end to end by me (26 commits, no other contributors) with Claude Code as the coding assistant: the qualification rules taken from the case documents, the rule that the model only extracts, and the HubSpot, Calendly and Telegram integrations.',
    stack: ['Node.js', 'Vercel serverless', 'Postgres (Supabase)', 'Gemini', 'Vaani Voice', 'HubSpot API', 'Calendly webhooks', 'Telegram Bot API'],
    result: [
      '90 automated tests, all passing, including the qualification rules run against the case’s sample call transcripts.',
      'Every qualification decision traces back to the studio’s written criteria; a test enforces that a high-value lead is a priority flag and never changes a status.',
      'Conflicts in the source policy are decided and written down in the README instead of hidden.',
      'A real inbound call has been run end to end through the pipeline, on top of the sample-transcript tests.',
    ],
    images: [{ src: '/projects/aangan-architecture.webp', w: 1500, h: 1075, alt: 'Components map: caller, voice agent, backend, database, Gemini, rules, booking, CRM, Telegram, email and dashboard.', caption: 'Architecture: Gemini only reads the call, rules in code decide every lead.' }],
    skills: ['Process design', 'HubSpot', 'Voice AI', 'Gemini', 'Supabase', 'Webhooks'],
    links: [{ label: 'Live app', url: 'https://aangan-agent-nu.vercel.app', primary: true }, { label: 'Code', url: 'https://github.com/sisonpiy-droid/aangan-agent' }],
  },
  {
    id: 'kargo',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    featured: true,
    title: 'Kargo Hiring Dashboard',
    tagline: 'CV screening that is fast, explainable and blind to names.',
    category: 'Hiring tool · AI',
    period: 'Sep 2026',
    stat: 'Blind scoring on a 100-point rubric',
    context: 'MESA case: a founder hiring product managers',
    problem: 'A founder hiring PMs and senior PMs had more CVs than time, and wanted screening that was consistent, explainable and not swayed by names.',
    built: [
      'Name, email and phone are pulled out with plain code and stored separately; the model only ever sees the redacted CV and the rubric.',
      'Each CV is scored 0–10 per criterion on both the PM and senior PM rubrics, with a one-line reason each, validated before saving.',
      'A weighted 0–100 score and an Interview / Reject recommendation from top-N plus a threshold, which the founder can override.',
      'Drafts an interview brief, an invite and a rejection. Nothing is emailed until the founder clicks Send.',
    ],
    role: 'Solo project, built end to end by me (19 commits, no other contributors) with Claude Code as the coding assistant: the redact-first flow, the editable rubric file and the send-only-on-click rule.',
    stack: ['Next.js', 'Postgres (Supabase)', 'Gemini Flash', 'Resend', 'Vercel'],
    result: [
      'Name, email and phone redaction passes on the three sample CVs in the repo.',
      'The rubric is a plain text file the founder can edit, validated to add up to 100% for each role.',
      'By design, nothing is emailed to a candidate until the founder clicks Send.',
    ],
    images: [{ src: '/projects/kargo-hiring.webp', w: 1200, h: 675, alt: 'A candidate scorecard: rubric scores with a one-line reason each, and interview questions to probe.', caption: 'A candidate scorecard with sample data, from the project’s demo video.' }],
    skills: ['Rubric design', 'Privacy by design', 'Next.js', 'Supabase', 'Gemini', 'Resend'],
    links: [{ label: 'Code', url: 'https://github.com/sisonpiy-droid/kargo-hiring', primary: true }],
  },
  {
    id: 'territory-desk',
    featured: true,
    title: 'Territory Desk',
    tagline: 'Upload the applications, get a decision, a reason and a next step for every franchise applicant.',
    category: 'Operations tool · Franchise expansion',
    period: 'Oct 2026',
    stat: '119 random workbooks, hard rules held every time',
    context: 'Operations hackathon, Case 1: franchise partner acquisition, geo-selection and onboarding for a retail brand in Karnataka',
    problem: 'The brand wants many more franchise stores, but the road from a partner’s first application to an open store is slow and leaky, and the expansion team runs it by hand. Applications arrive incomplete or contradictory, several compete for the same territory, and the brand never opens two stores in one pin code.',
    built: [
      'Upload the Applications and Territories workbook: every applicant gets Approve, Waitlist, Hold or Reject, with a one-line reason, a next step and an owner.',
      'The decisions are deterministic and traceable, with no language model anywhere in them. Allocation enforces the hard rules: one store per pin code, no approval on a pin that already has a store, and never more approvals than a territory has slots.',
      'Approved partners get a backward plan from the latest signing date, with an owner and a due date for each step, and a message to the partner in Kannada, Hindi or English.',
      'An “Ask the desk” box answers follow-ups (“Why is APP-007 on hold?”) and takes new facts (“APP-012 has found a ground-floor space”), and the decision changes with them.',
      'An operations view shows the pipeline, where applicants drop out and territory health. A site finder uses live OpenStreetMap data, and every number traces to the uploaded data or to a labelled, editable assumption.',
    ],
    role: 'Hackathon entry, built end to end by me with Claude Code as the coding assistant: the decision rules and hard constraints, the follow-up desk, the operations view and the deployment.',
    stack: ['Plain JavaScript (no framework)', 'One static page built by a small script', 'SheetJS (Excel upload)', 'h3-js (hexagon geography)', 'Vercel serverless function', 'OpenStreetMap', 'jsdom and Playwright tests'],
    result: [
      'The full check passes: 29 answer-key checks on the sample applicants, including four what-if scenarios.',
      '119 random workbooks were decided (527 approvals, 2,701 holds) and the hard rules held in every one.',
      '81 of 81 plain-language question phrasings were answered as expected, and 150 applications are decided quickly.',
      'Live with no login: territory-desk-gamma.vercel.app.',
    ],
    caveat: 'The profit and payback figures use editable placeholder sales and costs, not the brand’s real numbers. They show the size of the decisions, not a forecast.',
    images: [{ src: '/projects/territory-desk.webp', w: 1120, h: 700, alt: 'Where 20 sample applications landed: 8 approved, 3 waitlisted, 8 on hold, 1 rejected; slots filled by territory; and why applications drop out.', caption: 'Decisions, slots and drop-out reasons for the 20 sample applicants, from the project’s own screenshots.' }],
    skills: ['Operations design', 'Rules and constraints', 'Data upload and cleaning', 'Testing', 'JavaScript'],
    links: [{ label: 'Live app', url: 'https://territory-desk-gamma.vercel.app', primary: true }, { label: 'Code', url: 'https://github.com/sisonpiy-droid/territory-desk' }],
  },
  {
    id: 'loyaltap',
    title: 'LoyalTap',
    tagline: 'Loyalty rewards for neighbourhood shops, verified from a photo of the bill.',
    category: 'My startup · Founder & Business Lead',
    period: 'Jul 2024 – Dec 2025',
    stat: '60+ users across 4 pilot businesses',
    problem: 'Offline small businesses lose repeat customers: their POS systems are fragmented and nothing ties a purchase back to a customer, so loyalty programmes are built for big chains only.',
    built: [
      'Ran 25+ discovery conversations with merchants across F&B and retail to validate incentive economics and adoption barriers.',
      'A lightweight loyalty concept: customers photograph their bill, the purchase is verified, and repeat visits earn rewards.',
      'Built lean workflows and reward logic with no-code tools (n8n, Lovable, Hugging Face) instead of heavy engineering.',
      'Evaluated unit economics for SaaS and performance-based monetisation, with freelancers and advisors on feasibility and cost.',
    ],
    result: ['Pilots across 4 businesses with 60+ users, testing repeat-purchase lift.', 'Reward thresholds tuned to around 3% on top of credit card cashback.', 'A clear read on incentives, user behaviour and merchant readiness.'],
    skills: ['0-to-1 execution', 'Customer discovery', 'Unit economics', 'Pricing and incentives', 'n8n', 'Lovable'],
    links: [],
  },
  {
    id: 'jarvis',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    title: 'JARVIS',
    tagline: 'My personal AI chief of staff, running 24/7 for free.',
    category: 'AI agent · Personal ops',
    period: 'Sep – Oct 2026',
    stat: 'Runs 24/7 at zero hosting cost',
    problem: 'Deadlines, announcements and calendar changes on my school’s learning portal were easy to miss, and my priorities lived in too many places.',
    built: [
      'Checks the portal every 5 minutes from a scheduled cloud function (Supabase pg_cron + Edge Function) with an encrypted session, so my laptop can be off.',
      'Sends Telegram alerts for new assignments, announcements and calendar changes.',
      'Grew into a chief of staff: a live daily briefing, priorities and habits, a risk engine that flags work going off track, scoped memory, and a cost log of every model call.',
    ],
    result: ['Running 24/7 at zero hosting cost.', 'About 50 commits over two weeks; I use it every day.'],
    skills: ['Agents', 'Supabase', 'Edge functions and cron', 'TypeScript', 'Telegram bots', 'Gemini'],
    links: [], // the repo is private
  },
  {
    id: 'muse',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    title: 'Muse',
    tagline: 'Create anyone. Talk to anyone. AI personalities that remember you.',
    category: 'Consumer AI product',
    period: 'Sep – Oct 2026',
    stat: '20 personalities that remember you',
    problem: 'AI characters forget you between conversations. Muse is built around relationship continuity: personalities that remember.',
    built: [
      'Built from a product spec in phases: foundation, core experience, conversation and memory.',
      'Twenty starter personalities, with memories that are ranked and recalled in later conversations.',
      'Works with Gemini or Anthropic behind one provider interface.',
      'A no-account solo mode that keeps everything in the browser, while the model key stays on the server.',
    ],
    result: ['Live on Vercel.', 'An end-to-end test plays out the spec’s most important scenario against the real model.', 'About 70 commits.'],
    skills: ['PRDs', 'Next.js', 'Prisma / Postgres', 'Auth', 'LLM memory', 'Testing'],
    links: [{ label: 'Live app', url: 'https://muse-2026.vercel.app' }],
  },
  {
    id: 'reel-match',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    fun: 3, // shows in the Adventure Park, in this order
    title: 'Reel Match',
    tagline: 'Two people, one QR code, one thing you will both watch.',
    category: 'Consumer app',
    period: 'Sep 2026',
    stat: '30-title shortlist, built in a day',
    problem: 'Couples spend longer choosing what to watch than watching it.',
    built: [
      'Each partner sets their mood privately; Claude turns both profiles into one search brief and the app pulls a 30-title shortlist.',
      'Both swipe the same titles independently. A mutual right swipe is a match, with links to where it streams in India.',
      'No match? Claude learns from what was liked and builds a second round. Sessions are saved so it gets better for that couple.',
    ],
    result: ['Built in a day.'],
    skills: ['Product design', 'React', 'Claude', 'TMDB API', 'Supabase'],
    links: [], // the repo is private
  },
  {
    id: 'linkedin-bot',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    title: 'LinkedIn Draft Assistant',
    tagline: 'A note on Telegram becomes a sourced LinkedIn draft in your own voice.',
    category: 'AI workflow',
    period: 'Sep 2026',
    stat: 'Drafts cite news from the last 45 days',
    context: 'MESA case: a founder who wanted to post more',
    problem: 'A founder had ideas worth posting but no time to research and draft them.',
    built: [
      'Send a note to a Telegram bot; Gemini proposes news searches and the bot runs them against Google News from the last ~45 days.',
      'Gemini scores the idea 0–5, and if it is ready, drafts the post in her voice, citing real, dated sources.',
      'Reply to the draft to keep iterating. It never posts on its own.',
    ],
    result: ['Deployed on Vercel as a Telegram webhook.'],
    skills: ['Telegram bots', 'Gemini', 'Google News RSS', 'Serverless'],
    links: [{ label: 'Code', url: 'https://github.com/sisonpiy-droid/mihir-ai-telegram' }],
  },
  {
    id: 'tripsync',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    fun: 4, // shows in the Adventure Park, in this order
    title: 'TripSync',
    tagline: 'Plan together. Decide together. Group trips without the endless group chat.',
    category: 'Consumer web app',
    period: 'Sep 2026',
    stat: 'Working prototype in two days',
    problem: 'Group trips stall in the chat: budgets, dates and dislikes clash, the loudest voice wins, and nobody owns the decision.',
    built: [
      'A coordinator creates the trip and shares one link; each friend privately sets their budget, dates, the kind of place they want, their dislikes and their top priority.',
      'Destinations are scored against every person: budget, dates, dislikes and interests, so each option shows who it fits and why.',
      'Gemini drafts the recommendations, with a rule-based scorer as a fallback, plus a “why not” for the options it rejected.',
      'A “group DNA” summary built only from real counts of what people submitted, a per-person “what would make this work”, then a vote and a final confirm.',
    ],
    result: ['A working prototype, built in two days.', 'Every claim on screen traces back to what someone actually submitted.'],
    skills: ['Product design', 'Group decision UX', 'Next.js', 'TypeScript', 'Supabase', 'Gemini'],
    links: [],
  },
  {
    id: 'situationship-gpt',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    fun: 5, // shows in the Adventure Park, in this order
    title: 'SituationshipGPT',
    tagline: 'The only AI that gives you mixed signals instead of tokens.',
    category: 'Consumer web app',
    period: 'Nov 2026',
    stat: 'A deliberately awful chatbot that fully works',
    problem: 'Every chatbot is eager to help. I wanted to see whether a bot written to be a dramatic Indian situationship could still be fun to talk to, and still behave.',
    built: [
      'A chat with Kiki, an AI who flirts, goes dry, overthinks and replies in six rotating moods. Each message is one fresh Gemini call with the last 16 turns, so she quotes you back and does not repeat herself.',
      'The interface fights you on purpose: the Send button dodges the cursor twice, the label cycles, a typing indicator alternates between typing, deleting and overthinking, and the relationship status runs from Strangers to Divorced.',
      'A Relationship Receipt and a Divorce Certificate you can download as images, with the red flags and an emotional damage meter.',
      'Safety and reliability rules: a heavy-moment rule so she drops the act when a message is serious, a fallback model, a rate limit, and diagnostics that never expose the key. No database and no login; the chat lives in the browser tab.',
    ],
    result: ['Live now, with real Gemini replies.', 'Built to test personality and guardrails in one small product.'],
    skills: ['Prompt design', 'Product personality', 'React', 'Vite', 'Gemini', 'Serverless functions'],
    links: [{ label: 'Live app', url: 'https://situationshipgpt-ten.vercel.app', primary: true }, { label: 'Code', url: 'https://github.com/sisonpiy-droid/situationshipgpt' }],
  },
  {
    id: 'khata-bol',
    title: 'Khata Bol',
    tagline: 'Your shop’s accounts, just a conversation away: a voice-first udhaar ledger for kirana shopkeepers.',
    category: 'Voice app · Livelihoods and small business',
    period: 'Nov 2026',
    stat: '104 automated tests, all passing',
    problem: 'Kirana shopkeepers keep customer credit (udhaar) in their heads or on paper, and chasing payments is awkward and easy to forget.',
    built: [
      'Speak an entry in Hindi, Hinglish or English, hear it read back, say “haan” and it is saved. Nothing is saved without an explicit yes for the entry just read back.',
      'Understanding is deterministic first: number words like “dhai sau” (250), Devanagari and fuzzy names are handled in code. An AI model is only a fallback for phrases it cannot parse, and it never sees balances or touches the database.',
      'The ledger stores integer paise, rows cannot be edited, and mistakes are fixed with a linked reversal. Double taps, two tabs or a network retry save once.',
      'Daily and weekly reports, payment reminders with dates that are never guessed, and a spoken morning briefing.',
    ],
    role: 'Solo project, built end to end by me with Claude Code as the coding assistant: the conversation rules, the ledger design and the voice loop.',
    stack: ['React', 'Node.js', 'SQLite', 'Browser speech recognition', 'Optional Gemini', 'Docker', 'Vercel'],
    result: [
      '104 automated tests cover the ledger, reports, reminders, dates, dialogue, security and the voice loop.',
      'Uncertain means ask: unclear direction, near-identical names and past dates all trigger a question instead of a guess.',
    ],
    caveat: 'Reminders only fire while the app is open; there is no background scheduler, WhatsApp or SMS.',
    skills: ['Voice UX', 'Conversation design', 'Data integrity', 'Hindi / Hinglish NLU', 'Testing'],
    links: [{ label: 'Live app', url: 'https://khata-bol-umber.vercel.app', primary: true }, { label: 'Code', url: 'https://github.com/sisonpiy-droid/khata-bol' }],
  },
  {
    id: 'sprinto-outreach',
    ai: true, // an AI prototype: gets an AI badge, and Live when it has a live link
    title: 'Sprinto Outreach',
    tagline: 'A seven-step cold-outreach pipeline where code decides and the model only reads and writes.',
    category: 'Sales automation · AI agent',
    period: 'Nov 2026',
    stat: 'Every decision logged with its evidence',
    context: 'MESA Case 2: cold outreach for Sprinto',
    problem: 'Cold outreach to compliance software prospects is slow to research, easy to get generic, and hard to defend when a lead is skipped.',
    built: [
      'Scrapes each company politely (cached, robots.txt respected, one request a second), then the model fills named fields such as buyer, certifications and funding stage instead of writing a free-form summary.',
      'An agent loop driven by an Evidence Map qualifies the company. Code, not the model, checks which fields are filled, picks the next page, enforces the fetch limit and decides when to stop.',
      'Finds the person who owns security work, never just anyone with “manager” in the title, then drafts an email with two pain points, each backed by a fact from the company’s own pages.',
      'Drafts go to an outbox by default. A real send needs an explicit flag and is limited to your own address.',
    ],
    role: 'Solo project, built end to end by me with Claude Code as the coding assistant: the Evidence Map, the contact ranking and the send safeguards.',
    stack: ['Python', 'LLM extraction and scoring', 'Hunter.io (optional)', 'Gmail SMTP', 'Vercel'],
    result: [
      'Runs fully offline against cached pages and canned model replies, so it is testable with no network and no cost.',
      'One check per Evidence Map path in the test file; every row in the run log records the evidence, score, chosen contact and flags.',
    ],
    caveat: 'The offline fixtures use fictional companies.',
    skills: ['Agent design', 'Sales qualification', 'Python', 'Safe automation', 'Testing'],
    links: [{ label: 'Live app', url: 'https://sprinto-outreach-theta.vercel.app', primary: true }, { label: 'Code', url: 'https://github.com/sisonpiy-droid/sprinto-outreach' }],
  },
  {
    id: 'soundscape',
    fun: 2, // shows in the Adventure Park, in this order
    title: 'SoundScape',
    tagline: 'A 3D map of 6,291 music genres: hover a node and hear it.',
    category: 'Data visualisation · WebGL',
    period: 'Nov 2026',
    stat: '6,291 genres, 42,735 links, one draw call',
    problem: 'Music genres are usually listed, not shown as a connected space. I wanted to see how metal sits next to classical, and hear it.',
    built: [
      'Plots 6,291 genres as spheres in 3D, positioned by a force-directed layout: genres that share artists pull together, unrelated ones push apart.',
      'Renders all nodes with a single instanced mesh so thousands of spheres cost one draw call, with physical lighting and a bloom pass.',
      'A dual-channel audio engine crossfades 30-second previews as the cursor moves through the graph, with a 120 ms debounce so rapid hovering does not flood the network.',
    ],
    role: 'Solo project, built by me with Claude Code as the coding assistant.',
    stack: ['Three.js (WebGL)', 'JavaScript (ES modules)', 'Web Audio', 'Vercel'],
    result: ['Live on Vercel as a static site, no build step.'],
    skills: ['WebGL', 'Three.js', 'Data visualisation', 'Audio engineering'],
    links: [{ label: 'Live app', url: 'https://sound-gilt.vercel.app', primary: true }, { label: 'Code', url: 'https://github.com/sisonpiy-droid/sound' }],
  },
  {
    id: 'dalalrider',
    fun: 1, // shows in the Adventure Park, in this order
    title: 'DalalRider',
    tagline: 'Motocross meets Dalal Street: ride live NSE and BSE stock charts as 2D physics tracks.',
    category: 'Browser game · Markets',
    period: 'Nov 2026',
    stat: '55+ NSE stocks plus unicorns and famous crashes',
    problem: 'Stock charts are something people stare at. I wanted to make them something you play.',
    built: [
      'Every price chart becomes a track: a rally is a launch ramp, a lower circuit is a cliff. Live NSE and BSE quotes in rupees, with 5-minute intraday candles and 1M to ALL ranges.',
      'A rigid-body physics bike with spring suspension, flips and wheelies, nitro, rupee coins and a streak multiplier.',
      'Tabs for Indian new-age tech companies and for historic crashes like RCOM and Yes Bank, plus shareable cards.',
    ],
    role: 'Solo project, built by me with Claude Code as the coding assistant.',
    stack: ['TypeScript', 'Matter.js', 'HTML5 Canvas', 'Web Audio', 'Vite', 'Vercel'],
    result: ['Live on Vercel, open source on GitHub.'],
    skills: ['Game physics', 'TypeScript', 'Market data', 'Canvas rendering'],
    links: [{ label: 'Play live', url: 'https://stonkrider-india.vercel.app', primary: true }, { label: 'Code', url: 'https://github.com/sisonpiy-droid/dalalrider' }],
  },
];

// The places in the village, like zesiger.net: a handful of buildings, with every project together in one gallery.
export const places = [
  { kind: 'about', label: 'About', sub: 'Headquarters' },
  { kind: 'projects', label: 'Projects', sub: 'Gallery' },
  { kind: 'skills', label: 'Skills', sub: 'Studio' },
  { kind: 'contact', label: 'Contact', sub: 'Pavilion' },
];
