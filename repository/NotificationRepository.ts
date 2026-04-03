import { prisma } from "../lib/prisma.js";

type Notification = {
  id: string,
  message: string,
  read: boolean,
  userId: string,
  createdAt: Date,
  updatedAt: Date
}

class NotificationRepository{
  async create(
    {userId, message}: 
    {userId: string; message: string}
  ): Promise<Notification>{
    return await prisma.notification.create({
      data:{
        userId,
        message
      }
    })
  }
  async updateMany(
    where: { userId: string },
    data: { read: boolean }
  ): Promise<void>{
    await prisma.notification.updateMany({
      where,
      data
    })
  }

  async deleteNotification(notificationId: string): Promise<Notification>{
    return await prisma.notification.delete({
      where: {id: notificationId }
    });
  }
}

export default new NotificationRepository();