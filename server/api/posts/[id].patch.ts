import { PrismaClient } from '@/generated/prisma/client';
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const { id } = event.context.params!;
  const attributes = (await readBody(event)).post;
  await prisma.posts.update({
    where: { id: Number(id) },
    data: {
      title: attributes.title,
      body: attributes.body,
    }
  });
});
