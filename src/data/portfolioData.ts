export interface ProjectData {
    title: string;
    description: string;
    tech: string[];
    github?: string;
    link?: string;
    category: string;
    iconName: string;
    featured?: boolean;
    tagline?: string;
}

export interface Skill {
    name: string;
    level: "Advanced" | "Intermediate" | "Beginner";
    url?: string;
    company?: string;
}

export interface SkillCategory {
    category: string;
    iconName: string;
    color: string;
    description: string;
    skills: Skill[];
}

export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    tags: string[];
    icon: string;
    iconColor: string;
    content?: string;
    externalLink?: string;
}

export interface Certification {
    title: string;
    link: string;
}

export interface CodingProfileData {
    label: string;
    href: string;
    stats: string;
    desc: string;
    color: string;
    iconName: string;
    featured?: boolean;
}

export const projectsData: ProjectData[] = [
    {
        title: "Orion Ops Console",
        description:
            "A fictional AI operations workspace showing alert triage, agent-assisted debugging, and executive status summaries for platform teams.",
        tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "OpenAI", "Docker", "Redis"],
        github: "https://github.com/example/orion-ops-console",
        link: "https://example.com/orion-ops-console",
        category: "AI Platform",
        iconName: "Rocket",
        featured: true,
        tagline: "Incident intelligence with recruiter-friendly proof panels",
    },
    {
        title: "Atlas Research Copilot",
        description:
            "A multi-step research assistant demo that turns a question into a source list, evidence map, and decision memo for internal teams.",
        tech: ["Next.js", "LangGraph", "OpenAI", "Tavily", "Supabase", "Vercel"],
        github: "https://github.com/example/atlas-research-copilot",
        link: "https://example.com/atlas-research-copilot",
        category: "AI Agent",
        iconName: "Brain",
        featured: true,
        tagline: "Source-aware research pipeline",
    },
    {
        title: "PromptGuard Studio",
        description:
            "Security-focused sandbox for testing prompt injection defenses, policy checks, and response moderation with a visual review queue.",
        tech: ["Python", "Next.js", "OpenAI", "Tailwind CSS", "pytest", "Docker"],
        github: "https://github.com/example/promptguard-studio",
        link: "https://example.com/promptguard-studio",
        category: "AI Security",
        iconName: "Shield",
        featured: true,
        tagline: "Safety workflows for LLM products",
    },
    {
        title: "Northstar Hiring Lens",
        description:
            "A dashboard demo for recruiters that ranks candidate fit signals, portfolio proof, and interview-readiness metrics in one workspace.",
        tech: ["React", "TypeScript", "Node.js", "Prisma", "SQLite", "Charting"],
        github: "https://github.com/example/northstar-hiring-lens",
        link: "https://example.com/northstar-hiring-lens",
        category: "Product Dashboard",
        iconName: "BarChart3",
        featured: true,
        tagline: "Hiring analytics without clutter",
    },
    {
        title: "Vector Search Lab",
        description:
            "A playground for experimenting with embeddings, retrieval tuning, and semantic search quality benchmarks across different document sets.",
        tech: ["Python", "pgvector", "FAISS", "Chroma", "FastAPI", "Streamlit"],
        github: "https://github.com/example/vector-search-lab",
        category: "AI Search",
        iconName: "Database",
        featured: false,
        tagline: "Evaluation-oriented retrieval prototype",
    },
    {
        title: "Cloud Sprint Board",
        description:
            "A delivery management concept that tracks releases, infra health, and project momentum for distributed product teams.",
        tech: ["React", "AWS", "Terraform", "GitHub Actions", "PostgreSQL", "Docker"],
        github: "https://github.com/example/cloud-sprint-board",
        category: "Cloud Delivery",
        iconName: "Cloud",
        featured: false,
        tagline: "Release visibility and execution signal",
    },
];

