import RefreshTokenServices from "../services/RefreshTokenServices.js";

class RefreshTokenController{
  async create(request: any, reply: any){
    try{
      const { token } = request.body as { token: string }
      return await RefreshTokenServices.refresh(token);
    }catch(err){
      console.log(err)
      return reply.send(err);
    }
  }
}
export default new RefreshTokenController();