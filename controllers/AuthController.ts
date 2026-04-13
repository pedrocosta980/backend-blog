import type { Role } from "../generated/prisma/enums.js";
import AuthService from "../services/AuthService.js";

type Login = {
  refreshToken: string;
  token: string;
  user: {
    email: string;
    id: string;
    name: string;
    role: Role;
    createdAt: Date;
    updatedAt: Date;
  };
  message: string;
}

type Register = {
  email: string;
  id: string;
  name: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

class AuthController{
  async login(request: any, reply:any): Promise<Login>{
    try{
      const { email, password } = request.body as { email: string, password: string };
      const login = await AuthService.login(email, password);
      if(!login) throw new Error("Erro ao tentar fazer login");
      return reply.status(201).send({ message: "Login feito com sucesso!", login });
    }catch(err: any){
      console.log(err);
      return reply.status(401).send({ message: err.message })
    }
  }
  
  async register(request: any, reply: any): Promise<Register>{
    try{
      const { name, email, password } = request.body as {name: string, email: string, password:string};
      const register = await AuthService.register(name, email, password);
      if(!register) throw new Error("Erro ao tentar registrar usuário");
      return reply.status(201).send({ message: "Usuário registrado com sucesso!", register })
    }catch(err: any){
      console.log(err);
      return reply.status(409).send({ message: err.message })
    }
  }
}

export default new AuthController()