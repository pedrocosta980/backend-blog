// biome-ignore assist/source/organizeImports: keep custom import order
import type { 
  FastifyTypedInstance
} from "@/type.js";
import z from "zod";

export default async function CommentRoutes(app: FastifyTypedInstance){
  app.get("/", (request, reply)=>{
    reply.send("Hello World");
  })
}