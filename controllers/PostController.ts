import PostRepository from "../repository/PostRepository.js";

class PostController{
  async all(request: any, reply: any){
    try{
      const { limit, cursor } = request.query as {
        limit: number,
        cursor: string
      }
      const posts = await PostRepository.all({ limit, cursor });
      return reply.send(posts);
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({error: err.message})
    }
  }
  
  async find(request: any, reply: any){
    try{
      const { id } = request.query as { id: string };
      const post = await PostRepository.find(id);
      if(!post) return reply.status(404).send({message: "Post não encontrado!"});
      return reply.send(post);
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({error: err.message})
    }
  }
  async create(request: any, reply: any){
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

      return reply.status(201).send({post, message: "Post criado com sucesso!"});
    }catch(err: any){
      console.log(err);
      return reply.status(500).send({error: err.message})
    }
  }
  async update(request: any, reply: any){
    try {
      const { id } = request.query as { id: string };
      const { title, content } = request.body as {
        title: string,
        content: string
      }

      const post = await PostRepository.update(id, {
        title, content
      })

      return reply.send({post, message: "Post atualizado com sucesso!"})
    } catch (err: any) {
      console.log(err);
      return reply.status(500).send({error: err.message})
    }
  }
  async destroy(request: any, reply: any){
    try {
      const { id } = request.query as { id: string };
      const post = await PostRepository.destroy(id);
      return reply.send({post, message: "Post deletado com sucesso!"})
    } catch (err: any) {
      console.log(err);
      return reply.status(500).send({ error: err.message })
    }
  }
}

export default new PostController();