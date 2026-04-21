import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { profileDetails, siteMetadata } from "@/data/siteMetadata";

type SeoProps = {
    title: string;
    description: string;
    image?: string;
    robots?: string;
};

const SITE_URL = siteMetadata.siteUrl;
const DEFAULT_IMAGE = `${SITE_URL}${siteMetadata.previewImage}`;

export default function Seo({
    title,
    description,
    image = DEFAULT_IMAGE,
    robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
}: SeoProps) {
    const { pathname } = useLocation();
    const canonical = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
    const fullImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="author" content={profileDetails.name} />
            <meta name="robots" content={robots} />
            <link rel="canonical" href={canonical} />

            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={canonical} />
            <meta property="og:image" content={fullImage} />
            <meta property="og:site_name" content={profileDetails.name} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={fullImage} />
        </Helmet>
    );
}
