import { app } from './app';
import { env } from './env';
import { prisma } from './db/client';
import { ensureDatabase } from './db/setup';

const port = Number(env.PORT ?? 3001);

async function start() {
  await ensureDatabase();

  const server = app.listen(port, () => {
    console.info(`API listening on port ${port}`);
  });

  const shutdown = async () => {
    console.info('Shutting down API');
    await prisma.$disconnect();
    server.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((error) => {
  console.error('Failed to start API', error);
  process.exit(1);
});
