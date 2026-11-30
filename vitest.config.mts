import { fileURLToPath } from "node:url";

import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        // Vendored agent skills ship their own test helpers; they are not app tests.
        // .claude/skills is a symlink to .agents/skills that newer vitest follows.
        exclude: [...configDefaults.exclude, ".agents/**", ".claude/**"],
    },
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
});
