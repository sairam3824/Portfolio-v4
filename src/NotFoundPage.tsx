import { Link } from "react-router-dom";
import Seo from "@/shared/Seo";
import { profileDetails } from "@/data/siteMetadata";

export default function NotFoundPage() {
    return (
        <section className="signal-panel mx-auto max-w-3xl rounded-[2rem] p-8 sm:p-12">
            <Seo
                title={`Not Found | ${profileDetails.name} V4`}
                description="The page you requested does not exist in Version 4."
                robots="noindex, follow"
            />
            <p className="eyebrow">Routing Miss</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl">
                The requested page is outside this control room.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Head back to the overview to continue exploring projects, skills, proof signals, and recruiter shortcuts.
            </p>
            <Link
                to="/"
                className="mt-8 inline-flex items-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
                Return to Overview
            </Link>
        </section>
    );
}
