import { randomBytes } from 'node:crypto';
import RefreshTokenRepository from '../repository/RefreshTokenRepository.js';
import type { RefreshToken } from '../types.js';
import { generateToken } from '../utils/generateToken.js';

class RefreshTokenServices{
  async create(userId: string): Promise<RefreshToken>{
    const token: string = randomBytes(128).toString('hex');
    const refreshToken = await RefreshTokenRepository.create(token, userId);

    return refreshToken;
  }

  async refresh(token: string){
    const refreshToken = await RefreshTokenRepository.findByToken(token);
    if(!refreshToken) throw new Error("Invalid refresh token");

    const newToken = generateToken({
      userId: refreshToken.userId
    });

    const newRefreshToken = (await this.create(refreshToken.userId)).token;

    return {refreshToken: newRefreshToken, token: newToken};
  }

  async delete(token: string){
    const refreshToken = await RefreshTokenRepository.findByToken(token);
    if(!refreshToken) throw new Error("Invalid refresh token");

    return await RefreshTokenRepository.delete(refreshToken.userId);
  }
}

export default new RefreshTokenServices();