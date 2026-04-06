import { prisma } from "../lib/prisma.js";
import paginationCursor from "../utils/paginationCursor.js";

class CommentRepository{
  async all({limit, cursor}: {limit: number, cursor: string}){
    return paginationCursor({
      model: prisma.comment, 
      limit, 
      cursor 
    });
  }
  async find({ postId, userId }: { postId: string, userId: string }){
    return await prisma.comment.findFirst({where: {
      postId: postId,
      userId: userId
    }});
  }
  async update(id: string, content: string){
    return await prisma.comment.update({where: { id }, data: { content }});
  }
  async create({ content, postId, userId }: { content: string, postId: string, userId: string }){
    return await prisma.comment.create({
      data: {
        content,
        postId,
        userId
      }
    })
  }
  async destroy(id: string){
    return await prisma.comment.delete({ where: { id } })
  }
}

export default new CommentRepository();
