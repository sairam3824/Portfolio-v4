import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "@/shared/Seo";
import { profileDetails } from "@/data/siteMetadata";

export default function TermsPage() {
    return (
        <section className="signal-panel mx-auto max-w-5xl rounded-[2rem] p-6 sm:p-8">
            <Seo
                title={`Terms | ${profileDetails.name} V4`}
                description={`Terms for ${profileDetails.name}'s Version 4 portfolio.`}
                robots="noindex, follow"
            />
            <Link to="/" className="metric-chip inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-700">
                <ArrowLeft className="h-4 w-4" />
                Back to Overview
            </Link>

            <div className="mt-8">
                <p className="eyebrow">Terms</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl">Terms of Use</h1>
                <p className="mt-3 text-sm text-slate-500">Last updated: March 2026</p>
            </div>

            <div className="mt-8 space-y-8 text-slate-600">
                <PolicyBlock
                    title="Permitted use"
                    body="This site is provided so recruiters, collaborators, and interested visitors can evaluate projects, experience, writing, and contact information. Project review and professional outreach are permitted for legitimate evaluation."
                />
                <PolicyBlock
                    title="Restrictions"
                    body="You may not misuse the site for unlawful activity, attempt unauthorized access, distribute malicious software, impersonate the owner, or republish materials for commercial use without permission."
                />
                <PolicyBlock
                    title="Accuracy and availability"
                    body="Reasonable effort is made to keep information accurate and the site available, but no guarantee is made that every page, link, or service will remain uninterrupted or error-free at all times."
                />
                <PolicyBlock
                    title="External content"
                    body="This portfolio links to third-party services such as GitHub, LinkedIn, and certification providers. Their content and policies remain under their own control."
                />
            </div>
        </section>
    );
}

function PolicyBlock({
    title,
    body,
}: {
    title: string;
    body: string;
}) {
    return (
        <div className="rounded-[1.5rem] border border-slate-200/80 bg-white/80 p-5">
            <h2 className="text-2xl font-semibold tracking-[-0.04em] text-slate-950">{title}</h2>
            <p className="mt-3 text-base leading-7">{body}</p>
        </div>
    );
}