export const skillCategories: SkillCategory[] = [
    {
        category: "GenAI & LLMs",
        iconName: "Brain",
        color: "indigo",
        description: "Dummy model stack for agentic and assistant-style applications.",
        skills: [
            { name: "GPT-4 class models", level: "Advanced", company: "OpenAI" },
            { name: "Claude family", level: "Advanced", company: "Anthropic" },
            { name: "Gemini family", level: "Intermediate", company: "Google" },
            { name: "Prompt design", level: "Advanced", company: "Technique" },
            { name: "RAG orchestration", level: "Advanced", company: "Technique" },
        ],
    },
    {
        category: "AI Coding",
        iconName: "Code2",
        color: "blue",
        description: "Modern AI-assisted coding workflow tools.",
        skills: [
            { name: "Cursor", level: "Advanced", company: "Cursor" },
            { name: "Codex", level: "Advanced", company: "OpenAI" },
            { name: "Claude Code", level: "Advanced", company: "Anthropic" },
            { name: "GitHub Copilot", level: "Intermediate", company: "GitHub" },
        ],
    },
    {
        category: "Agent Frameworks",
        iconName: "Zap",
        color: "rose",
        description: "Workflow and multi-step orchestration building blocks.",
        skills: [
            { name: "LangChain", level: "Advanced", company: "LangChain" },
            { name: "LangGraph", level: "Advanced", company: "LangChain" },
            { name: "n8n", level: "Intermediate", company: "n8n" },
            { name: "Tool routing", level: "Advanced", company: "Technique" },
        ],
    },
    {
        category: "Cloud & DevOps",
        iconName: "Cloud",
        color: "sky",
        description: "Delivery infrastructure for production-ready systems.",
        skills: [
            { name: "AWS", level: "Advanced", company: "AWS" },
            { name: "Docker", level: "Advanced", company: "Docker" },
            { name: "Terraform", level: "Intermediate", company: "HashiCorp" },
            { name: "GitHub Actions", level: "Advanced", company: "GitHub" },
        ],
    },
    {
        category: "Vector DB",
        iconName: "Database",
        color: "emerald",
        description: "Retrieval, embeddings, and similarity-search storage.",
        skills: [
            { name: "pgvector", level: "Advanced", company: "PostgreSQL" },
            { name: "FAISS", level: "Intermediate", company: "Meta" },
            { name: "Chroma", level: "Intermediate", company: "Chroma" },
            { name: "Embeddings evaluation", level: "Advanced", company: "Technique" },
        ],
    },
    {
        category: "Full-Stack Dev",
        iconName: "Monitor",
        color: "violet",
        description: "UI, backend, data, and API implementation stack.",
        skills: [
            { name: "React", level: "Advanced", company: "Meta" },
            { name: "TypeScript", level: "Advanced", company: "Microsoft" },
            { name: "Node.js", level: "Advanced", company: "OpenJS" },
            { name: "FastAPI", level: "Advanced", company: "Tiangolo" },
            { name: "PostgreSQL", level: "Advanced", company: "PostgreSQL" },
            { name: "Prisma", level: "Intermediate", company: "Prisma" },
        ],
    },
    {
        category: "Infra & Delivery",
        iconName: "Server",
        color: "slate",
        description: "Release, platform, and service operations support.",
        skills: [
            { name: "Redis", level: "Intermediate", company: "Redis" },
            { name: "CI/CD", level: "Advanced", company: "Delivery" },
            { name: "Observability", level: "Intermediate", company: "Technique" },
            { name: "Vercel", level: "Advanced", company: "Vercel" },
        ],
    },
];

