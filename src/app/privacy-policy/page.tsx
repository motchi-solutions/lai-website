import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { displayTitle } from "@/components/home/shared/section-styles";

const title = "Privacy policy";
const description =
    "How Lai Project handles the details you share through our contact form and the limited data our website and its providers process.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/privacy-policy" },
    openGraph: {
        type: "website",
        locale: "en_CA",
        url: "/privacy-policy",
        siteName: "Lai Project",
        title: `${title} | Lai Project`,
        description,
    },
};

const lastUpdated = "December 12, 2026";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a className="underline" href={href} target="_blank" rel="noopener">
            {children}
        </a>
    );
}

function Block({ heading, children }: { heading: string; children: ReactNode }) {
    return (
        <section className="mt-10 sm:mt-12">
            <h2 className="mb-3 text-2xl font-bold text-lai-blue sm:text-3xl">{heading}</h2>
            <div className="space-y-4">{children}</div>
        </section>
    );
}

export default function PrivacyPolicyPage() {
    return (
        <main
            className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20"
            id="main-content"
        >
            <h1 className={displayTitle}>Privacy policy</h1>
            <p className="mt-6 text-base text-slate-600">Last updated {lastUpdated}</p>

            <div className="mt-8 space-y-4 text-base leading-relaxed sm:text-lg">
                <p>
                    Lai Project (&ldquo;Lai&rdquo;, &ldquo;we&rdquo;) serves events across the
                    Greater Toronto Area. This page explains what happens to your information when
                    you visit this website or send us an event enquiry. We keep it short because we
                    collect very little.
                </p>

                <Block heading="What we collect">
                    <p>
                        <strong>Your enquiry.</strong> When you use the contact form we receive the
                        name, email address, business or organization name (optional) and event
                        details you type, plus the time you sent it. We only collect what the form
                        asks for.
                    </p>
                    <p>
                        <strong>Technical data.</strong> Our providers (listed below) see your IP
                        address and browser details when your browser loads the site or submits the
                        form. We use this to deliver the site, block spam and limit repeated
                        submissions. We do not use it to identify you.
                    </p>
                    <p>
                        <strong>Visit counts.</strong> We count page views with Vercel Web
                        Analytics. It uses no cookies. We only send the page address and campaign
                        tags (for example <code>utm_source</code>), never other parts of the web
                        address. Analytics runs on the live site only.
                    </p>
                </Block>

                <Block heading="How we use it">
                    <ul className="list-disc space-y-2 pl-6">
                        <li>To reply to your enquiry and plan your event menu.</li>
                        <li>To keep the contact form safe from spam and abuse.</li>
                        <li>To understand, in general terms, which pages are visited.</li>
                    </ul>
                    <p>
                        We do not sell your information, use it for advertising, or add you to a
                        mailing list because you sent an enquiry.
                    </p>
                </Block>

                <Block heading="Who handles your information">
                    <p>These providers process information on our behalf to run the site:</p>
                    <ul className="list-disc space-y-3 pl-6">
                        <li>
                            <strong>Vercel</strong> hosts the website, delivers it through its
                            content delivery network and provides Web Analytics.{" "}
                            <ExternalLink href="https://vercel.com/legal/privacy-policy">
                                Vercel privacy policy
                            </ExternalLink>
                            .
                        </li>
                        <li>
                            <strong>Cloudflare Turnstile</strong> checks that a form submission
                            comes from a person and not a bot. It runs in your browser while you use
                            the form and shares browser and connection details with Cloudflare. When
                            you submit, our server also sends the token and your IP address to
                            Cloudflare to confirm it is valid.{" "}
                            <ExternalLink href="https://www.cloudflare.com/turnstile-privacy-policy/">
                                Turnstile privacy policy
                            </ExternalLink>
                            .
                        </li>
                        <li>
                            <strong>Google Sheets</strong> is where your enquiry is stored after you
                            send it. The sheet is shared only with the Lai team members who handle
                            enquiries and with the website&apos;s own service account.{" "}
                            <ExternalLink href="https://policies.google.com/privacy">
                                Google privacy policy
                            </ExternalLink>
                            .
                        </li>
                        <li>
                            <strong>Upstash Redis, through Vercel,</strong> counts how often a
                            connection submits the form. It stores only a scrambled (hashed) code
                            derived from your IP address, never the address itself or anything you
                            typed. These codes expire within 15 minutes.
                        </li>
                        <li>
                            <strong>Adobe Fonts</strong> supplies the website&apos;s typefaces. Your
                            browser loads them from Adobe&apos;s servers, which see your IP address.{" "}
                            <ExternalLink href="https://www.adobe.com/privacy/policy.html">
                                Adobe privacy policy
                            </ExternalLink>
                            .
                        </li>
                    </ul>
                    <p>
                        These providers may process information outside Canada, including in the
                        United States. We do not share your enquiry with anyone else unless the law
                        requires it.
                    </p>
                </Block>

                <Block heading="Cookies and saved files">
                    <p>
                        We do not use advertising or tracking cookies. To help the site load
                        quickly, your browser saves copies of some site files (such as pages and
                        images) on your device. You can clear them in your browser settings at any
                        time.
                    </p>
                </Block>

                <Block heading="How long we keep it">
                    <p>
                        Enquiries stay in our spreadsheet while we need them to answer you, plan
                        your event and keep business records, and we delete them when they are no
                        longer needed. Rate-limit codes expire within 15 minutes. Our providers keep
                        technical data under their own policies, linked above.
                    </p>
                </Block>

                <Block heading="Your choices">
                    <p>
                        You can ask what we hold about you, ask us to correct it, or ask us to
                        delete it. Send a message through the{" "}
                        <Link className="underline" href="/#contact">
                            contact form
                        </Link>{" "}
                        and mention that it is a privacy request.
                    </p>
                </Block>

                <Block heading="Changes">
                    <p>
                        If we change how the site handles information, we will update this page and
                        the date at the top.
                    </p>
                </Block>
            </div>
        </main>
    );
}
