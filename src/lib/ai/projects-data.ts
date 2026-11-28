export type Project = {
    id: string;
    name: string;
    summary: string;
    stack: string[];
    // "live": deployed and usable. "built": finished and in a repo, but not
    // deployed. "completed": finished work that isn't software (research).
    // "concept": not built yet.
    status: "concept" | "built" | "completed" | "live";
    // Where "View project" goes: a detail page under /projects/, or, for a
    // project without one, its own card on the Projects page (/projects#<id>).
    href: string;
    liveHref?: string;
    githubHref?: string;
};

export const PROJECTS: Project[] = [
    {
        id: "sip-and-crunch",
        name: "SIP & CRUNCH",
        summary:
            "A pre-order site for a university team's booth selling wafer desserts and Burmese tea, with scroll-driven 3D product scenes, PromptPay QR payment, and a staff point-of-sale for pickups and walk-ins.",
        stack: ["React", "Vite", "Three.js", "React Three Fiber", "Framer Motion", "Vercel Functions"],
        status: "live",
        href: "/projects#sip-and-crunch",
        liveHref: "https://wafer-burmese-tea.vercel.app",
        githubHref: "https://github.com/akkminn/wafer-burmese-tea",
    },
    {
        id: "smartrsu",
        name: "SmartRSU",
        summary:
            "A student and instructor performance tracker for assignments, exams, submission timeliness, letter grades, and two-way notes, with JWT auth and role-based accounts.",
        stack: ["Java 21", "Spring Boot", "Spring Security", "Vue 3", "TypeScript", "PostgreSQL"],
        status: "built",
        href: "/projects#smartrsu",
        githubHref: "https://github.com/akkminn/smartrsu_performance_tracker",
    },
    {
        id: "synergize",
        name: "SynergiZe",
        summary:
            "A lineup builder for Magic Chess Go Go that shows active synergies live as heroes are dragged onto the board, with saved, shared, and upvoted lineups. Started as a solo Django + React build; a teammate later rewrote the API in Hono.",
        stack: ["React", "TypeScript", "Tailwind CSS", "dnd-kit", "Django", "Hono"],
        status: "built",
        href: "/projects#synergize",
    },
    {
        id: "road-crash-severity-research",
        name: "Road-Crash Severity Research",
        summary:
            "Which Thai road crashes turn fatal? A three-person team study (ICT 324 Data Mining) on 168,768 Ministry of Transport incidents, comparing five model families under four class-imbalance strategies with time-ordered validation and a UK STATS19 replication. The chosen model, LightGBM with class weights, scored once on the held-out 2026 test year: fatal recall 0.660, precision 0.347, ROC-AUC 0.851.",
        stack: ["Python", "scikit-learn", "LightGBM", "XGBoost", "imbalanced-learn", "CRISP-DM"],
        status: "completed",
        href: "/projects#road-crash-severity-research",
        liveHref: "https://kingzenon.github.io/research/",
    },
    {
        id: "ai-job-search-research",
        name: "AI & Job-Search Research",
        summary:
            "A three-person team study (ICT 402 Research Methodology) of how international ICT students' use of generative-AI tools and job platforms relates to their internship and job-search outcomes. Role: the TAM-based survey design (n = 76, 63 valid) and the Python cleaning and analysis pipeline. Finding: AI resume/CV optimisation was the only significant predictor of outcomes (β = .37, p = .020).",
        stack: ["Python", "Survey design (TAM)", "Regression", "Shapiro–Wilk", "VIF", "Cronbach's alpha"],
        status: "completed",
        href: "/projects#ai-job-search-research",
    },
    {
        id: "study-buddy",
        name: "StudyBuddy",
        summary:
            "An AI-powered learning platform that turns uploaded class notes into gamified quizzes and smart flashcards.",
        stack: ["React", "TypeScript", "Firebase", "Google Gemini API", "Tailwind CSS"],
        status: "live",
        href: "/projects/studybuddy",
        liveHref: "https://studybuddy-eight-red.vercel.app",
        githubHref: "https://github.com/akkminn/studybuddy",
    },
    {
        id: "menu-checker",
        name: "MenuChecker",
        summary:
            "A daily restaurant-menu bot for Myanmar restaurants near Rangsit University, delivered over Line.",
        stack: ["Python", "Flask", "Google Gemini API", "Line Messaging API", "Playwright"],
        status: "live",
        href: "/projects/menuchecker",
        githubHref: "https://github.com/akkminn/menu-checker",
    },
    {
        id: "believe",
        name: "BeLIEve",
        summary:
            "A 2D puzzle-platformer made by four Rangsit students for a midterm: four levels of trick traps built from geometric shapes, where only one portal is the real exit.",
        stack: ["Unity", "C#"],
        status: "built",
        href: "/projects#believe",
        githubHref: "https://github.com/akkminn/beLIEve",
    },
    {
        id: "ask-about-me",
        name: "Ask about me",
        summary:
            "This chat widget itself — a streaming AI assistant backed by Google Gemini, embedded across the whole portfolio.",
        stack: ["Next.js API routes", "Vercel AI SDK", "Google Gemini"],
        status: "live",
        href: "/projects",
    },
];
