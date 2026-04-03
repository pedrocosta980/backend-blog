import type { User } from "../generated/prisma/client.js"
import { prisma } from "../lib/prisma.js"

class AuthRepository{
  async findByEmail(email: string){
    return await prisma.user.findUnique({
      where: {email}, 
    })
  }

  async create(name: string, password: string, email: string): Promise<User>{
    return await prisma.user.create({data: {name, password, email}});
  }
  
  async update(id: string, {
    name, password, email
  }: {name: string, password: string, email: string}): Promise<User>{
    return await prisma.user.update({
      where: {id},
      data: {name, password, email}
    });
  }

  async destroy(id: string): Promise<User>{
    return await prisma.user.delete({ where: {id} });
  }
}

export default new AuthRepository()