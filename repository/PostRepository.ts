import { prisma } from "../lib/prisma.js";
import paginationCursor from "../utils/paginationCursor.js";

class PostRepository{
  async all({cursor, limit}: {cursor?: string, limit: number}){
    const data = await paginationCursor({
      model: prisma.post,
      cursor,
      limit
    })

    return data;
  }
  async find(id: string){
    return await prisma.post.findFirst({ where: {id} });
  }

  async create({ title, content, authorId }: { title: string, content: string, authorId: string }){
    return await prisma.post.create({
      data: {
        title,
        content,
        authorId
      }
    })
  }
  async update(id: string, { title, content }: { title: string, content: string }){
    return await prisma.post.update({
      where: {id},
      data: {title, content}
    })
  }

  async destroy(id: string){
    return await prisma.post.delete({where: {id}})
  }
}

export default new PostRepository();