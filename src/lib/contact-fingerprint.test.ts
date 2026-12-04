import { createHash } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { contactFingerprint } from "./contact-fingerprint";

const salt = "a".repeat(32);

afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
});

describe("contactFingerprint", () => {
    it("keys the hash with the salt, so it differs from a plain SHA-256", () => {
        vi.stubEnv("CONTACT_HASH_SALT", salt);
        const code = contactFingerprint("203.0.113.9");
        expect(code).toMatch(/^[a-f0-9]{64}$/);
        expect(code).not.toBe(createHash("sha256").update("203.0.113.9").digest("hex"));
    });

    it("is stable for one salt and changes with the salt or the value", () => {
        vi.stubEnv("CONTACT_HASH_SALT", salt);
        const first = contactFingerprint("203.0.113.9");
        expect(contactFingerprint("203.0.113.9")).toBe(first);
        expect(contactFingerprint("203.0.113.10")).not.toBe(first);
        vi.stubEnv("CONTACT_HASH_SALT", "b".repeat(32));
        expect(contactFingerprint("203.0.113.9")).not.toBe(first);
    });

    it("falls back to the unkeyed hash when the salt is missing or too short", () => {
        const plain = createHash("sha256").update("203.0.113.9").digest("hex");
        vi.stubEnv("CONTACT_HASH_SALT", "");
        expect(contactFingerprint("203.0.113.9")).toBe(plain);
        vi.stubEnv("CONTACT_HASH_SALT", "too-short");
        expect(contactFingerprint("203.0.113.9")).toBe(plain);
    });
});
