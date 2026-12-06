export type ProjectData = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  techStack: string[];
  liveLink?: string;
  githubLink?: string;
  accentColor: string;
  content: string; // Markdown string
  isUnderConstruction?: boolean;
};

export const projects: ProjectData[] = [
  {
    id: "alltracker",
    slug: "alltracker",
    title: "AllTracker",
    tagline: "Productivity & study control system",
    category: "Full-Stack SaaS",
    techStack: ['TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'CSS', 'AI API', 'Vercel', 'Better-Auth'],
    liveLink: "https://www.alltracker.online/",
    githubLink: "https://github.com/ankitpandey1900/AllTracker",
    accentColor: "from-blue-500 to-purple-500",
    content: `
## How it started

On 13 January 2026, I started building a small project called Study Tracker. 

V1 was literally HTML, CSS and JavaScript + localStorage. I made it for myself to track study hours, DSA, projects, topics and streaks. That was basically it.

## The 7 Core Systems

I didn't plan for it to become this big when I started. I just kept building whatever I felt was missing. 
Eventually, the app evolved into 7 massive core systems:

![AllTracker Feature Systems](/assets/projects/alltracker-features.jpg)

### 1. Timer & Deep Work
> "I wanted a proper focus timer, so I built one."

It started here. A simple focus timer, project selection, and topic tags so you know exactly where your hours are going. Deep work made simple and effective.

### 2. Integrity Engine (Anti-Cheat)
> "Built-in integrity you can trust."

Because we have leaderboards, people might try to cheat. The integrity engine and offline state saving ensure that the hours logged are legitimate.

### 3. Gamification & Progression
> "That small dopamine hit when you see your hours go up. Kind of like… you can actually flex your hard work."

To fix my own inconsistency, I added ranks (from Novice to Grandmaster), daily streaks, badges, milestones, and leaderboard medals. It’s a gamified journey that keeps you going.

### 4. Social & Community
> "I wanted to see what other people were doing."

I added **The World Stage** (global leaderboards), a live Global Feed, and a Like & Comment system. When you finish a session, it automatically posts it. We learn together and grow together.

### 5. Analytics & Visualizations
> "Data that helps you improve."

Then came the heavy data stuff. Study Trends (Line Charts), Subject Focus (Radar Charts), GitHub-Style Heatmaps, and 30+ Day time filters.

### 6. AI Intelligence (Maamu)
> "An AI coach that understands you."

I integrated the Gemini API to build an aggressive coaching persona. Maamu looks at your last 30+ days of data context and tells you exactly where you're slacking.

### 7. Admin Center
> "Powerful tools for admins."

Global platform metrics, user data management, automated cron jobs, and re-engagement emails to bring people back to the grind.

---

Somewhere along the way, Study Tracker became AllTracker.

### The Stack Evolution

| Phase | Architecture |
| :--- | :--- |
| **V1 (The MVP)** | \`HTML\` \`CSS\` \`JavaScript\` \`localStorage\` |
| **V4 (The Scale)** | \`TypeScript\` \`Vite\` \`Tailwind\` \`PostgreSQL\` \`Supabase\` \`Vercel\` \`Gemini\` \`Better Auth\` |

I honestly didn't plan for it to become this big when I started. I just kept building whatever I felt was missing. 

---

## Why I actually built it

I built this for myself… and then I stopped using it. 

I made the first version of **#AllTracker** in one day. Used AI heavily to ship it fast. Reason was simple — I was inconsistent. I didn’t even know how much I actually studied in a day. So I built something to track it. Used it for some time… then left it. Same thing had already happened with my previous project **#LakshyaPro**.

At that point I realized — the problem is not the app. It’s consistency.

After a month, I came back to it with a different mindset. Not “what I want” but “why would anyone keep using this daily?” Because honestly, most productivity tools fail after 2–3 days. 

So I added things which I knew people won’t ignore:
- Live competition
- Leaderboards (college-wise)
- Data insights
- That small dopamine hit when you see your hours go up. Kind of like… you can actually flex your hard work.

Now some of my friends are using it daily. Tracking, competing, trying to improve. It’s still early, but this feels different. 

I’m keeping this open source. Will keep building it in public (with a lot of AI, because speed matters). 

---

## Architecture Overview

If someone asks, "Why didn't you just use React?", this is why. 

AllTracker is built using a **"Vanilla TypeScript"** architecture. This means no heavy frameworks like React, Vue, or Angular. Instead, we use raw JavaScript (TypeScript) to directly talk to the browser (the DOM). This makes the app incredibly fast, lightweight, and gives us total control over the animations and design.

![Architecture Diagram](/assets/projects/alltracker-architecture.jpg)

### The 3 Main Layers
1. **Frontend**: Built with HTML, CSS, and TypeScript. We use **Vite** to bundle it into one blazing fast package. We inject raw HTML strings via \`.ui.ts\` files and bind logic manually via \`document.getElementById()\`.
2. **Backend API**: We use **Vercel Serverless Functions**. Instead of paying for a 24/7 server, Vercel spins up tiny temporary functions only when a user requests data. It scales instantly and is incredibly cheap.
3. **Database**: We use **Supabase** (PostgreSQL) because we needed complex relationships (like Leaderboards sorting by total study hours). Firebase is very bad at complex sorting.

---

## The Offline-First Sync Engine

One of the coolest parts is the \`data-bridge.ts\` system. When you study, you don't want to lose your data if your internet drops. 

1. **Local Storage:** Every time a timer ticks or a task is checked, it saves immediately to the browser's \`localStorage\` or \`IndexedDB\`.
2. **The Bridge:** Every 5 seconds, it silently checks if there are new offline changes and pushes them to Supabase permanently.
3. **Conflict Resolution:** If you have the app open on your phone and laptop simultaneously, it uses timestamps to figure out which device has the "latest" truth.

---

## Technical Decisions (ADR)

- **Vanilla TypeScript instead of React**: The app is insanely fast and lightweight. No virtual DOM overhead means the app runs at 60 FPS even on slow devices. But developers have to manually manage DOM updates instead of relying on "useState".
- **CSS Variables instead of Tailwind**: We wanted to offer multiple user themes (Obsidian Glass, Tactical Navy, etc.). We wrote custom CSS relying heavily on CSS Variables (\`var(--primary)\`). Changing a theme simply swaps the root variables for instant switching with zero JS overhead.
- **Switching from Groq to Gemini API**: Initially, I used Groq and had users bring their own API keys (storing them locally on the frontend). But I wanted better quality answers for the "Maamu" AI coach. I switched to the Gemini API because its generous free tier let me run it natively for everyone while massively improving the intelligence of the briefings.
`
  },
  {
    id: "tallymate",
    slug: "tallymate",
    title: "Tallymate",
    tagline: "Personal finance center",
    category: "Full-Stack Finance Tool",
    techStack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Better Auth', 'shadcn/ui'],
    liveLink: "https://tallymate.alltracker.online/",
    githubLink: "https://github.com/ankitpandey1900/tallymate",
    accentColor: "from-white to-gray-500",
    isUnderConstruction: true,
    content: `
## Overview

Tallymate is a sleek mix of a personal finance manager and a Splitwise clone, built with an Apple-inspired minimal design. It allows users to track budgets, split bills with friends, and visualize where their money goes—without the clutter of traditional finance apps.

### How it Started

I got tired of bloated financial apps that looked like Excel spreadsheets from 2010. I wanted something that felt as smooth as an iOS app but ran perfectly on the web. I also wanted to integrate bill-splitting directly into a personal expense tracker.

### Technical Challenges

1. Designing complex relational database schemas in Prisma to handle multi-party bill splits elegantly.
2. Creating highly interactive and performant data visualizations for budget tracking.
3. Maintaining an ultra-minimalist 'Apple-like' design while displaying dense financial data.

### Development Phases

**Phase 1: Database Architecture**  
Designing the Prisma schema to perfectly balance personal expenses with shared group expenses.

**Phase 2: The Core UI**  
Building the main dashboards and entry forms using shadcn/ui and Tailwind.

**Phase 3: Complex Features**  
Implementing the bill splitting logic and the visualizations for budget tracking.
`
  },
  {
    id: "ipwala",
    slug: "ipwala",
    title: "IPWala",
    tagline: "DNS & network toolkit",
    category: "Developer Tool",
    techStack: ['Next.js', 'TS', 'Tailwind'],
    liveLink: "https://ipwala.vercel.app/",
    githubLink: "https://github.com/ankitpandey1900/ipwala",
    accentColor: "from-blue-400 to-cyan-500",
    isUnderConstruction: true,
    content: `
## Overview

IPWala is a modern DNS and network analysis toolkit with a sleek, terminal-first interface. It's designed to give developers rapid insights into network configurations and IP details.

### How it Started

As a developer, I frequently found myself running multiple terminal commands just to check DNS records or IP details. I wanted to build a single, blazing-fast web tool that provided all this information instantly in a sleek, hacker-friendly UI.

### Technical Challenges

1. Integrating various network APIs to fetch accurate global DNS and IP data.
2. Designing a 'terminal-like' UI that was still accessible and easy to use on mobile.
3. Optimizing load times to ensure the tool felt as fast as a native CLI command.

### Development Phases

**Phase 1: Prototyping**  
Setting up basic API routes to fetch IP and DNS data and returning it cleanly.

**Phase 2: Interface Design**  
Building the terminal-inspired UI with Next.js and Tailwind CSS.

**Phase 3: Production**  
Optimizing edge functions for ultra-fast global response times.
`
  },
  {
    id: "bytemap",
    slug: "bytemap",
    title: "ByteMap",
    tagline: "Desktop disk space visualizer",
    category: "Desktop App",
    techStack: ['Tauri 2','Rust','React 19','Vite','Tailwind'],
    liveLink: "https://bytemap.alltracker.online/",
    githubLink: "https://github.com/ankitpandey1900/ByteMap",
    accentColor: "from-amber-400 to-orange-500",
    content: `
## Overview

ByteMap is a fast, private disk space analyzer for Windows and macOS. It shows where your disk space actually went using an interactive treemap.

### Highlights

- Native-speed scanning written in Rust
- Interactive, animated treemap
- Zero database, zero telemetry, 100% offline
`
  },
  {
    id: "buildbuddy",
    slug: "buildbuddy",
    title: "BuildBuddy",
    tagline: "Know a codebase before you change it",
    category: "Desktop App",
    techStack: ['Rust','Tauri 2','React 18','Vite','SQLite'],
    liveLink: "https://buildbuddy-website.vercel.app/",
    githubLink: "https://github.com/ankitpandey1900/BuildBuddy",
    accentColor: "from-indigo-400 to-blue-500",
    content: `
## Overview

BuildBuddy is an offline desktop tool for codebase mapping and static analysis. It scans a local repository into files, symbols, call graphs, API routes, database tables and static findings, all stored in a local SQLite database.

### Highlights

- Runs on Windows, macOS and Linux
- Zero telemetry, fully offline
`
  },
  {
    id: "stacklens",
    slug: "stacklens",
    title: "StackLens",
    tagline: "Website technology detector",
    category: "Developer Tool",
    techStack: ['Next.js','TypeScript','Playwright','Cheerio'],
    githubLink: "https://github.com/ankitpandey1900/StackLens",
    accentColor: "from-zinc-300 to-zinc-500",
    content: `
## Overview

Give StackLens any public URL and it detects the technologies behind the site, with versions, confidence levels and evidence. It has no database, no login and no external AI APIs. Results live only in your browser session.

### How it works

- Reads HTTP headers and HTML, then inspects linked CSS and JS bundles
- Launches an isolated Playwright Chromium for script-heavy pages
- Checks 191 rules across 18 categories, and never guesses a version it cannot prove
- Blocks private and internal addresses before scanning
`
  },
  {
    id: "bankniti",
    slug: "bankniti",
    title: "BankNiti",
    tagline: "Financial utilities for India",
    category: "Fintech Tool",
    techStack: ['Next.js 16','Tailwind 4','Recharts'],
    liveLink: "https://bankniti.vercel.app",
    githubLink: "https://github.com/ankitpandey1900/bankniti",
    accentColor: "from-emerald-400 to-teal-500",
    content: `
## Overview

BankNiti is a financial utilities platform for India with fast IFSC, MICR and SWIFT lookups and dynamic financial calculators.
`
  },
  {
    id: "banaras-mehfil",
    slug: "banaras-mehfil",
    title: "Banaras Mehfil",
    tagline: "An evening at a Banaras ghat, as a music player",
    category: "Creative Web",
    techStack: ['Next.js','TypeScript'],
    liveLink: "https://banaras-mehfil.vercel.app",
    githubLink: "https://github.com/ankitpandey1900/banaras_mehfil",
    accentColor: "from-orange-400 to-rose-500",
    content: `
## Overview

Banaras Mehfil is an immersive digital music experience inspired by sitting at a Banaras ghat during an evening of live music. Instead of a generic music UI, the design brings the atmosphere and warmth of the ghats into the experience.

### Highlights

- Glassmorphic capsule player
- Ambient floating diyas
- Devanagari notes
`
  }
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}
