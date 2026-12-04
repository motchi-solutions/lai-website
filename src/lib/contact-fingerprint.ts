import "server-only";

import { createHash, createHmac } from "node:crypto";

let warned = false;

/** A one-way code for rate-limit keys, so the shared Redis store never holds a
    visitor's IP. With CONTACT_HASH_SALT (32+ characters) it is HMAC-SHA256,
    which cannot be reversed by trying every IPv4 address. Without it the old
    unkeyed SHA-256 is used, so the form keeps working until the variable is
    set in Vercel; production logs one warning in that case. */
export function contactFingerprint(value: string): string {
    const salt = process.env.CONTACT_HASH_SALT?.trim();
    if (salt && salt.length >= 32) {
        return createHmac("sha256", salt).update(value).digest("hex");
    }
    if (process.env.NODE_ENV === "production" && !warned) {
        warned = true;
        console.warn(
            "CONTACT_HASH_SALT is not set or is shorter than 32 characters; rate-limit keys use an unkeyed hash.",
        );
    }
    return createHash("sha256").update(value).digest("hex");
}
