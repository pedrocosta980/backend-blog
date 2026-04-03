import { prisma } from "../lib/prisma.js";
import type { RefreshToken } from "../types.js";

class RefreshTokenRepository{
  async create(token: string, userId: string): Promise<RefreshToken>{
    if (await this.userHasRefreshToken(userId))
      await this.delete(userId);

    const refresh = await prisma.refreshToken.create({data: {token, userId}})

    return refresh;
  }

  async userHasRefreshToken(userId: string): Promise<boolean>{
    return await prisma.refreshToken.findUnique({where: {userId}}) !== null
  }

  async findByToken(token: string): Promise<RefreshToken | null>{
    return await prisma.refreshToken.findUnique({where: {token}})
  }

  async delete(userId: string): Promise<RefreshToken>{
    return await prisma.refreshToken.delete({where: {userId}})
  }
}

export default new RefreshTokenRepository();