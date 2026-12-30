Sai Srinivas Chintapenta | Personal Portfolio

<p align="center">
  <strong>Software Engineering • Data Engineering • Artificial Intelligence • Analytics</strong>
</p><p align="center">
  <a href="https://letmebesai.github.io/Personal-Portfolio/">
    <img src="https://img.shields.io/badge/Portfolio-Visit%20Website-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Portfolio"/>
  </a>
  <a href="https://github.com/letmebesai">
    <img src="https://img.shields.io/badge/GitHub-letmebesai-181717?style=for-the-badge&logo=github" alt="GitHub"/>
  </a>
</p><p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white"/>
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white"/>
  <img src="https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white"/>
</p>---

Overview

A modern, responsive, and performance-oriented personal portfolio built using Next.js, TypeScript, and Tailwind CSS.

This portfolio serves as a central platform for showcasing my professional experience, technical projects, research publications, engineering skills, and continuous learning journey.

Beyond presenting my work, this repository demonstrates my approach to frontend architecture, maintainable code, automated testing, continuous integration, and production deployment.

Live website: "letmebesai.github.io/Personal-Portfolio" (https://letmebesai.github.io/Personal-Portfolio/)

About Me

I am a Data Analyst and engineering graduate with a strong interest in software engineering, data engineering, artificial intelligence, and scalable technology solutions.

My technical interests include:

- Software Engineering and Backend Development
- Data Engineering and Analytics
- Artificial Intelligence and Machine Learning
- Cloud Computing and Distributed Systems
- Data Structures and Algorithms
- Research and Applied Engineering

I am passionate about solving complex problems, building practical technology solutions, and continuously expanding my engineering expertise.

Key Features

Feature| Description
Responsive Design| Adaptive layouts across desktop, tablet, and mobile devices
Theme Management| Interactive light and dark mode
Project Showcase| Filterable projects with dedicated case study pages
GitHub Integration| Public GitHub statistics with client-side caching
Professional Timeline| Academic and professional experience
Research Publications| Dedicated presentation of research contributions
Technical Notes| MDX-powered technical documentation and notes
Resume Access| Direct access to the latest professional resume
Contact Interface| Email-based communication without server-side data storage
SEO Architecture| Static pages, indexable case studies, and sitemap generation
Automated Testing| Unit and browser-based testing
CI/CD| Automated validation and deployment through GitHub Actions

Technology Stack

Category| Technologies
Framework| Next.js — App Router
Language| TypeScript — Strict Mode
UI Library| React
Styling| Tailwind CSS
UI Components| Radix UI Slot, Class Variance Authority
Content Management| TypeScript, MDX
Browser Testing| Playwright
Code Quality| ESLint, Prettier, TypeScript
Runtime| Node.js 24
Package Management| npm
CI/CD| GitHub Actions
Hosting| GitHub Pages
Alternative Hosting| Vercel
Version Control| Git and GitHub

System Architecture

flowchart TD
    A[Portfolio Source Code] --> B[Next.js App Router]
    C[Centralised Content - data.ts] --> B
    D[MDX Technical Notes] --> B
    B --> E[Static HTML Export]
    B --> F[Interactive Client Components]
    F --> G[GitHub Public API]
    F --> H[Theme and Navigation]
    F --> I[Project Filtering]
    F --> J[Email Client]
    E --> K[GitHub Actions]
    K --> L[GitHub Pages]
    E --> M[Vercel]

The application follows a static-first architecture, separating content and page generation from client-side interactive functionality.

Architectural Principles

- Static-first rendering: Generates static HTML without requiring a persistent backend server.
- Type safety: Uses strict TypeScript for maintainability and compile-time validation.
- Separation of concerns: Centralises portfolio content independently of interactive UI components.
- Modular design: Organises reusable components and page-specific functionality.
- Minimal infrastructure: Requires no database, authentication service, or application secrets.
- Deployment portability: Supports GitHub Pages and Vercel.

Repository Structure

Personal-Portfolio/
│
├── .github/
│   └── workflows/          # CI/CD workflows
│
├── app/
│   ├── data.ts             # Centralised portfolio content
│   ├── page.tsx            # Main portfolio page
│   └── notes/
│       └── page.mdx        # Technical notes
│
├── components/
│   └── client.tsx          # Interactive client components
│
├── public/
│   └── resume.pdf          # Professional resume
│
├── tests/                  # Automated tests
├── art.mjs                 # Visual asset generation
├── .env.example            # Environment configuration template
├── vercel.json             # Vercel configuration
├── package.json            # Dependencies and scripts
└── README.md               # Repository documentation

Selected repository structure highlighting the principal application files.

Getting Started

Prerequisites

Ensure the following tools are installed:

- Node.js 24
- npm
- Git

1. Clone the Repository

git clone https://github.com/letmebesai/Personal-Portfolio.git
cd Personal-Portfolio

2. Install Dependencies

npm ci

3. Configure Environment Variables

Create a ".env.local" file using ".env.example" as the reference.

NEXT_PUBLIC_BASE_PATH=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_ANALYTICS=0

4. Start the Development Server

npm run dev

Open "http://localhost:3000" (http://localhost:3000) in your browser.

Development Commands

Command| Purpose
"npm ci"| Install locked dependencies
"npm run dev"| Start the development server
"npm run lint"| Perform linting checks
"npm run typecheck"| Validate TypeScript types
"npm test"| Execute automated tests
"npm run build"| Generate the production build
"npm run e2e"| Execute end-to-end browser tests
"node art.mjs"| Regenerate visual assets

Code Formatting

npx prettier --write app components tests

Production Validation

Before submitting changes, execute:

npm run lint
npm run typecheck
npm test
npm run build

Testing Strategy

The repository incorporates automated validation to maintain application reliability and prevent regressions.

Static Analysis

- ESLint checks
- Strict TypeScript validation
- Production build verification

Automated Testing

- Application-level tests
- End-to-end browser tests using Playwright
- Static deployment validation

Install the browser dependencies:

npx playwright install --with-deps chromium

Build the application with the GitHub Pages base path:

NEXT_PUBLIC_BASE_PATH=/Personal-Portfolio npm run build

Execute browser tests:

npm run e2e

The browser test server serves only the generated "out" directory through a local loopback interface.

CI/CD Pipeline

flowchart LR
    A[Code Commit] --> B[GitHub Actions]
    B --> C[Install Dependencies]
    C --> D[Lint and Type Check]
    D --> E[Automated Tests]
    E --> F[Production Build]
    F --> G[Static Export]
    G --> H[GitHub Pages]

GitHub Actions automates repository validation and production deployment.

Pull requests undergo validation, while successful pushes to the "main" branch trigger the publishing workflow.

This approach promotes consistent builds, repeatable deployments, and early detection of integration issues.

Deployment

GitHub Pages

GitHub Pages is the primary hosting platform for this portfolio.

Production configuration:

NEXT_PUBLIC_BASE_PATH=/Personal-Portfolio
NEXT_PUBLIC_SITE_URL=https://letmebesai.github.io/Personal-Portfolio
NEXT_PUBLIC_ANALYTICS=0

Deployment requirements:

1. Set the GitHub Pages source to GitHub Actions.
2. Ensure the base path matches the repository name.
3. Push validated changes to the "main" branch.
4. Allow the deployment workflow to publish the generated "out" directory.

Vercel

The application also supports deployment through Vercel.

1. Import the GitHub repository into Vercel.
2. Retain the default Next.js framework configuration.
3. Configure the environment variables.
4. Enable preview deployments for pull requests.
5. Configure a verified custom domain if required.

NEXT_PUBLIC_BASE_PATH=
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_ANALYTICS=1

Enable Vercel Web Analytics before setting the analytics flag.

Security headers for Vercel deployments are managed through "vercel.json".

Content Management

Portfolio content can be maintained without modifying the core application architecture.

Content| File
Projects and case studies| "app/data.ts"
Technical skills| "app/data.ts"
Professional timeline| "app/page.tsx"
Research publications| "app/page.tsx"
Technical notes| "app/notes/page.mdx"
Resume| "public/resume.pdf"
Visual assets| "art.mjs"

Each project slug generates a dedicated, indexable case study and corresponding sitemap entry.

Performance and SEO

The application is designed around the following principles:

- Static HTML generation
- Minimal server-side infrastructure
- Indexable project case studies
- Sitemap generation
- Responsive layouts
- Cached GitHub statistics
- Selective client-side interactivity
- Canonical URL configuration

These architectural choices support discoverability, maintainability, and efficient content delivery.

Security and Privacy

The portfolio follows a minimal-data architecture.

- No database or application secrets are required.
- No contact form submissions are stored or transmitted by the website.
- Contact requests are handed off to the visitor's email application.
- GitHub integration uses public information.
- GitHub activity is cached locally for one hour.
- Private documents are excluded from the public directory.
- HTTPS and hosting-level security controls are managed by the deployment provider.

If GitHub statistics are unavailable, the application gracefully falls back to the GitHub profile link.

Engineering Practices

This project emphasises:

- Clean and maintainable code
- Strict type safety
- Component-based architecture
- Separation of concerns
- Automated quality assurance
- Continuous integration and deployment
- Privacy-conscious application design
- Infrastructure simplicity
- Technical documentation

Future Roadmap

- [ ] Expand technical project case studies
- [ ] Publish additional engineering articles
- [ ] Extend automated test coverage
- [ ] Conduct accessibility audits
- [ ] Introduce performance regression monitoring
- [ ] Expand research and publication documentation
- [ ] Continuously improve user experience

Author

Sai Srinivas Chintapenta

Data Analyst | Engineering Graduate | Software, Data & AI Enthusiast

- Portfolio: "Visit Website" (https://letmebesai.github.io/Personal-Portfolio/)
- GitHub: "@letmebesai" (https://github.com/letmebesai)
- Resume: "View Resume" (https://letmebesai.github.io/Personal-Portfolio/resume.pdf)

Feedback

Feedback, suggestions, and technical discussions are welcome.

If you find this repository useful or interesting, consider giving it a star.

---

<p align="center">
  <strong>Learn continuously. Engineer thoughtfully. Build with purpose.</strong>
</p><p align="center">
  Designed and developed by <a href="https://github.com/letmebesai">Sai Srinivas Chintapenta</a>
</p><p align="center">
  <img src="https://img.shields.io/github/last-commit/letmebesai/Personal-Portfolio?style=flat-square"/>
  <img src="https://img.shields.io/github/stars/letmebesai/Personal-Portfolio?style=flat-square"/>
  <img src="https://img.shields.io/github/forks/letmebesai/Personal-Portfolio?style=flat-square"/>
  <img src="https://img.shields.io/github/repo-size/letmebesai/Personal-Portfolio?style=flat-square"/>
</p>