import type { FastifyReply, FastifyRequest } from "fastify";
import CommentService from "../services/CommentService.js";

class CommentController{
  async all(request: FastifyRequest, reply: FastifyReply){
    try{
      const { limit, cursor } = request.query as {
        limit: number, cursor: string
      }
      const comments = await CommentService.all({ limit, cursor });
      return reply.status(201).send(comments);
    }catch(err: any){
      console.log(err);
      reply.status(500).send({message: err.message});
    }
  }

  async find(request: FastifyRequest, reply: FastifyReply){
    try{
      const { postId, userId, id } = request.query as { postId?: string, userId?: string, id?: string };
      const comment = await CommentService.find({
        postId: postId ? postId : "",
        userId: userId ? userId : "",
        id: id ? id : "",
      });
      if(!comment) return reply.status(404).send({message: "Comentario não encontrado!"});
      return reply.status(201).send(comment);
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({message: err.message});
    }
  }
  async create(request: FastifyRequest, reply: FastifyReply){
    try{
      const { content, postId, userId } = request.body as { content: string, postId: string, userId: string }
      const comment = await CommentService.create({ content, postId, userId });
      return reply.status(201).send(comment);
    }catch(err: any){
      console.log(err);
      reply.status(500).send({message: err.message});
    }
  }

  async update(request: FastifyRequest, reply: FastifyReply){
    try{
      const { id } = request.query as { id: string };
      const { content } = request.body as { content: string };
      const comment = await CommentService.update(id, content);
      return reply.send(comment);
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({message: err.message});
    }
  }
  
  async destroy(request: FastifyRequest, reply: FastifyReply){
    const { id } = request.query as { id: string };
    const comment = await CommentService.destroy(id);
    return reply.send({message: "Comentario deletado com sucesso!", comment});
  }
}

export default new CommentController();