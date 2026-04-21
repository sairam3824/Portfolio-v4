import { useEffect, type ReactNode } from "react";
import {
    Activity,
    ArrowRight,
    ArrowUpRight,
    Award,
    BarChart3,
    Brain,
    BriefcaseBusiness,
    CheckCircle2,
    Cloud,
    Code2,
    Compass,
    Cpu,
    Database,
    ExternalLink,
    FileText,
    FolderKanban,
    Github,
    Globe,
    Layers3,
    LineChart,
    Linkedin,
    Mail,
    Monitor,
    PenTool,
    Rocket,
    Server,
    Shield,
    Sparkles,
    Target,
    Trophy,
    UserRoundSearch,
    Zap,
    type LucideIcon,
} from "lucide-react";
import {
    BrowserRouter as Router,
    Link,
    NavLink,
    Navigate,
    Outlet,
    Route,
    Routes,
    useLocation,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Seo from "@/shared/Seo";
import NotFoundPage from "@/NotFoundPage";
import ChatWidget from "@/components/ChatWidget";
import PrivacyPage from "@/legal/PrivacyPage";
import TermsPage from "@/legal/TermsPage";
import { profileDetails } from "@/data/siteMetadata";
import {
    blogPosts,
    certifications,
    codingProfilesData,
    projectsData,
    skillCategories,
    type BlogPost,
    type ProjectData,
    type SkillCategory,
} from "@/data/portfolioData";

const navItems = [
    { to: "/", label: "Overview" },
    { to: "/projects", label: "Projects" },
    { to: "/skills", label: "Skills" },
    { to: "/writing", label: "Writing" },
    { to: "/contact", label: "Contact" },
] as const;

const leetCodeProfile = codingProfilesData.find((item) => item.label === "LeetCode");
const streakProfile = codingProfilesData.find((item) => item.label === "LeetCode Streak");
const codeChefProfile = codingProfilesData.find((item) => item.label === "CodeChef");

const liveProjects = projectsData.filter((project) => Boolean(project.link));
const featuredProjects = projectsData.filter((project) => project.featured);
const totalSkills = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);
const advancedSkills = skillCategories.reduce(
    (sum, category) => sum + category.skills.filter((skill) => skill.level === "Advanced").length,
    0,
);
const intermediateSkills = skillCategories.reduce(
    (sum, category) => sum + category.skills.filter((skill) => skill.level === "Intermediate").length,
    0,
);
const uniqueTechnologies = new Set(projectsData.flatMap((project) => project.tech)).size;
const uniqueProjectCategories = new Set(projectsData.map((project) => project.category)).size;
const uniqueTagCount = new Set(blogPosts.flatMap((post) => post.tags)).size;

const topTags = Array.from(
    blogPosts
        .flatMap((post) => post.tags)
        .reduce<Map<string, number>>((map, tag) => {
            map.set(tag, (map.get(tag) ?? 0) + 1);
            return map;
        }, new Map()),
)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

const overviewMetrics = [
    {
        label: "Shipped Projects",
        value: `${projectsData.length}+`,
        detail: `${liveProjects.length} live demos recruiters can click today`,
        icon: Rocket,
    },
    {
        label: "Skill Signals",
        value: `${totalSkills}+`,
        detail: `${advancedSkills} marked advanced across AI, cloud, and delivery`,
        icon: Layers3,
    },
    {
        label: "Writing Library",
        value: `${blogPosts.length}+`,
        detail: `${uniqueTagCount} recurring topics across AI, infra, and coding`,
        icon: PenTool,
    },
    {
        label: "Certifications",
        value: `${certifications.length}`,
        detail: "Oracle, AWS, IBM, Azure, and database credentials",
        icon: Award,
    },
    {
        label: "Problem Solving",
        value: streakProfile?.stats.replace(" problems solved", "") ?? "1000+",
        detail: leetCodeProfile?.stats ?? "Guardian-level algorithm practice",
        icon: Trophy,
    },
    {
        label: "Stack Breadth",
        value: `${uniqueTechnologies}+`,
        detail: `${uniqueProjectCategories} project categories represented`,
        icon: Cpu,
    },
] as const;

const recruiterLanes = [
    {
        title: "AI Delivery",
        stat: `${featuredProjects.filter((project) => project.category.includes("AI")).length}+ featured builds`,
        detail: "Multi-agent systems, RAG products, and production-grade applied AI.",
        icon: Brain,
    },
    {
        title: "Execution Proof",
        stat: `${liveProjects.length} live deployments`,
        detail: "Not just concepts: deployed apps, demos, and public repositories.",
        icon: CheckCircle2,
    },
    {
        title: "Technical Range",
        stat: `${skillCategories.length} skill clusters`,
        detail: "Frontend, backend, cloud, vector search, infra, and coding systems.",
        icon: Compass,
    },
    {
        title: "External Validation",
        stat: `${certifications.length} certs + contest signals`,
        detail: "Competitive programming, writing output, and cloud/AI credentials.",
        icon: Shield,
    },
] as const;

