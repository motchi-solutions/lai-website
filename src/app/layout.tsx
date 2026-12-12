import type { Metadata, Viewport } from "next";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ServiceWorkerRegistration } from "@/components/layout/service-worker-registration";
import "./globals.css";
import { SiteAnalytics } from "@/components/analytics/site-analytics";
import { analyticsEnabled } from "@/lib/analytics";
import { JsonLd } from "@/components/seo/json-ld";
import { indexingAllowed, site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl()),
    title: {
        default: "Lai Project | Tea, Matcha & Coffee Catering in the GTA",
        template: "%s | Lai Project",
    },
    description:
        "Planning an event in the GTA? Lai Project creates fresh tea, matcha and coffee menus around your guests, theme and budget—so every cup feels considered.",
    applicationName: "Lai Project",
    appleWebApp: { capable: true, title: "Lai Project", statusBarStyle: "default" },
    authors: [{ name: "Lai Project" }],
    creator: "Lai Project",
    publisher: "Lai Project",
    keywords: [
        "tea catering Toronto",
        "coffee catering Toronto",
        "matcha catering GTA",
        "mobile beverage catering",
        "corporate event catering Toronto",
        "custom drink menu",
    ],
    alternates: { canonical: "/" },
    category: "Food & Drink",
    openGraph: {
        type: "website",
        locale: "en_CA",
        url: "/",
        siteName: "Lai Project",
        title: "Lai Project | Tea, Matcha & Coffee Catering in the GTA",
        description:
            "Fresh, custom drink menus made around your guests, theme and budget for events across the GTA.",
    },
    twitter: {
        card: "summary_large_image",
        title: "Lai Project | Tea, Matcha & Coffee Catering in the GTA",
        description:
            "Fresh, custom drink menus made around your guests, theme and budget for events across the GTA.",
    },
    robots: indexingAllowed()
        ? {
              index: true,
              follow: true,
              googleBot: {
                  index: true,
                  follow: true,
                  "max-image-preview": "large",
                  "max-snippet": -1,
              },
          }
        : { index: false, follow: false },
    manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#f9f6f2", colorScheme: "light" };

/* Site name for Google results: the short brand shown above the title. */
const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Lai Project",
        url: site.url,
        logo: `${site.url}/brand/lai-logo.png`,
        image: `${site.url}/opengraph-image.png`,
        description: site.description,
        areaServed: { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
        knowsAbout: [
            "Tea catering",
            "Matcha catering",
            "Coffee catering",
            "Custom event drink menus",
        ],
    };

    return (
        <html
            lang="en"
            data-scroll-behavior="smooth"
            className="scroll-smooth scroll-pt-[calc(var(--header-height)+0.25rem)] motion-reduce:scroll-auto"
        >
            <head>
                <meta name="apple-mobile-web-app-title" content="Lai Project" />
                <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
                <link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous" />
                <link rel="stylesheet" href="https://use.typekit.net/ibr0irn.css" />
            </head>
            <body className="m-0 overflow-x-clip bg-paper font-body text-base leading-normal text-ink sm:text-lg [&_*:focus-visible]:outline-3 [&_*:focus-visible]:outline-focus [&_*:focus-visible]:outline-offset-4">
                <JsonLd data={structuredData} />
                <JsonLd data={websiteJsonLd} />
                <Navbar />
                <div className="mx-auto min-h-[calc(100svh-var(--header-height))] w-full max-w-7xl">
                    {children}
                </div>
                <Footer />
                <ServiceWorkerRegistration />
                {analyticsEnabled() && <SiteAnalytics />}
            </body>
        </html>
    );
}
