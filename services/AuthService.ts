import AuthRepository from "../repository/AuthRepository.js";
import { generateToken } from "../utils/generateToken.js";
import bcrypt from "bcrypt";
import RefreshTokenServices from "./RefreshTokenServices.js";

class AuthService{
  async login(email: string, password: string){
    const user = await AuthRepository.findByEmail(email);
    if(!user) throw new Error("E-mail ou senha incorretos!")
    
    if(!await bcrypt.compare(password, user.password)) 
      throw new Error("E-mail ou senha incorretos!")
    
    const refreshToken = (await RefreshTokenServices.create(user.id)).token;

    const { password: _, ...userWithoutPassword } = user;
    const token = generateToken({
      id: user.id,
      name: user.email
    });
    
    return { 
      refreshToken, 
      token, 
      user: userWithoutPassword, 
      message: "Usuário login com sucesso!" 
    }
  }

  async register(name: string, email: string, password: string){
    const userExist = await AuthRepository.findByEmail(email);
    if(userExist) throw new Error("Usuário já existe")
    
    const passwordHashed = await this.hashPassword(password)
    const user = await AuthRepository.create(name, passwordHashed, email);
    
    const { password: _, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }

  async verifyPassword(
    password: string,
    hash: string
  ): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }
  async hashPassword(password: string){
    const saltRounds = 10;
    const hash = await bcrypt.hash(password, saltRounds);
    return hash;
  }
}

export default new AuthService();