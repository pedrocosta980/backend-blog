import AuthService from "../services/AuthService.js";

class AuthController{
  async login(request: any, reply:any){
    try{
      const { email, password } = request.body as { email: string, password: string };
      const login = await AuthService.login(email, password);
      if(!login) return { message: "Erro ao tentar logar" }
      return reply.status(201).send(login);
    }catch(err: any){
      console.log(err);
      reply.status(401).send({error: err.message})
    }
  }
  async register(request: any, reply: any){
    try{
      const { name, email, password } = request.body as {name: string, email: string, password:string};
      const register = await AuthService.register(name, email, password);
      if(!register) return { message: "Erro ao tentar logar" }
      return reply.status(201).send({message: "Usuário registrado com sucesso!", register })
    }catch(err: any){
      console.log(err);
      reply.status(409).send({error: err.message})
    }
  }
}

export default new AuthController()