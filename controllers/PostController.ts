import PostRepository from "../repository/PostRepository.js";

type Post = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}

type PaginationResult<T> = {
  items: T[];
  nextCursor: string | null;
  hasMore: boolean;
};

class PostController{
  async all(request: any, reply: any): Promise<PaginationResult<any>>{
    try{
      const { limit, cursor } = request.query as {
        limit: number,
        cursor: string
      }
      const posts = await PostRepository.all({ limit, cursor });
      if(!posts) throw new Error("Erro ao tentar pegar o posts");
      return reply.send(posts);
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({ message: err.message })
    }
  }
  
  async find(request: any, reply: any): Promise<{
    message: string,
    Post: Post
  }>{
    try{
      const { id } = request.query as { id: string };
      const post = await PostRepository.find(id);
      if(!post) return reply.status(404).send({message: "Post não encontrado!"});
      return reply.send(post);
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({ message: err.message })
    }
  }
  async create(request: any, reply: any): Promise<{
    message: string,
    Post: Post
  }>{
    try{
      const { title, content, authorId } = request.body as {
        title: string;
        content: string;
        authorId: string;
      }

      const post = await PostRepository.create({
        title,
        content,
        authorId
      });
      if(!post) throw new Error("Erro ao tentar criar o post");

      return reply.status(201).send({ message: "Post criado com sucesso!", post});
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({message: err.message})
    }
  }
  async update(request: any, reply: any): Promise<{
    message: string,
    Post: Post
  }>{
    try{
      const { id } = request.query as { id: string };
      const { title, content } = request.body as {
        title: string,
        content: string
      }

      const post = await PostRepository.update(id, {
        title, content
      });

      if(!post) throw new Error("Erro ao tentar atualizar o post");

      return reply.send({post, message: "Post atualizado com sucesso!"})
    }catch(err: any) {
      console.log(err);
      return reply.status(500).send({error: err.message})
    }
  }
  async destroy(request: any, reply: any): Promise<{
    message: string,
    Post: Post
  }>{
    try{
      const { id } = request.query as { id: string };
      const post = await PostRepository.destroy(id);
      if(!post) throw new Error("Erro ao tentar deletar o post");

      return reply.send({message: "Post deletado com sucesso!", post})
    }catch(err: any) {
      console.log(err);
      return reply.status(500).send({ message: err.message })
    }
  }
}

export default new PostController();