import { PrismaClient } from '@/generated/prisma/client';
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const { id } = event.context.params!;
  await prisma.posts.delete({
    where: { id: Number(id) },
  });

  return;
});
