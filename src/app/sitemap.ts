import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

/** Public pages. Add new public routes here. */
const publicRoutes = ["/", "/privacy-policy"];

export default function sitemap(): MetadataRoute.Sitemap {
    return publicRoutes.map((path) => ({
        url: absoluteUrl(path),
        ...(path === "/" ? { images: [absoluteUrl("/opengraph-image.png")] } : {}),
    }));
}