const capabilityHighlights = [
    {
        title: "Recruiter Readout",
        value: "Shortlist-ready",
        detail: "Clear proof across shipped AI products, code depth, public writing, and certification breadth.",
        icon: UserRoundSearch,
    },
    {
        title: "Role Fit",
        value: "GenAI / ML / SWE",
        detail: "Strong fit for product-minded AI engineering and full-stack execution roles.",
        icon: BriefcaseBusiness,
    },
    {
        title: "Availability",
        value: profileDetails.availability,
        detail: "Portfolio copy and contact CTAs are tuned for recruiter review speed.",
        icon: Sparkles,
    },
] as const;

const skillSnapshots = skillCategories.map((category) => ({
    ...category,
    advancedCount: category.skills.filter((skill) => skill.level === "Advanced").length,
    intermediateCount: category.skills.filter((skill) => skill.level === "Intermediate").length,
}));

const pageAliases = [
    { from: "/blogs", to: "/writing" },
    { from: "/about", to: "/" },
    { from: "/certifications", to: "/skills" },
] as const;

const resumeRequestHref = `mailto:${profileDetails.email}?subject=Resume%20Request`;

const iconMap: Record<string, LucideIcon> = {
    Brain,
    Code2,
    Zap,
    Cloud,
    Database,
    Monitor,
    Server,
    Activity,
    Trophy,
    Target,
    Globe,
    FileText,
    Shield,
    Rocket,
};

const codingIconMap: Record<string, ReactNode> = {
    "leetcode-img": <img src="/LeetCode_logo_rvs.webp" alt="LeetCode" className="h-5 w-5 object-contain" loading="lazy" />,
    "codechef-img": <img src="/codechef.webp" alt="CodeChef" className="h-5 w-5 object-cover" loading="lazy" />,
    Activity: <Activity className="h-5 w-5" />,
    Target: <Target className="h-5 w-5" />,
    Cpu: <Cpu className="h-5 w-5" />,
    Globe: <Globe className="h-5 w-5" />,
    Code: <Code2 className="h-5 w-5" />,
};

function IdentityBadge({
    size = "md",
}: {
    size?: "sm" | "md" | "lg";
}) {
    const sizeClass = size === "lg"
        ? "h-20 w-20 rounded-[1.7rem] text-2xl"
        : size === "sm"
            ? "h-16 w-16 rounded-[1.5rem] text-lg"
            : "h-18 w-18 rounded-[1.6rem] text-xl";

    return (
        <div
            className={`flex items-center justify-center bg-[linear-gradient(135deg,#0f172a_0%,#2447ff_52%,#68c5ff_100%)] font-semibold tracking-[0.24em] text-white shadow-xl ring-2 ring-white ${sizeClass}`}
            aria-label={`${profileDetails.name} identity badge`}
        >
            TE
        </div>
    );
}

function ScrollToTop() {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [location.pathname]);

    return null;
}

