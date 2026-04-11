// biome-ignore assist/source/organizeImports: keep custom import order
import type { 
  FastifyTypedInstance
} from "@/type.js";
import z from "zod";
import PostController from "../../controllers/PostController.js";

export default async function PostRoutes(app: FastifyTypedInstance){
  app.get("/", {
    schema: {
      querystring: z.object({
        limit: z.number().default(10),
        cursor: z.string().default("")
      }),
      tags: ["Posts"]
    }
  }, PostController.all);

  app.get("/:id", {
    schema: {
      querystring: z.object({
        id: z.string(),
      }),
      tags: ["Posts"]
    }
  }, PostController.find);
  
  app.post("/", {
    schema: {
      body: z.object({
        title: z.string(),
        content: z.string(),
        authorId: z.string()
      }),
      tags: ["Posts"]
    }
  }, PostController.create);

  app.put("/:id", {
    schema: {
      querystring: z.object({
        id: z.string(),
      }),
      body: z.object({
        title: z.string(),
        content: z.string()
      }),
      tags: ["Posts"]
    }
  }, PostController.update)

  app.delete("/:id", {
    schema: {
      querystring: z.object({
        id: z.string(),
      }),
      tags: ["Posts"]
    }
  }, PostController.destroy)
}