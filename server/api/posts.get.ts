import { PrismaClient } from '@/generated/prisma/client';
const prisma = new PrismaClient();

export default defineEventHandler(async () => {
  const posts = await prisma.posts.findMany();
  return posts;
});