function AppShell() {
    return (
        <div className="control-grid min-h-screen text-slate-950">
            <ScrollToTop />

            <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[rgba(248,251,255,0.82)] backdrop-blur-xl">
                <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                    <Link
                        to="/"
                        className="signal-panel inline-flex items-center gap-3 rounded-full px-4 py-3 transition hover:-translate-y-0.5"
                    >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-xs font-bold tracking-[0.22em] text-white">
                            V4
                        </span>
                        <span>
                            <span className="block text-sm font-semibold tracking-[-0.03em]">{profileDetails.name}</span>
                            <span className="block text-xs text-slate-500">Recruiter Control Room</span>
                        </span>
                    </Link>

                    <nav className="order-3 flex w-full flex-wrap items-center justify-center gap-2 sm:order-2 sm:w-auto">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive
                                        ? "bg-slate-950 text-white shadow-[0_12px_30px_rgba(15,23,42,0.18)]"
                                        : "metric-chip text-slate-700 hover:bg-white"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="order-2 flex items-center gap-2 sm:order-3">
                        <a
                            href={resumeRequestHref}
                            className="inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                        >
                            Resume
                            <FileText className="h-4 w-4" />
                        </a>
                        <a
                            href={`mailto:${profileDetails.email}`}
                            className="signal-panel inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5"
                        >
                            Email
                            <Mail className="h-4 w-4" />
                        </a>
                    </div>
                </div>

                <div className="border-t border-slate-200/70">
                    <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-3 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 sm:px-6 lg:px-8">
                        <span>{leetCodeProfile?.stats ?? "Guardian proof"}</span>
                        <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:inline-block" />
                        <span>{projectsData.length}+ shipped builds</span>
                        <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:inline-block" />
                        <span>{certifications.length} certifications</span>
                        <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:inline-block" />
                        <span>{blogPosts.length}+ technical articles</span>
                    </div>
                </div>
            </header>

            <div className="mx-auto grid max-w-[1600px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
                <aside className="hidden lg:block">
                    <RecruiterRail />
                </aside>
                <main className="min-w-0 space-y-8">
                    <Outlet />
                </main>
            </div>

            <footer className="mx-auto max-w-[1600px] px-4 pb-10 pt-4 sm:px-6 lg:px-8">
                <div className="signal-panel rounded-[2rem] p-6 sm:p-8">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="eyebrow">Version Architecture</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-4xl">
                                Version 4 is built for recruiter clarity, not portfolio fluff.
                            </h2>
                            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
                                Every page in this version emphasizes hiring evidence: public work, external validation, capability distribution,
                                and fast paths to contact, project proof, and live demos.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <a href="/" className="metric-chip rounded-full px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white">
                                Open Version 2
                            </a>
                            <a href="/v3/" className="metric-chip rounded-full px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white">
                                Open Version 3
                            </a>
                            <a
                                href={`mailto:${profileDetails.email}`}
                                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                            >
                                Contact Candidate
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function RecruiterRail() {
    const railMetrics = overviewMetrics.slice(0, 4);

    return (
        <div className="sticky top-28 space-y-4">
            <div className="signal-panel overflow-hidden rounded-[2rem]">
                <div className="noise-overlay relative p-5">
                    <p className="eyebrow">Snapshot</p>
                    <div className="mt-4 flex items-center gap-4">
                        <IdentityBadge size="sm" />
                        <div>
                            <h2 className="text-lg font-semibold tracking-[-0.04em] text-slate-950">{profileDetails.name}</h2>
                            <p className="text-sm text-slate-500">{profileDetails.shortRole}</p>
                        </div>
                    </div>

                    <div className="mt-5 rounded-[1.4rem] bg-slate-950 p-4 text-white">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Quick verdict</p>
                        <p className="mt-2 text-lg font-semibold tracking-[-0.04em]">
                            Product-minded AI engineer with public proof density.
                        </p>
                    </div>
                </div>
            </div>

            <div className="signal-panel rounded-[2rem] p-5">
                <p className="eyebrow">Key Signals</p>
                <div className="mt-4 space-y-3">
                    {railMetrics.map((metric) => (
                        <div key={metric.label} className="rounded-[1.2rem] border border-slate-200/80 bg-white/75 p-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{metric.label}</p>
                            <p className="mt-1 text-2xl font-semibold tracking-[-0.05em] text-slate-950">{metric.value}</p>
                            <p className="mt-1 text-sm leading-6 text-slate-500">{metric.detail}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="signal-panel rounded-[2rem] p-5">
                <p className="eyebrow">Fast Actions</p>
                <div className="mt-4 grid gap-2">
                    <a href={profileDetails.socials.linkedin} target="_blank" rel="noreferrer" className="metric-chip rounded-[1rem] px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white">
                        LinkedIn
                    </a>
                    <a href={profileDetails.socials.github} target="_blank" rel="noreferrer" className="metric-chip rounded-[1rem] px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white">
                        GitHub
                    </a>
                    <a href={resumeRequestHref} className="metric-chip rounded-[1rem] px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white">
                        Request Resume
                    </a>
                    <a href={`mailto:${profileDetails.email}`} className="metric-chip rounded-[1rem] px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white">
                        Email
                    </a>
                </div>
            </div>
        </div>
    );
}

function OverviewPage() {
    return (
        <section className="space-y-8">
            <Seo
                title={`${profileDetails.name} | Version 4 Recruiter Dashboard`}
                description={`Recruiter-first portfolio experience highlighting ${profileDetails.name}'s dummy shipped systems, skills, proof signals, writing depth, and contact shortcuts.`}
            />

            <div className="signal-panel hero-radar relative overflow-hidden rounded-[2.4rem] p-6 sm:p-8 lg:p-10">
                <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_360px]">
                    <div className="relative z-10">
                        <p className="eyebrow">Version 4 / Recruiter Control Room</p>
                        <h1 className="mt-5 max-w-5xl text-[clamp(3.6rem,8vw,7rem)] font-semibold leading-[0.88] tracking-[-0.08em] text-slate-950">
                            Hire the builder behind
                            {" "}
                            <span className="headline-serif text-[var(--accent)]">public AI proof</span>.
                        </h1>
                        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">
                            This version is tuned for recruiter review speed: live demos, stack depth, contest credibility,
                            writing output, certification breadth, and direct next-step links surfaced from the first scroll.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                to="/projects"
                                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                            >
                                Review Projects
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                            <a
                                href={resumeRequestHref}
                                className="metric-chip inline-flex items-center gap-2 rounded-full px-6 py-4 text-sm font-semibold text-slate-700 transition hover:bg-white"
                            >
                                Request Resume
                                <FileText className="h-4 w-4" />
                            </a>
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-6 py-4 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                            >
                                Contact
                                <Mail className="h-4 w-4" />
                            </Link>
                        </div>

                        <div className="mt-10 grid gap-3 sm:grid-cols-3">
                            {capabilityHighlights.map((item) => (
                                <div key={item.title} className="metric-chip rounded-[1.5rem] p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-[1rem] bg-slate-950 text-white">
                                            <item.icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{item.title}</p>
                                            <p className="mt-1 text-lg font-semibold tracking-[-0.04em] text-slate-950">{item.value}</p>
                                        </div>
                                    </div>
                                    <p className="mt-3 text-sm leading-6 text-slate-500">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="signal-panel relative z-10 rounded-[2rem] p-5">
                        <p className="eyebrow">Candidate Dossier</p>
                        <div className="mt-5 flex items-center gap-4">
                            <IdentityBadge size="lg" />
                            <div>
                                <h2 className="text-2xl font-semibold tracking-[-0.05em] text-slate-950">{profileDetails.name}</h2>
                                <p className="text-sm text-slate-500">{profileDetails.shortRole}</p>
                                <p className="mt-1 text-sm font-semibold text-slate-700">{profileDetails.availability}</p>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <DossierStat label="LeetCode" value={leetCodeProfile?.stats ?? "Top 1%"} />
                            <DossierStat label="Projects" value={`${projectsData.length}+`} />
                            <DossierStat label="Certs" value={`${certifications.length}`} />
                            <DossierStat label="Articles" value={`${blogPosts.length}+`} />
                        </div>

                        <div className="mt-6 rounded-[1.4rem] bg-slate-950 p-5 text-white">
                            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">Why this matters</p>
                            <p className="mt-3 text-lg font-semibold tracking-[-0.04em]">
                                A recruiter can verify signal from multiple independent surfaces in under two minutes.
                            </p>
                            <div className="mt-5 grid gap-2 text-sm text-slate-300">
                                <span>1. Live demos</span>
                                <span>2. Public repositories</span>
                                <span>3. Contest proof</span>
                                <span>4. Technical writing</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {overviewMetrics.map((metric) => (
                    <MetricCard key={metric.label} {...metric} />
                ))}
            </section>

            <SectionIntro
                eyebrow="Decision Lanes"
                title="Signals recruiters usually have to hunt for."
                description="This section collapses the long evaluation process into fast, scannable evidence lanes."
            />

            <section className="grid gap-4 xl:grid-cols-4">
                {recruiterLanes.map((lane) => (
                    <div key={lane.title} className="signal-panel rounded-[1.9rem] p-5">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-[var(--accent-soft)] text-[var(--accent)]">
                                <lane.icon className="h-5 w-5" />
                            </div>
                            <BarChart3 className="h-5 w-5 text-slate-300" />
                        </div>
                        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{lane.title}</p>
                        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-slate-950">{lane.stat}</h3>
                        <p className="mt-3 text-sm leading-6 text-slate-500">{lane.detail}</p>
                    </div>
                ))}
            </section>

            <SectionIntro
                eyebrow="Featured Ships"
                title="Public work with enough evidence to support a hiring decision."
                description="Every card below exposes live-demo, repository, featured, and stack-depth signals at a glance."
            />

            <section className="grid gap-4 xl:grid-cols-2">
                {featuredProjects.slice(0, 6).map((project, index) => (
                    <ProjectSignalCard key={project.title} project={project} rank={index + 1} />
                ))}
            </section>

            <SectionIntro
                eyebrow="Capability Matrix"
                title="Breadth without losing depth."
                description="Skill groups are summarized as hiring-friendly matrices instead of giant lists."
            />

            <section className="grid gap-4 xl:grid-cols-2">
                {skillSnapshots.slice(0, 6).map((category) => (
                    <SkillCategoryCard key={category.category} category={category} compact />
                ))}
            </section>

            <SectionIntro
                eyebrow="Independent Proof"
                title="External validation across contests, writing, and certifications."
                description="These panels show proof sources beyond self-reported copy."
            />

            <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr_0.85fr]">
                <div className="signal-panel rounded-[2rem] p-6">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <p className="eyebrow">Competitive Signal</p>
                            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
                                Algorithmic depth that translates to engineering rigor.
                            </h3>
                        </div>
                        <Trophy className="h-8 w-8 text-[var(--orange)]" />
                    </div>
                    <div className="mt-6 space-y-4">
                        {codingProfilesData.slice(0, 4).map((profile) => (
                            <a
                                key={profile.label}
                                href={profile.href}
                                target="_blank"
                                rel="noreferrer"
                                className="metric-chip flex items-center gap-4 rounded-[1.4rem] p-4 transition hover:bg-white"
                            >
                                <div className="flex h-11 w-11 items-center justify-center rounded-[1rem] bg-slate-950 text-white">
                                    {codingIconMap[profile.iconName] ?? <Code2 className="h-5 w-5" />}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-3">
                                        <p className="text-sm font-semibold text-slate-950">{profile.label}</p>
                                        <p className="text-sm font-semibold text-slate-500">{profile.stats}</p>
                                    </div>
                                    <p className="mt-1 text-sm leading-6 text-slate-500">{profile.desc}</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="signal-panel rounded-[2rem] p-6">
                    <p className="eyebrow">Writing Proof</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
                        Technical communication at scale.
                    </h3>
                    <div className="mt-6 space-y-3">
                        {blogPosts.slice(0, 4).map((post) => (
                            <Link
                                key={post.id}
                                to="/writing"
                                className="metric-chip block rounded-[1.3rem] p-4 transition hover:bg-white"
                            >
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{post.date}</p>
                                <p className="mt-2 text-lg font-semibold tracking-[-0.04em] text-slate-950">{post.title}</p>
                                <p className="mt-2 text-sm leading-6 text-slate-500">{post.readTime} · {post.tags.length} tags</p>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="signal-panel rounded-[2rem] p-6">
                    <p className="eyebrow">Credential Stack</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
                        Cloud and AI badges that reinforce hands-on work.
                    </h3>
                    <div className="mt-6 space-y-3">
                        {certifications.slice(0, 5).map((certification) => (
                            <a
                                key={certification.title}
                                href={certification.link}
                                target="_blank"
                                rel="noreferrer"
                                className="metric-chip flex items-start justify-between gap-3 rounded-[1.3rem] p-4 transition hover:bg-white"
                            >
                                <div>
                                    <p className="text-sm font-semibold text-slate-950">{certification.title}</p>
                                </div>
                                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </section>
    );
}

function ProjectsPage() {
    const featuredCount = featuredProjects.length;

    return (
        <section className="space-y-8">
            <Seo
                title={`${profileDetails.name} | Version 4 Projects`}
                description={`Project dossier for ${profileDetails.name} featuring dummy live demos, repositories, stack breadth, and recruiter-first execution proof.`}
            />

            <HeroSection
                eyebrow="Project Dossier"
                title="A portfolio page shaped like an execution board."
                description="Instead of decorative cards, this page surfaces proof score, deployment availability, stack depth, and project category directly in each listing."
                stats={[
                    { label: "Total projects", value: `${projectsData.length}+` },
                    { label: "Live demos", value: `${liveProjects.length}` },
                    { label: "Featured", value: `${featuredCount}` },
                    { label: "Categories", value: `${uniqueProjectCategories}` },
                ]}
            />

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <CompactMetric label="AI-heavy builds" value={`${projectsData.filter((project) => project.category.includes("AI")).length}+`} detail="Agent, platform, search, and applied AI products" />
                <CompactMetric label="Repo coverage" value={`${projectsData.filter((project) => project.github).length}`} detail="Projects with public source available" />
                <CompactMetric label="Avg. stack depth" value={`${Math.round(projectsData.reduce((sum, project) => sum + project.tech.length, 0) / projectsData.length)}`} detail="Average technologies referenced per project" />
                <CompactMetric label="Tech universe" value={`${uniqueTechnologies}+`} detail="Distinct technologies represented across work" />
            </section>

            <div className="flex flex-wrap gap-2">
                {Array.from(new Set(projectsData.map((project) => project.category))).map((category) => (
                    <span key={category} className="metric-chip rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                        {category}
                    </span>
                ))}
            </div>

            <section className="grid gap-4 xl:grid-cols-2">
                {projectsData.map((project, index) => (
                    <ProjectSignalCard key={project.title} project={project} rank={index + 1} />
                ))}
            </section>
        </section>
    );
}

function SkillsPage() {
    return (
        <section className="space-y-8">
            <Seo
                title={`${profileDetails.name} | Version 4 Skills`}
                description={`Skill matrices for ${profileDetails.name} covering GenAI, cloud, agent frameworks, full-stack engineering, vector search, and delivery infrastructure.`}
            />

            <HeroSection
                eyebrow="Capability Matrix"
                title="Skill density, not keyword stuffing."
                description="The layout below compresses breadth, proficiency distribution, and company/tool context into panels recruiters can scan quickly."
                stats={[
                    { label: "Skill entries", value: `${totalSkills}+` },
                    { label: "Advanced", value: `${advancedSkills}` },
                    { label: "Intermediate", value: `${intermediateSkills}` },
                    { label: "Categories", value: `${skillCategories.length}` },
                ]}
            />

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <CompactMetric label="GenAI + coding" value={`${skillCategories.filter((category) => ["GenAI & LLMs", "AI Coding", "Agent Frameworks"].includes(category.category)).reduce((sum, category) => sum + category.skills.length, 0)}`} detail="Core AI builder stack size" />
                <CompactMetric label="Cloud + infra" value={`${skillCategories.filter((category) => ["Cloud & DevOps", "Infra & Delivery"].includes(category.category)).reduce((sum, category) => sum + category.skills.length, 0)}`} detail="Production and deployment tools" />
                <CompactMetric label="Full-stack tools" value={`${skillCategories.find((category) => category.category === "Full-Stack Dev")?.skills.length ?? 0}`} detail="Frontend, backend, languages, and data tools" />
                <CompactMetric label="AI storage stack" value={`${skillCategories.find((category) => category.category === "Vector DB")?.skills.length ?? 0}`} detail="Vector search and embeddings systems" />
            </section>

            <section className="grid gap-4 xl:grid-cols-2">
                {skillSnapshots.map((category) => (
                    <SkillCategoryCard key={category.category} category={category} />
                ))}
            </section>
        </section>
    );
}

function WritingPage() {
    return (
        <section className="space-y-8">
            <Seo
                title={`${profileDetails.name} | Version 4 Writing`}
                description={`Technical writing board for ${profileDetails.name} spanning AI, agents, cloud, infrastructure, and competitive programming.`}
            />

            <HeroSection
                eyebrow="Writing Board"
                title="Articles that extend the technical signal beyond project screenshots."
                description="Writing matters because it reveals systems thinking, prioritization, and the ability to explain complex work clearly. This page makes that signal obvious."
                stats={[
                    { label: "Articles", value: `${blogPosts.length}+` },
                    { label: "Unique tags", value: `${uniqueTagCount}` },
                    { label: "Latest year", value: "2026" },
                    { label: "Featured topics", value: `${topTags.length}` },
                ]}
            />

            <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="signal-panel rounded-[2rem] p-6">
                    <p className="eyebrow">Topic Leaderboard</p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
                        Repeated subject depth.
                    </h2>
                    <div className="mt-6 space-y-4">
                        {topTags.map(([tag, count]) => (
                            <div key={tag}>
                                <div className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-700">
                                    <span>{tag}</span>
                                    <span>{count} posts</span>
                                </div>
                                <div className="stat-bar mt-2 rounded-full bg-slate-200/80">
                                    <span style={{ width: `${Math.max(18, (count / topTags[0][1]) * 100)}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="signal-panel rounded-[2rem] p-6">
                    <p className="eyebrow">Why Recruiters Care</p>
                    <div className="mt-5 grid gap-4 sm:grid-cols-3">
                        <CompactMetric label="AI writing" value={`${blogPosts.filter((post) => post.tags.some((tag) => tag.toLowerCase().includes("ai") || tag.toLowerCase().includes("llm"))).length}+`} detail="Signals active thinking in the target domain" />
                        <CompactMetric label="Infra writing" value={`${blogPosts.filter((post) => post.tags.some((tag) => tag.toLowerCase().includes("cloud") || tag.toLowerCase().includes("aws"))).length}+`} detail="Shows production awareness beyond model APIs" />
                        <CompactMetric label="Digest format" value={`${blogPosts.filter((post) => post.title.toLowerCase().includes("digest") || post.title.toLowerCase().includes("radar")).length}+`} detail="Demonstrates synthesis and trend tracking" />
                    </div>
                </div>
            </section>

            <section className="grid gap-4 xl:grid-cols-2">
                {blogPosts.slice(0, 10).map((post, index) => (
                    <BlogSignalCard key={post.id} post={post} rank={index + 1} />
                ))}
            </section>
        </section>
    );
}

function ContactPage() {
    return (
        <section className="space-y-8">
            <Seo
                title={`${profileDetails.name} | Version 4 Contact`}
                description={`Recruiter contact page for ${profileDetails.name} with direct actions, summary proof points, and hiring-fit highlights.`}
            />

            <HeroSection
                eyebrow="Recruiter Next Step"
                title="Everything needed to move from interest to outreach."
                description="No hidden CTAs here. Email, resume request, social proof, and a short hiring summary are all surfaced up front."
                stats={[
                    { label: "Email", value: "Direct" },
                    { label: "Resume", value: "On request" },
                    { label: "LinkedIn", value: "Active" },
                    { label: "GitHub", value: "Public" },
                ]}
            />

            <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="signal-panel rounded-[2rem] p-6 sm:p-8">
                    <p className="eyebrow">Direct Channels</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <ActionCard href={`mailto:${profileDetails.email}`} label="Email" value={profileDetails.email} icon={Mail} />
                        <ActionCard href={resumeRequestHref} label="Resume" value="Request via email" icon={FileText} />
                        <ActionCard href={profileDetails.socials.linkedin} label="LinkedIn" value="test" icon={Linkedin} external />
                        <ActionCard href={profileDetails.socials.github} label="GitHub" value="test" icon={Github} external />
                    </div>

                    <div className="mt-6 rounded-[1.6rem] bg-slate-950 p-6 text-white">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">Hiring Summary</p>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <SummaryLine icon={Brain} text="Ships GenAI products with public demos and repos." />
                            <SummaryLine icon={Trophy} text="Competitive programming proof adds strong algorithmic credibility." />
                            <SummaryLine icon={Award} text="Certifications reinforce practical AI and cloud execution." />
                            <SummaryLine icon={PenTool} text="Technical writing shows clarity, curiosity, and synthesis." />
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="signal-panel rounded-[2rem] p-6">
                        <p className="eyebrow">Decision Speed</p>
                        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
                            Recruiter FAQ
                        </h2>
                        <div className="mt-6 space-y-4">
                            <FaqItem question="What roles does this portfolio support best?" answer="GenAI Engineer, ML Engineer, AI Product Engineer, and strong full-stack software roles with applied AI ownership." />
                            <FaqItem question="What makes the profile credible quickly?" answer="Live product links, public repositories, contest signal, certifications, and a large body of technical writing." />
                            <FaqItem question="What should I review first?" answer="Projects for execution proof, this page for outreach, and Writing for technical depth beyond the overview." />
                        </div>
                    </div>

                    <div className="signal-panel rounded-[2rem] p-6">
                        <p className="eyebrow">Supplementary Proof</p>
                        <div className="mt-4 grid gap-3">
                            <CompactMetric label="LeetCode" value={leetCodeProfile?.stats ?? "Guardian"} detail="High-signal problem-solving benchmark" />
                            <CompactMetric label="CodeChef" value={codeChefProfile?.stats ?? "3★ • 1600+"} detail="Contest consistency and breadth" />
                            <CompactMetric label="Project demos" value={`${liveProjects.length}`} detail="Interactive demos available now" />
                        </div>
                    </div>
                </div>
            </section>
        </section>
    );
}

function DossierStat({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-[1.2rem] border border-slate-200/80 bg-white/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
            <p className="mt-2 text-xl font-semibold tracking-[-0.04em] text-slate-950">{value}</p>
        </div>
    );
}

function MetricCard({
    label,
    value,
    detail,
    icon: Icon,
}: {
    label: string;
    value: string;
    detail: string;
    icon: LucideIcon;
}) {
    return (
        <article className="signal-panel rounded-[1.9rem] p-5">
            <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                </div>
                <LineChart className="h-5 w-5 text-slate-300" />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-slate-950">{value}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">{detail}</p>
        </article>
    );
}

function SectionIntro({
    eyebrow,
    title,
    description,
}: {
    eyebrow: string;
    title: string;
    description: string;
}) {
    return (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
                <p className="eyebrow">{eyebrow}</p>
                <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.06em] text-slate-950 sm:text-5xl">
                    {title}
                </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-600">{description}</p>
        </div>
    );
}

function HeroSection({
    eyebrow,
    title,
    description,
    stats,
}: {
    eyebrow: string;
    title: string;
    description: string;
    stats: Array<{ label: string; value: string }>;
}) {
    return (
        <div className="signal-panel rounded-[2.4rem] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
                <div>
                    <p className="eyebrow">{eyebrow}</p>
                    <h1 className="mt-5 max-w-5xl text-[clamp(3rem,7vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-slate-950">
                        {title}
                    </h1>
                    <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{description}</p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                    {stats.map((stat) => (
                        <div key={stat.label} className="rounded-[1.4rem] border border-slate-200/80 bg-white/80 p-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
                            <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-slate-950">{stat.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function CompactMetric({
    label,
    value,
    detail,
}: {
    label: string;
    value: string;
    detail: string;
}) {
    return (
        <div className="signal-panel rounded-[1.6rem] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-slate-950">{value}</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">{detail}</p>
        </div>
    );
}

function ProjectSignalCard({
    project,
    rank,
}: {
    project: ProjectData;
    rank: number;
}) {
    const proofFlags = [
        Boolean(project.link),
        Boolean(project.github),
        Boolean(project.featured),
        project.tech.length >= 6,
    ];
    const proofCount = proofFlags.filter(Boolean).length;
    const Icon = iconMap[project.iconName] ?? FolderKanban;

    return (
        <article className="signal-panel rounded-[2rem] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-slate-950 text-white">
                        <Icon className="h-6 w-6" />
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                                {project.category}
                            </span>
                            <span className="rounded-full border border-slate-200/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                                Rank {String(rank).padStart(2, "0")}
                            </span>
                        </div>
                        <h3 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.05em] text-slate-950">
                            {project.title}
                        </h3>
                        {project.tagline && (
                            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{project.tagline}</p>
                        )}
                    </div>
                </div>

                <div className="rounded-[1.2rem] bg-slate-950 px-4 py-3 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-300">Proof score</p>
                    <p className="mt-1 text-2xl font-semibold tracking-[-0.05em]">{proofCount}/4</p>
                </div>
            </div>

            <p className="mt-5 text-base leading-7 text-slate-600">{project.description}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-4">
                <MiniProof label="Live demo" value={project.link ? "Yes" : "No"} positive={Boolean(project.link)} />
                <MiniProof label="Repository" value={project.github ? "Public" : "Private"} positive={Boolean(project.github)} />
                <MiniProof label="Featured" value={project.featured ? "Yes" : "No"} positive={Boolean(project.featured)} />
                <MiniProof label="Stack depth" value={`${project.tech.length} tools`} positive={project.tech.length >= 6} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.slice(0, 7).map((tech) => (
                    <span key={tech} className="metric-chip rounded-full px-3 py-1.5 text-xs font-semibold text-slate-700">
                        {tech}
                    </span>
                ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
                {project.link && (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                    >
                        Live Demo
                        <ExternalLink className="h-4 w-4" />
                    </a>
                )}
                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="metric-chip inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
                    >
                        Repository
                        <Github className="h-4 w-4" />
                    </a>
                )}
            </div>
        </article>
    );
}

function MiniProof({
    label,
    value,
    positive,
}: {
    label: string;
    value: string;
    positive: boolean;
}) {
    return (
        <div className="rounded-[1.2rem] border border-slate-200/80 bg-white/80 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
            <p className={`mt-2 text-lg font-semibold tracking-[-0.04em] ${positive ? "text-slate-950" : "text-slate-500"}`}>
                {value}
            </p>
        </div>
    );
}

function SkillCategoryCard({
    category,
    compact = false,
}: {
    category: SkillCategory & { advancedCount: number; intermediateCount: number };
    compact?: boolean;
}) {
    const Icon = iconMap[category.iconName] ?? Layers3;

    return (
        <article className="signal-panel rounded-[2rem] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{category.category}</p>
                        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-slate-950">
                            {category.advancedCount}/{category.skills.length} advanced leaning
                        </h3>
                    </div>
                </div>
                <div className="rounded-[1.2rem] border border-slate-200/80 bg-white/80 px-4 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500">Coverage</p>
                    <p className="mt-1 text-xl font-semibold tracking-[-0.04em] text-slate-950">{category.skills.length} tools</p>
                </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-500">{category.description}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <MiniProof label="Advanced" value={`${category.advancedCount}`} positive={category.advancedCount > 0} />
                <MiniProof label="Intermediate" value={`${category.intermediateCount}`} positive={category.intermediateCount > 0} />
                <MiniProof label="Companies" value={`${new Set(category.skills.map((skill) => skill.company)).size}`} positive />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.slice(0, compact ? 6 : 12).map((skill) => (
                    <span
                        key={`${category.category}-${skill.name}`}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${skill.level === "Advanced"
                            ? "bg-[var(--lime)] text-slate-950"
                            : skill.level === "Intermediate"
                                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                                : "bg-slate-100 text-slate-600"
                        }`}
                    >
                        {skill.name}
                    </span>
                ))}
            </div>
        </article>
    );
}

function BlogSignalCard({
    post,
    rank,
}: {
    post: BlogPost;
    rank: number;
}) {
    const proofCount = [post.tags.length >= 4, Boolean(post.readTime), Boolean(post.externalLink), Boolean(post.content)].filter(Boolean).length;

    return (
        <article className="signal-panel rounded-[2rem] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                            Writing Signal
                        </span>
                        <span className="rounded-full border border-slate-200/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                            Rank {String(rank).padStart(2, "0")}
                        </span>
                    </div>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
                        {post.title}
                    </h3>
                </div>
                <div className="rounded-[1.2rem] bg-slate-950 px-4 py-3 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-300">Signal score</p>
                    <p className="mt-1 text-2xl font-semibold tracking-[-0.05em]">{proofCount}/4</p>
                </div>
            </div>

            <p className="mt-4 text-base leading-7 text-slate-600">{post.excerpt}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <MiniProof label="Published" value={post.date} positive />
                <MiniProof label="Read time" value={post.readTime} positive />
                <MiniProof label="Tags" value={`${post.tags.length}`} positive={post.tags.length >= 4} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.slice(0, 6).map((tag) => (
                    <span key={tag} className="metric-chip rounded-full px-3 py-1.5 text-xs font-semibold text-slate-700">
                        {tag}
                    </span>
                ))}
            </div>
        </article>
    );
}

function ActionCard({
    href,
    label,
    value,
    icon: Icon,
    external = false,
}: {
    href: string;
    label: string;
    value: string;
    icon: LucideIcon;
    external?: boolean;
}) {
    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="metric-chip flex items-center justify-between gap-4 rounded-[1.4rem] p-5 transition hover:bg-white"
        >
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-slate-950 text-white">
                    <Icon className="h-5 w-5" />
                </div>
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
                    <p className="mt-1 text-lg font-semibold tracking-[-0.04em] text-slate-950">{value}</p>
                </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-slate-400" />
        </a>
    );
}

function SummaryLine({
    icon: Icon,
    text,
}: {
    icon: LucideIcon;
    text: string;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <Icon className="h-4 w-4" />
            </div>
            <p className="text-sm leading-6 text-slate-200">{text}</p>
        </div>
    );
}

function FaqItem({
    question,
    answer,
}: {
    question: string;
    answer: string;
}) {
    return (
        <div className="rounded-[1.3rem] border border-slate-200/80 bg-white/80 p-4">
            <p className="text-sm font-semibold text-slate-950">{question}</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">{answer}</p>
        </div>
    );
}

export default function App() {
    return (
        <HelmetProvider>
            <Router>
                <Routes>
                    <Route element={<AppShell />}>
                        <Route path="/" element={<OverviewPage />} />
                        <Route path="/projects" element={<ProjectsPage />} />
                        <Route path="/skills" element={<SkillsPage />} />
                        <Route path="/writing" element={<WritingPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/privacy" element={<PrivacyPage />} />
                        <Route path="/terms" element={<TermsPage />} />
                        {pageAliases.map((alias) => (
                            <Route key={alias.from} path={alias.from} element={<Navigate to={alias.to} replace />} />
                        ))}
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
                <ChatWidget
                    renderLink={({ to, className, children }) => (
                        <Link to={to} className={className}>
                            {children}
                        </Link>
                    )}
                />
            </Router>
        </HelmetProvider>
    );
}
