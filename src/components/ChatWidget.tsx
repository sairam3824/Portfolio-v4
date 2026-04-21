import { useMemo, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import type { ReactNode } from "react";
import { profileDetails } from "@/data/siteMetadata";
import { blogPosts, certifications, codingProfilesData, projectsData, skillCategories } from "@/data/portfolioData";

type Message = {
    role: "user" | "assistant";
    content: ReactNode;
};

type ChatWidgetProps = {
    renderLink?: (props: { to: string; className: string; children: ReactNode }) => ReactNode;
};

const starterQuestions = [
    "What kind of roles fit this profile?",
    "How many projects are in the portfolio?",
    "What are the strongest skills?",
    "How can I contact the candidate?",
];

export default function ChatWidget({ renderLink }: ChatWidgetProps) {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content: `Hi! I’m the local demo assistant for ${profileDetails.name}. Ask about projects, skills, writing, proof signals, or contact info.`,
        },
    ]);

    const contactLink = useMemo(() => {
        const className = "text-blue-600 underline underline-offset-2";
        if (renderLink) {
            return renderLink({ to: "/contact", className, children: "contact page" });
        }
        return <a href="/contact" className={className}>contact page</a>;
    }, [renderLink]);

    const replyFor = (text: string): ReactNode => {
        const q = text.toLowerCase();

        if (q.includes("role") || q.includes("fit") || q.includes("hire")) {
            return `The dummy profile is positioned for AI Product Engineer, Applied AI Engineer, and strong full-stack product roles. The portfolio is intentionally recruiter-first, so the strongest signals are public projects, skills coverage, writing output, and contact clarity.`;
        }
        if (q.includes("project")) {
            return `There are ${projectsData.length} demo projects in this version, with ${projectsData.filter((project) => project.featured).length} featured and ${projectsData.filter((project) => project.link).length} showing live-style links.`;
        }
        if (q.includes("skill")) {
            return `The dummy dataset includes ${skillCategories.length} skill categories and ${skillCategories.reduce((sum, category) => sum + category.skills.length, 0)} total skills. Strongest areas are GenAI & LLMs, Full-Stack Dev, Agent Frameworks, and Cloud & DevOps.`;
        }
        if (q.includes("write") || q.includes("blog")) {
            return `The writing section has ${blogPosts.length} placeholder articles covering AI, dashboards, cloud UX, RAG, and safety. It’s there to keep the portfolio layout realistic even after the original content was removed.`;
        }
        if (q.includes("cert")) {
            return `There are ${certifications.length} dummy certifications displayed, mainly to keep the proof and credibility panels populated.`;
        }
        if (q.includes("contact") || q.includes("email")) {
            return (
                <>
                    You can reach the demo candidate at{" "}
                    <a href={`mailto:${profileDetails.email}`} className="text-blue-600 underline underline-offset-2">
                        {profileDetails.email}
                    </a>
                    {" "}or use the {contactLink}.
                </>
            );
        }
        if (q.includes("leetcode") || q.includes("contest") || q.includes("coding")) {
            return `The control room shows ${codingProfilesData.length} placeholder coding profiles, including a demo LeetCode score and contest-style signal to keep the recruiter proof section complete.`;
        }

        return `This is a self-contained demo assistant. Try asking about projects, skills, writing, certifications, coding profiles, or contact details.`;
    };

    const submit = (text: string) => {
        const trimmed = text.trim();
        if (!trimmed) return;

        setMessages((prev) => [
            ...prev,
            { role: "user", content: trimmed },
            { role: "assistant", content: replyFor(trimmed) },
        ]);
        setInput("");
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
            {open && (
                <div className="w-[340px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[1.8rem] border border-slate-200/80 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
                    <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4">
                        <div>
                            <p className="text-sm font-semibold text-slate-950">Ask the Demo Assistant</p>
                            <p className="text-xs text-slate-500">Local replies powered by dummy portfolio data</p>
                        </div>
                        <button onClick={() => setOpen(false)} className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100">
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    <div className="max-h-[420px] space-y-3 overflow-y-auto px-4 py-4">
                        {messages.map((message, index) => (
                            <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-[88%] rounded-[1.2rem] px-4 py-3 text-sm leading-6 ${message.role === "user" ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700"}`}>
                                    {message.content}
                                </div>
                            </div>
                        ))}

                        {messages.length === 1 && (
                            <div className="flex flex-wrap gap-2 pt-2">
                                {starterQuestions.map((question) => (
                                    <button
                                        key={question}
                                        onClick={() => submit(question)}
                                        className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                                    >
                                        {question}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="border-t border-slate-200/80 px-4 py-3">
                        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                            <input
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === "Enter") {
                                        event.preventDefault();
                                        submit(input);
                                    }
                                }}
                                placeholder="Ask about the dummy portfolio..."
                                className="flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                            />
                            <button
                                onClick={() => submit(input)}
                                className="rounded-full bg-slate-950 p-2 text-white transition hover:bg-slate-800"
                            >
                                <Send className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <button
                onClick={() => setOpen((prev) => !prev)}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-white shadow-[0_18px_40px_rgba(15,23,42,0.28)] transition hover:-translate-y-0.5"
            >
                <MessageCircle className="h-5 w-5" />
            </button>
        </div>
    );
}
