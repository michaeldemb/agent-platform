// Re-export the generated Prisma client and a singleton instance.
// All other packages should import the client from here so we have a single
// place to configure logging, transactions, and connection pooling.

import { PrismaClient } from "./generated/client/index.js";

export type { PrismaClient } from "./generated/client/index.js";
export * from "./generated/client/index.js";

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

// In dev (Next.js hot reload), reuse a global instance to avoid leaking connections.
export const prisma: PrismaClient =
  globalThis.__prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "production"
        ? ["error", "warn"]
        : ["error", "warn", "info"],
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.__prisma = prisma;
}
