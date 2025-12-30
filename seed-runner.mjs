import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.log('[seed-runner] ADMIN_EMAIL/ADMIN_PASSWORD not set; skipping admin upsert');
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.upsert({
    where: { email },
    update: { role: 'ADMIN', passwordHash },
    create: { email, name: 'Admin', role: 'ADMIN', passwordHash },
  });

  console.log('[seed-runner] Admin upserted:', email);
}

main()
  .catch((e) => {
    console.error('[seed-runner] failed:', e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
