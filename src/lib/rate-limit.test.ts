import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { checkContactRateLimit, resetLocalRateLimits } from "./rate-limit";

const fetchMock = vi.fn();

function reply(count: number, ttl = 600_000) {
    return new Response(JSON.stringify([{ result: count }, { result: 1 }, { result: ttl }]), {
        status: 200,
    });
}

beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("KV_REST_API_URL", "https://example.upstash.io/");
    vi.stubEnv("KV_REST_API_TOKEN", "test-token");
});

afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    fetchMock.mockReset();
    resetLocalRateLimits();
});

describe("checkContactRateLimit with Upstash", () => {
    it("counts the attempt under the lai: prefix with the bearer token", async () => {
        fetchMock.mockResolvedValue(reply(1));

        const result = await checkContactRateLimit("hashed-key");

        expect(fetchMock).toHaveBeenCalledTimes(1);
        const [url, init] = fetchMock.mock.calls[0];
        expect(url).toBe("https://example.upstash.io/multi-exec");
        expect(init.headers.Authorization).toBe("Bearer test-token");
        expect(JSON.parse(init.body)).toEqual([
            ["INCR", "lai:contact:hashed-key"],
            ["PEXPIRE", "lai:contact:hashed-key", 900000, "NX"],
            ["PTTL", "lai:contact:hashed-key"],
        ]);
        expect(result).toMatchObject({ success: true, limit: 5, remaining: 4 });
    });

    it("allows the fifth attempt and blocks the sixth", async () => {
        fetchMock.mockResolvedValueOnce(reply(5)).mockResolvedValueOnce(reply(6));

        expect(await checkContactRateLimit("k")).toMatchObject({ success: true, remaining: 0 });
        expect(await checkContactRateLimit("k")).toMatchObject({ success: false, remaining: 0 });
    });

    it("sets an expiry when the key was left without one", async () => {
        fetchMock
            .mockResolvedValueOnce(reply(3, -1))
            .mockResolvedValueOnce(new Response(JSON.stringify({ result: 1 }), { status: 200 }));

        const result = await checkContactRateLimit("k");

        expect(fetchMock).toHaveBeenCalledTimes(2);
        const [url, init] = fetchMock.mock.calls[1];
        expect(url).toBe("https://example.upstash.io");
        expect(JSON.parse(init.body)).toEqual(["PEXPIRE", "lai:contact:k", 900000]);
        expect(result.success).toBe(true);
    });

    it("throws when the store returns an error status", async () => {
        fetchMock.mockResolvedValue(new Response("nope", { status: 503 }));
        await expect(checkContactRateLimit("k")).rejects.toThrow();
    });

    it("throws on a reply it does not understand", async () => {
        fetchMock.mockResolvedValue(
            new Response(JSON.stringify([{ error: "bad" }]), { status: 200 }),
        );
        await expect(checkContactRateLimit("k")).rejects.toThrow();
    });

    it("throws when the network call fails", async () => {
        fetchMock.mockRejectedValue(new Error("offline"));
        await expect(checkContactRateLimit("k")).rejects.toThrow();
    });

    it("refuses to send the token over plain http", async () => {
        vi.stubEnv("KV_REST_API_URL", "http://example.upstash.io");
        await expect(checkContactRateLimit("k")).rejects.toThrow(/https/);
        expect(fetchMock).not.toHaveBeenCalled();
    });
});

describe("checkContactRateLimit without Upstash", () => {
    beforeEach(() => {
        vi.stubEnv("KV_REST_API_URL", "");
        vi.stubEnv("KV_REST_API_TOKEN", "");
    });

    it("fails closed in production", async () => {
        vi.stubEnv("NODE_ENV", "production");
        await expect(checkContactRateLimit("k")).rejects.toThrow(/not configured/);
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it("uses process memory in development: five attempts pass, the sixth is blocked", async () => {
        vi.stubEnv("NODE_ENV", "development");
        for (let attempt = 1; attempt <= 5; attempt++) {
            expect((await checkContactRateLimit("k")).success).toBe(true);
        }
        expect((await checkContactRateLimit("k")).success).toBe(false);
        expect((await checkContactRateLimit("other")).success).toBe(true);
        expect(fetchMock).not.toHaveBeenCalled();
    });
});
