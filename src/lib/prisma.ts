import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@/generated/prisma/client';

const globalForPrisma = globalThis as unknown as {
  __prisma?: PrismaClient;
};

function createMariaDbAdapter() {
  const rawUrl = process.env.DATABASE_URL ?? 'mysql://root:@localhost:3306/khater_group';
  const parsed = new URL(rawUrl);

  return new PrismaMariaDb({
    host: parsed.hostname || 'localhost',
    port: parsed.port ? Number(parsed.port) : 3306,
    user: decodeURIComponent(parsed.username || 'root'),
    password: decodeURIComponent(parsed.password || ''),
    database: parsed.pathname.replace(/^\//, '') || 'khater_group',
    connectionLimit: 5,
  });
}

export const prisma =
  globalForPrisma.__prisma ??
  new PrismaClient({
    adapter: createMariaDbAdapter(),
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.__prisma = prisma;
}
