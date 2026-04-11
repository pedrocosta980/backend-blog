import type { FastifyReply, FastifyRequest } from "fastify";
import CommentService from "../services/CommentService.js";

type PaginationResult<T> = {
  items: T[];
  nextCursor: string | null;
  hasMore: boolean;
};

type Comment = {
  postId: string;
  userId: string;
  id: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

class CommentController{
  async all(request: FastifyRequest, reply: FastifyReply): Promise<PaginationResult<any> | any>{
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

  async find(request: FastifyRequest, reply: FastifyReply): Promise<{
    message: string,
    comment: Comment
  }>{
    try{
      const { postId, userId, id } = request.query as { postId?: string, userId?: string, id?: string };
      const comment = await CommentService.find({ postId, userId, id});
      if(!comment) throw new Error("Comentário não encontrado")
      return reply.status(201).send(comment);
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({message: err.message});
    }
  }

  async create(request: FastifyRequest, reply: FastifyReply): Promise<{
    message: string,
    comment: Comment
  }>{
    try{
      const { content, postId, userId } = request.body as { content: string, postId: string, userId: string }
      const comment = await CommentService.create({ content, postId, userId });
     
      if(!comment) throw new Error("Erro ao tentar criar o comentário");
     
      return reply.status(201).send({message: "Comentário criado com sucesso", comment});
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({message: err.message});
    }
  }

  async update(request: FastifyRequest, reply: FastifyReply): Promise<{
    message: string,
    comment: Comment
  }>{
    try{
      const { id } = request.query as { id: string };
      const { content } = request.body as { content: string };
      const comment = await CommentService.update(id, content);

      if(!comment) throw new Error("Erro ao tentar atualizar o comentário");
      
      return reply.send({message: "Usuário atualizado com sucesso", comment});
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({message: err.message});
    }
  }
  
  async destroy(request: FastifyRequest, reply: FastifyReply): Promise<{
    message: string,
    comment: Comment
  }>{
   try{
      const { id } = request.query as { id: string };
      const comment = await CommentService.destroy(id);

      if(!comment) throw new Error("Erro ao tentar deletar o comentário");
      
      return reply.send({message: "Comentario deletado com sucesso!", comment});
   }catch(err: any){
    console.log(err);
    return reply.status(500).send({ message: err.message });
   }
  }
}

export default new CommentController();