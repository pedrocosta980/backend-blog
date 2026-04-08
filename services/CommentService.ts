import CommentRepository from "../repository/CommentRepository.js";
import NotificationService from "./NotificationService.js";

class CommentService{
  async all({limit, cursor}: { limit: number, cursor: string }){
    const comments = await CommentRepository.all({ limit, cursor });
    return comments;
  }
  async find(where: { postId: string | "", userId: string | "", id: string | "" }){
    const comment = await CommentRepository.find(where);
    return comment;
  }
  async create({ content, postId, userId }: { content: string, postId: string, userId: string }){
    const comment = await CommentRepository.create({content, postId, userId});

    await NotificationService.sendNotification(userId, `Você tem um novo comentário no post ${postId}`)
    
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