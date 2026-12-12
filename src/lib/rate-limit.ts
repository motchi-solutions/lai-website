import "server-only";

/* Fixed-window limit for the contact form: 5 attempts per 15 minutes per key.

   Production counts attempts in the shared Upstash Redis store over its REST
   API (plain fetch, no client library), the same approach as the other Motchi
   sites. Vercel adds KV_REST_API_URL and KV_REST_API_TOKEN when the store is
   connected. Callers pass an already-hashed key; this file adds the site prefix.

   Production fails closed: with no store, or if the store errors, the call
   throws and the route answers 503 instead of letting submissions through
   unlimited. Local development without Redis uses process memory.

   Source: Upstash Redis REST API, /multi-exec transactions
   (https://upstash.com/docs/redis/features/restapi). */

const LIMIT = 5;
const WINDOW_MS = 900_000;
const KEY_PREFIX = "lai:contact:";

export type RateLimitResult = {
    success: boolean;
    limit: number;
    remaining: number;
    /** Unix time in milliseconds when the window ends. */
    reset: number;
};

const localAttempts = new Map<string, { count: number; reset: number }>();

function redisSettings() {
    const url = process.env.KV_REST_API_URL?.trim();
    const token = process.env.KV_REST_API_TOKEN?.trim();
    if (!url || !token) return null;
    // The bearer token must never travel over plain HTTP.
    if (new URL(url).protocol !== "https:") {
        throw new Error("KV_REST_API_URL must use https.");
    }
    return { url: url.replace(/\/+$/, ""), token };
}

async function callRedis(
    settings: { url: string; token: string },
    path: string,
    commands: (string | number)[] | (string | number)[][],
) {
    const response = await fetch(`${settings.url}${path}`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${settings.token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(commands),
        signal: AbortSignal.timeout(2500),
        cache: "no-store",
    });
    if (!response.ok) throw new Error(`Rate limit store returned ${response.status}.`);
    return (await response.json()) as unknown;
}

async function countInRedis(settings: { url: string; token: string }, key: string) {
    // INCR counts the attempt, PEXPIRE NX starts the window on the first
    // attempt only, and PTTL reports how long until the window resets.
    const replies = await callRedis(settings, "/multi-exec", [
        ["INCR", key],
        ["PEXPIRE", key, WINDOW_MS, "NX"],
        ["PTTL", key],
    ]);
    const first = Array.isArray(replies) ? replies[0] : undefined;
    const third = Array.isArray(replies) ? replies[2] : undefined;
    const count = Number(first?.result);
    const ttl = Number(third?.result);
    if (!Number.isInteger(count) || count < 1) throw new Error("Unexpected rate limit reply.");

    // PTTL -1 means the key has no expiry (the NX flag was not applied). Set one
    // now so a visitor can never be blocked for good.
    if (ttl === -1) await callRedis(settings, "", ["PEXPIRE", key, WINDOW_MS]);
    return { count, ttl: ttl > 0 ? ttl : WINDOW_MS };
}

function countInMemory(key: string, now = Date.now()) {
    // Drop finished windows so a long-running dev server does not grow without bound.
    for (const [entry, window] of localAttempts)
        if (window.reset <= now) localAttempts.delete(entry);
    const current = localAttempts.get(key);
    const attempt = current
        ? { count: current.count + 1, reset: current.reset }
        : { count: 1, reset: now + WINDOW_MS };
    localAttempts.set(key, attempt);
    return { count: attempt.count, ttl: attempt.reset - now };
}

export async function checkContactRateLimit(identifier: string): Promise<RateLimitResult> {
    const key = `${KEY_PREFIX}${identifier}`;
    const settings = redisSettings();
    if (!settings && process.env.NODE_ENV === "production") {
        throw new Error("Durable rate limiting is not configured.");
    }

    const { count, ttl } = settings ? await countInRedis(settings, key) : countInMemory(key);
    return {
        success: count <= LIMIT,
        limit: LIMIT,
        remaining: Math.max(0, LIMIT - count),
        reset: Date.now() + ttl,
    };
}

/** Test helper: clears the in-memory fallback. */
export function resetLocalRateLimits() {
    localAttempts.clear();
}
