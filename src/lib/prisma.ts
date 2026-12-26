import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@/generated/prisma/client';

const globalForPrisma = globalThis as unknown as {
  __prisma?: PrismaClient;
};

function createMariaDbAdapter() {
  const rawUrl = process.env.DATABASE_URL ?? 'mysql://root:@localhost:3306/khater_group';
  const parsed = new URL(rawUrl);
  const rawHost = parsed.hostname || '127.0.0.1';

  return new PrismaMariaDb({
    host: rawHost === 'localhost' ? '127.0.0.1' : rawHost,
    port: parsed.port ? Number(parsed.port) : 3306,
    user: decodeURIComponent(parsed.username || 'root'),
    password: decodeURIComponent(parsed.password || ''),
    database: parsed.pathname.replace(/^\//, '') || 'khater_group',
    connectionLimit: 5,
    connectTimeout: 5000,
    acquireTimeout: 10000,
    allowPublicKeyRetrieval: true,
  });
}

const cachedClient = globalForPrisma.__prisma;
const isStaleClient =
  cachedClient &&
  (typeof (cachedClient as unknown as Record<string, unknown>).championship !== 'object' ||
    typeof (cachedClient as unknown as Record<string, unknown>).contactInquiry !== 'object' ||
    typeof (cachedClient as unknown as Record<string, unknown>).ksaProject !== 'object');

if (isStaleClient) {
  cachedClient.$disconnect().catch(() => {});
}

export const prisma =
  (!isStaleClient && cachedClient) ||
  new PrismaClient({
    adapter: createMariaDbAdapter(),
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.__prisma = prisma;
}
