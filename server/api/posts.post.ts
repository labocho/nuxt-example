import { PrismaClient } from '@/generated/prisma/client';
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const { post } = await readBody(event);
  await prisma.posts.create({
    data: {
      title: post.title,
      body: post.body,
    }
  })
  return;
});
