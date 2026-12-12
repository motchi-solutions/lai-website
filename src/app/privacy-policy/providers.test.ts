import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

// Guards against adding a provider to the site without naming it in the privacy policy.
// The policy text itself stays hand-written; this only checks that each detected provider appears.
const root = process.cwd();
const read = (file: string) => readFileSync(join(root, file), "utf8");
const policy = read("src/app/privacy-policy/page.tsx");

const detectors: { provider: string; found: () => boolean }[] = [
    { provider: "Vercel", found: () => read("package.json").includes('"@vercel/analytics"') },
    { provider: "Google Sheets", found: () => read("package.json").includes('"googleapis"') },
    {
        provider: "Cloudflare Turnstile",
        found: () => read("next.config.ts").includes("challenges.cloudflare.com"),
    },
    {
        provider: "Adobe Fonts",
        found: () => read("src/app/layout.tsx").includes("use.typekit.net"),
    },
    { provider: "Upstash", found: () => read("src/lib/rate-limit.ts").includes("KV_REST_API_URL") },
];

describe("privacy policy names every provider the code uses", () => {
    it("finds the policy page", () => {
        expect(existsSync(join(root, "src/app/privacy-policy/page.tsx"))).toBe(true);
    });

    for (const { provider, found } of detectors) {
        it(provider, () => {
            expect(found(), `${provider} is no longer detected; update this test`).toBe(true);
            expect(policy).toContain(provider);
        });
    }
});
