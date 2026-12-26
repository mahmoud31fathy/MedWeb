// Creates the first Super Admin, or updates its name and password.
// Usage: ADMIN_EMAIL=... ADMIN_PASSWORD=... ADMIN_NAME=... npx prisma db seed
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME = 'Super Admin' } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD before seeding.');
  }

  const password = await bcrypt.hash(ADMIN_PASSWORD, 10);
  const data = { name: ADMIN_NAME, password, role: 'Super admin' };

  await prisma.admin.upsert({
    where: { email: ADMIN_EMAIL },
    update: data,
    create: { email: ADMIN_EMAIL, ...data },
  });
  console.log(`Super Admin ready: ${ADMIN_EMAIL}`);
}

main()
  .catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
