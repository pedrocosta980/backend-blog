import type { 
  FastifyTypedInstance
} from "@/type.js";
import z from "zod";
import CommentController from "../../controllers/CommentController.js";

export default async function CommentRoutes(app: FastifyTypedInstance){
  app.get("/", {
    schema: {
      queryString: z.object({
        limit: z.number().optional(),
        cursor: z.string().optional()
      }),
      tags: ["Comments"],
    }
  }, CommentController.all);

  app.get("/get", {
    schema:{
      querystring: z.object({
        id: z.string().optional(),
        userId: z.string().optional(),
        postId: z.string().optional(),
      }),
      tags: ["Comments"]
    }
  }, CommentController.find)

  app.post("/", {
    schema: {
      tags: ["Comments"],
      body: z.object({
        content: z.string(),
        postId: z.string(),
        userId: z.string()
      })
    }
  }, CommentController.create)

  app.put("/:id", {
    schema: {
      params: z.object({
        id: z.string()
      }),
      body: z.object({
        content: z.string()
      }),
      tags: ["Comments"],
    }
  }, CommentController.update)

  app.delete("/:id", {
    schema: {
      params: z.object({
        id: z.string()
      }),
      tags: ["Comments"]
    }
  }, CommentController.destroy)
}