export const blogPosts: BlogPost[] = [
    {
        id: "dummy-recruiter-dashboard",
        title: "Designing Recruiter-First Portfolios That Expose Proof Fast",
        excerpt: "A dummy article on reducing recruiter decision time by foregrounding signals like shipped work, role fit, and public evidence.",
        date: "March 22, 2026",
        readTime: "8 min read",
        tags: ["Portfolio Design", "Hiring", "Product Thinking", "UI"],
        icon: "FileText",
        iconColor: "blue",
        content: "Placeholder article body",
    },
    {
        id: "dummy-agent-evals",
        title: "Why Agent Demos Need Evaluation Panels, Not Just Chat Windows",
        excerpt: "A demo post explaining how scorecards, failure states, and source coverage make AI products easier to assess.",
        date: "March 18, 2026",
        readTime: "10 min read",
        tags: ["AI", "LLM", "Evaluation", "Agents", "Product"],
        icon: "Brain",
        iconColor: "indigo",
        content: "Placeholder article body",
    },
    {
        id: "dummy-cloud-ux",
        title: "Cloud UX for Builders: Making Delivery Status Legible",
        excerpt: "A fictional write-up on presenting infrastructure complexity in interfaces that busy teams can actually scan.",
        date: "March 12, 2026",
        readTime: "7 min read",
        tags: ["Cloud", "Dashboard", "Infra", "UX"],
        icon: "Cloud",
        iconColor: "cyan",
        content: "Placeholder article body",
    },
    {
        id: "dummy-rag-patterns",
        title: "RAG Patterns That Make Demo Apps Feel Production-Aware",
        excerpt: "A placeholder article covering source display, retrieval benchmarking, and confidence communication for search assistants.",
        date: "March 4, 2026",
        readTime: "9 min read",
        tags: ["RAG", "AI", "Search", "LLM", "Engineering"],
        icon: "Database",
        iconColor: "green",
        content: "Placeholder article body",
    },
    {
        id: "dummy-weekly-radar",
        title: "Weekly Radar: Agents, Dashboards, and Evidence Density",
        excerpt: "A digest-style placeholder post synthesizing trends in agent UX, recruiter tooling, and decision-support interfaces.",
        date: "February 28, 2026",
        readTime: "6 min read",
        tags: ["Digest", "Agents", "AI", "Product", "Radar"],
        icon: "Globe",
        iconColor: "purple",
        externalLink: "https://example.com/weekly-radar",
    },
    {
        id: "dummy-security-guardrails",
        title: "Guardrails as UX: Showing Safety Without Killing Momentum",
        excerpt: "Dummy content on how to expose moderation, prompt defense, and decision boundaries in a developer-friendly interface.",
        date: "February 19, 2026",
        readTime: "11 min read",
        tags: ["AI Security", "Prompt Injection", "Guardrails", "UX"],
        icon: "Shield",
        iconColor: "red",
        content: "Placeholder article body",
    },
];

export const certifications: Certification[] = [
    { title: "Demo AWS Foundations Certificate", link: "https://example.com/certs/aws-foundations" },
    { title: "Demo Applied AI Practitioner", link: "https://example.com/certs/applied-ai" },
    { title: "Demo Product Analytics Specialist", link: "https://example.com/certs/product-analytics" },
    { title: "Demo Prompt Safety Professional", link: "https://example.com/certs/prompt-safety" },
    { title: "Demo Cloud Delivery Associate", link: "https://example.com/certs/cloud-delivery" },
    { title: "Demo SQL and Data Modeling", link: "https://example.com/certs/sql-modeling" },
];

export const codingProfilesData: CodingProfileData[] = [
    {
        label: "LeetCode",
        href: "https://leetcode.com/u/test/",
        stats: "2300+ • Demo Guardian",
        desc: "Placeholder competitive-programming signal showing advanced problem-solving ability.",
        color: "orange",
        iconName: "leetcode-img",
        featured: true,
    },
    {
        label: "CodeChef",
        href: "https://www.codechef.com/users/test",
        stats: "4★ • 1800+",
        desc: "Dummy contest profile used to keep the recruiter dashboard visually complete.",
        color: "blue",
        iconName: "codechef-img",
        featured: true,
    },
    {
        label: "LeetCode Streak",
        href: "https://leetcode.com/u/test/",
        stats: "850 problems solved",
        desc: "Daily repetition and interview practice represented with placeholder data.",
        color: "cyan",
        iconName: "Activity",
    },
    {
        label: "Codeforces",
        href: "https://codeforces.com/profile/test",
        stats: "Active",
        desc: "Fast-turnaround contest signal for the control room layout.",
        color: "rose",
        iconName: "Globe",
    },
];
