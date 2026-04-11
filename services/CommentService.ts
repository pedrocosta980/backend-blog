import CommentRepository from "../repository/CommentRepository.js";
import NotificationService from "./NotificationService.js";

class CommentService{
  async all({limit, cursor}: { limit: number, cursor: string }){
    return await CommentRepository.all({ limit, cursor });
  }
  
  async find(where: any){
    const comment = await CommentRepository.find(where);
    return comment;
  }

  async create({ content, postId, userId }: { content: string, postId: string, userId: string }){
    const comment = await CommentRepository.create({content, postId, userId});

    await NotificationService.sendNotification(userId, `Você tem um novo comentário no seu post`)
    
    return comment;
  }

  async update(id: string, content: string){
    const comment = await CommentRepository.update(id, content);
    return comment;
  }

  async destroy(id: string){
    return await CommentRepository.destroy(id);
  }
}

export default new CommentService();