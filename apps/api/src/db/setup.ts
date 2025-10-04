import { prisma } from './client';
import { env } from '../env';

export async function ensureDatabase() {
  if (!env.DATABASE_URL.startsWith('file:')) {
    return;
  }

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "User" (
      "id" TEXT PRIMARY KEY,
      "email" TEXT NOT NULL,
      "passwordHash" TEXT NOT NULL,
      "createdAt" DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
      "updatedAt" DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL
    )
  `);

  await prisma.$executeRawUnsafe(
    'CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email")'
  );
}
