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

![AllTracker Feature Systems](/assets/projects/alltracker-features.svg)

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

![Architecture Diagram](/assets/projects/alltracker-architecture.svg)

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
## How it started

I was tired of disk analyzers. Every one I tried was one of two things.

The old ones freeze the window while they scan, run on one thread, and look like Windows 98. The new commercial ones are built on Electron, sit at 400MB of RAM doing nothing, write a giant database to your SSD, and send telemetry. A tool that exists to free up space should not eat it.

> "If it's cleaning my disk, it better not leave anything on it."

So I built ByteMap. A fast, private disk space analyzer for Windows and macOS that shows where your space actually went, as a treemap you can click through.

## The 5 rules I set before writing code

| Rule | What it means |
| :--- | :--- |
| **Zero database** | Everything lives in RAM. Close the app and it's gone. |
| **Native Rust** | Scans run on real OS threads. A 1TB NVMe drive takes about 4 seconds. |
| **80ms IPC throttle** | The UI gets ~12 updates a second, so it stays at 60 FPS. |
| **Duplicate funnel** | I never hash every file. Most are dropped before a single byte is read. |
| **Safe by default** | Deletes go to the Recycle Bin. System paths are blocked. |

## Architecture

Three layers. React on top, Rust underneath, Tauri 2 in the middle passing messages.

![ByteMap Architecture](/assets/projects/bytemap-architecture.svg)

### Why Tauri and not Electron
Electron ships a whole Chromium and Node with every app. Tauri uses the webview your OS already has, so the app idles under 40MB. Directory walking and hashing run in compiled Rust, so there are no garbage collection pauses in the middle of a scan.

### Why no database
This was the decision I thought about the most. 

- A saved scan goes stale fast. By Friday half the files from Tuesday have moved. If I act on old data I could tell you to delete something that isn't there anymore.
- Your folder names are private. When you close the app, they should vanish.
- A full index can take 500MB to 2GB. A cleaner shouldn't use the space it's trying to recover.

The only things written to disk are your settings, and an optional tiny baseline file (about 35KB) if you press "Save Baseline Snapshot".

## The scanner

The first version sent one event to the UI per file. Scanning 100,000 files meant 100,000 messages and the window dropped to about 2 FPS. 

