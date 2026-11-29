import type { MetadataRoute } from "next";

const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000");

const ROUTES = [
    "",
    "/about",
    "/experience",
    "/projects",
    "/projects/studybuddy",
    "/projects/menuchecker",
    "/research",
    "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
    return ROUTES.map((route) => ({
        url: `${SITE_URL}${route}`,
    }));
}
