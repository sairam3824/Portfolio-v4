import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "@/shared/Seo";
import { profileDetails } from "@/data/siteMetadata";

export default function PrivacyPage() {
    return (
        <section className="signal-panel mx-auto max-w-5xl rounded-[2rem] p-6 sm:p-8">
            <Seo
                title={`Privacy Policy | ${profileDetails.name} V4`}
                description={`Privacy policy for ${profileDetails.name}'s Version 4 portfolio.`}
                robots="noindex, follow"
            />
            <Link to="/" className="metric-chip inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-700">
                <ArrowLeft className="h-4 w-4" />
                Back to Overview
            </Link>

            <div className="mt-8">
                <p className="eyebrow">Privacy</p>
                <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl">Privacy Policy</h1>
                <p className="mt-3 text-sm text-slate-500">Last updated: March 2026</p>
            </div>

            <div className="mt-8 space-y-8 text-slate-600">
                <PolicyBlock
                    title="What is collected"
                    body="This portfolio may collect contact details or message content that you intentionally submit through direct outreach, chat, or forms. It may also receive standard technical metadata such as browser, device, or page-level analytics when the hosting platform records traffic."
                />
                <PolicyBlock
                    title="Why it is used"
                    body="Information is used to respond to legitimate professional outreach, improve portfolio performance, understand visitor engagement, and maintain basic service reliability and abuse protection."
                />
                <PolicyBlock
                    title="Sharing and retention"
                    body="Personal information is not sold. Limited sharing may occur only with infrastructure or analytics providers required to operate the site, or when legally necessary. Submitted information is retained only as long as it remains relevant for communication, operations, or legal compliance."
                />
                <PolicyBlock
                    title="Your options"
                    body="If you want information corrected or removed, reach out directly via email. Reasonable efforts will be made to review and honor legitimate privacy requests."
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
