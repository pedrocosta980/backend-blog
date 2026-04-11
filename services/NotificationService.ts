import NotificationRepository from "../repository/NotificationRepository.js";
import notifications from "../utils/notification/notificationQueue.js";

type Notification = {
  id: string,
  message: string,
  read: boolean,
  userId: string,
  createdAt: Date,
  updatedAt: Date
}

class NotificationService{
  async sendNotification(userId: string, message: string): Promise<void>{
    await this.createNotification(userId, message);

    await notifications.add("notification", {
      userId,
      message: message,
    });
  }
  async createNotification(userId: string, message: string): Promise<Notification>{
    return await NotificationRepository.create({ userId, message });
  }

  async deleteNotification(notificationId: string): Promise<Notification>{
    return await NotificationRepository.deleteNotification(notificationId);
  }
  
  async readAllNotifications(userId: string): Promise<void>{
    await NotificationRepository.updateMany({ userId }, { read: true });
  }
}

export default new NotificationService();