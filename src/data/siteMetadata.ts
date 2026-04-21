export const profileDetails = {
    name: "Test",
    alternateName: "Test",
    brand: "Test",
    initials: "TEST",
    shortRole: "AI Product Engineer",
    jobTitle: "AI Product Engineer & Full Stack Builder",
    role: "Applied AI engineer building agentic products, dashboards, and full-stack systems.",
    summary:
        "This is standalone dummy content for Version 4 so the experience stays fully functional even without shared repository data.",
    location: "Remote / Demo City",
    email: "test@example.dev",
    phone: "+1 555 010 2048",
    availability: "Open to Product, AI, and Full-Stack Roles",
    socials: {
        github: "https://github.com/example/test",
        linkedin: "https://www.linkedin.com/in/test/",
        leetcodePrimary: "https://leetcode.com/u/test/",
        leetcodeSecondary: "https://leetcode.com/u/test/",
        codechef: "https://www.codechef.com/users/test",
        codeforces: "https://codeforces.com/profile/test",
        credly: "https://www.credly.com/users/test",
    },
} as const;

export const siteMetadata = {
    siteUrl: "https://test.dev",
    applicationName: "Version 4 Recruiter Dashboard",
    defaultTitle: `${profileDetails.name} | ${profileDetails.shortRole}`,
    defaultDescription:
        "Recruiter-first dashboard portfolio with dummy data, live-style proof panels, project cards, skills matrices, and contact shortcuts.",
    manifestDescription: "Recruiter-first AI engineer portfolio",
    previewImage: "/preview.png",
    twitterHandle: "@test",
    copyrightYear: 2026,
} as const;