Fix was simple. The scan runs on a background thread, folder sizes roll up into their parents as each file is found (so every file's metadata is read once), and progress goes out only every 80ms. A cancel flag is checked on every step, so pressing Cancel stops within milliseconds. A min-heap keeps just the top 100 largest files while walking, so nothing needs sorting at the end.

## Finding duplicates without hashing everything

Hashing 500,000 files would grind your disk. So it's a funnel, and it only runs when you press Find Duplicates.

![Duplicate funnel](/assets/projects/bytemap-duplicates.svg)

1. **Same size.** A file with a unique size can't have a twin. That drops about 95% with zero disk reads.
2. **Same first 4KB.** Read only the start of each survivor. Different start, different file.
3. **Full BLAKE3.** Only now do I read the whole file, in 64KB chunks. BLAKE3 runs at around 3.8 GB/s per core, so it keeps up with an NVMe drive.

## The treemap

Basic treemaps cut rectangles into thin slivers you can't read or click. ByteMap uses the squarified algorithm. It keeps adding items to a row while the tiles stay close to square, then locks the row and starts the next one. Every tile gets a colour from its name, so the same folder always looks the same.

## Safe cleanup

Deleting files is the scary part, so a path goes through four gates before anything happens: resolve symlinks and block \`../\` tricks, make sure it's inside the folder you scanned, check it against a blocklist (Windows, System32, /usr and so on), and re-check the file size on disk to make sure it hasn't changed since the scan. After that it goes to the Recycle Bin, not a permanent delete.

## Technical decisions

- **In-memory only instead of SQLite**: No stale data and nothing left behind. The price is that you re-scan every time you open the app. It's fast enough that I can live with it.
- **Zustand for state**: One store, wiped on exit. Nothing to migrate.
- **Signed auto-updates**: GitHub Actions signs each release with an Ed25519 key. The app checks the signature against the public key in its config and refuses the update if a single byte is off.
- **Time Machine without a database**: A baseline is just folder paths and sizes, around 35KB for 300,000 files. Diff it against a new scan to see where 20GB went overnight.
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
## How it started

Every time I opened someone else's codebase, I did the same thing. Read files one by one until a map formed in my head. It's slow, and when I tried tools that promised to help, they wanted to send my source code to a server, and mixed real references with guesses.

I wanted something in between. A tool that reads a folder on my machine and tells me what's in it, with proof.

> "Don't tell me what you think it does. Show me the line."

That became BuildBuddy. An offline desktop app that scans a local repo into files, symbols, call graphs, API routes, database tables and security findings, and keeps all of it in a local SQLite file.

## What makes it different

- **No AI.** It uses tree-sitter and SQLite. Same files in, same index out, every time.
- **Evidence on everything.** Every edge, route and finding stores the file, the line range and a confidence label: \`confirmed\`, \`static\`, \`inferred\` or \`unknown\`. If I can't point at a line, it doesn't go in the database.
- **Read-only.** It never runs your scripts, never calls npm or git, and can't export inside the folder it's analyzing.
- **Incremental.** Files are hashed with BLAKE3, and only the ones that changed get parsed again.

## How it's built

Three pieces in one app. The important one is \`buildbuddy-core\`, a plain Rust library that does all the analysis and knows nothing about windows or buttons. That's why I could test every part of it alone. The Tauri shell owns the database and runs scans on background threads. The React side only talks to the shell through typed commands, and there's a test that fails if the two sides drift apart.

## What happens when you press Analyze

![BuildBuddy analysis pipeline](/assets/projects/buildbuddy-pipeline.svg)

A few things I'm proud of in here:

- Parsing runs on a worker pool with per-file limits, so one giant generated file can't stall a scan.
- Findings are rebuilt every run. Each detector clears its own category and inserts what it finds now. Your dismissals survive because they're stored as keys in project settings, not on the finding row.
- Cancel works between every stage.

## What it finds

- **Dependencies**: resolves imports including tsconfig aliases, Python dotted imports and go.mod packages. Flags import cycles and packages you declared but never use.
- **APIs and tables**: Express, Next.js, FastAPI and Flask routes, plus the frontend calls that hit them. Tables from \`.sql\` and \`.prisma\` files.
- **Security**: 21 token formats, \`.env\` files git would commit, SQL built from strings, eval, weak hashing, disabled TLS verification. Every finding has its CWE id. Secrets are stored as "Sensitive value redacted", never the value.
- **Offline vulnerability check**: point it at a folder of OSV advisories and it matches your lockfiles. No network.

## The rules I don't break

1. Never run the project's code.
2. Project files are opened read-only.
3. Symlinks that leave the project root are skipped.
4. No secrets on screen or in the database.
5. No network during analysis. The only call the app makes is asking GitHub if there's a newer version of itself.
6. Works without AI.

## Technical decisions

- **SQLite instead of in-memory** (the opposite of ByteMap): a code index is worth keeping between runs, and FTS5 gives me full-text search for free.
- **Tree-sitter instead of regex**: a regex can't tell a function from a comment that looks like one. Right now it covers TypeScript/JavaScript, Python and Go. Go has no call graph yet, and I say that openly in the README.
- **Mermaid for diagrams**: trimmed to the most connected nodes so they stay readable, exportable as .mmd, .svg or .png.
- **Unsigned installers, for now**: releases ship with a SHA256SUMS file. Code signing costs money and I'd rather ship than wait.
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
## How it started

I kept looking at websites and wondering what they were built with. Browser extensions guess. Online tools want a login or send your URL to a database somewhere. I wanted one input box: paste a URL, get the stack, with the evidence for each answer.

> "Never guess a version you can't prove."

That's the one rule StackLens is built around. It checks 191 technologies across 18 categories, shows how confident it is, and shows what it saw that made it say so. If it can't prove a version it says "Version unknown", and doesn't make one up.

## What it doesn't have

No database. No accounts. No Redis. No AI APIs. Scan history lives in your browser tab and is gone when you close it.

## How a scan works

![StackLens scan flow](/assets/projects/stacklens-flow.svg)

1. **Static pass.** Fetch the page with Undici, follow up to 5 redirects by hand, and read headers, meta tags, scripts and stylesheets with Cheerio.
2. **Browser pass, only if needed.** If the page has scripts, an isolated headless Chromium loads it, so I can see the hydrated DOM, CSS variables and \`window\` globals. Pages with no scripts skip this entirely.
3. **Merge and detect.** Signals from both passes are combined and de-duplicated, then every fingerprint is scored against them.

The progress screen streams real events over NDJSON while this runs, with a timer and a Cancel button.

## Detection engine

Each technology is a fingerprint with weighted rules: a header, a cookie name, a script URL, a CSS variable prefix, a DOM selector, a global. Every match adds its weight. A technology only shows up when the score passes its minimum and there's at least one piece of evidence, then it's High, Medium or Low confidence by score.

Some of the choices that keep it honest:

- WordPress does **not** imply PHP. PHP only shows up if a header or a same-origin \`.php\` link says so.
- Tailwind is never guessed from class names like \`flex p-4\`. It needs real \`--tw-*\` variables or a Tailwind stylesheet.
- A weak signal alone isn't enough. Fastly's \`x-served-by\` is worth 45 and its minimum is 70, so it needs a second clue.
- Versions are ranked: an exact version beats a major-only one, and anything that doesn't parse is dropped.

Adding a new technology takes two edits, one in the knowledge base and one fingerprint, and a test fails if they don't match 1 to 1.

## Security: this thing fetches URLs for strangers

A tool that fetches any URL you give it is a perfect SSRF target, so most of the work went here.

- DNS is resolved first and private, internal and reserved IPv4/IPv6 addresses are rejected.
- The connection is **pinned** to the IPs I just validated, so DNS can't change between the check and the fetch (rebinding).
- Every redirect is re-validated.
- Chromium never talks to the site directly. Every request is intercepted and sent through the same checked fetch in Node.
- Limits: 8KB request body, 2048-char URL, 25 scans a minute per client, 4 at once, 25 second timeout, 2.5MB per page.
- Cookie values and auth headers are stripped before anything is inspected. Only cookie names are kept.

## Technical decisions

- **One API route instead of a service**: simpler to run and reason about. The limiter is in memory, so it's per instance, and I'd move it to Redis before running this at scale.
- **Browser step is optional**: Playwright is slow. Skipping it when there are no scripts keeps most scans fast.
- **Fallback instead of failure**: if Chromium crashes, the scan continues on static signals and adds a note. But if it hits a blocked address or a bot challenge, the scan stops. That's a safety decision, not a bug.
- **Next.js 16 + Astryx UI**: custom neutral theme, brand icons from simple-icons.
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
