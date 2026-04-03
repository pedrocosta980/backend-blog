import NotificationService from "../services/NotificationService.js";

class NotificationController{
  async sendNotification(request: any, reply: any): Promise<void>{
    const { userId, message } = request.body;
    await NotificationService.sendNotification(userId, message);
    return reply.status(200).send();
  }
  async readAllNotifications(request: any, reply: any): Promise<void>{
    const { userId } = request.params as { userId: string };
    await NotificationService.readAllNotifications(userId);
    return reply.status(200).send();
  }
}

export default new NotificationController();