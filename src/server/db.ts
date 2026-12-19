import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const isCloudflareWorkers =
  typeof navigator !== 'undefined' &&
  navigator.userAgent === 'Cloudflare-Workers';

const createPrismaClient = () =>
  new PrismaClient({
    adapter: new PrismaPg({
      connectionString: process.env.DATABASE_URL,
      ...(isCloudflareWorkers ? { max: 1 } : {}),
    }),
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
  });

export type DbClient = ReturnType<typeof createPrismaClient>;

const globalForPrisma = globalThis as unknown as {
  prisma: DbClient | undefined;
};

export function getDb(): DbClient {
  // Workers cannot reuse TCP sockets across requests, so create a fresh client per request.
  if (isCloudflareWorkers) {
    return createPrismaClient();
  }
  globalForPrisma.prisma ??= createPrismaClient();
  return globalForPrisma.prisma;
}
