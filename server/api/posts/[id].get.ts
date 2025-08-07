import { PrismaClient } from '@/generated/prisma/client';
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const { id } = event.context.params!;
  const post = await prisma.posts.findUnique({
    where: { id: Number(id) },
  });
  return post;
});
