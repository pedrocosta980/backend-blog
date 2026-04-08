import type { 
  FastifyTypedInstance
} from "@/type.js";
import z from "zod";
import CommentController from "../../controllers/CommentController.js";

export default async function CommentRoutes(app: FastifyTypedInstance){
  app.get("/comments", {
    schema: {
      queryString: z.object({
        limit: z.number().optional(),
        cursor: z.string().optional()
      }),
      tags: ["Comments"],
    }
  }, CommentController.all);

  app.get("/comments/", {
    schema:{
      querystring: z.object({
        id: z.string().optional(),
        userId: z.string().optional(),
        postId: z.string().optional(),
      }),
      tags: ["Comments"]
    }
  }, CommentController.find)

  app.post("/comments", {
    schema: {
      tags: ["Comments"],
      body: z.object({
        content: z.string(),
        postId: z.string(),
        userId: z.string()
      })
    }
  }, CommentController.create)

  app.put("/comments/:id", {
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

  app.delete("/comments/:id", {
    schema: {
      params: z.object({
        id: z.string()
      }),
      tags: ["Comments"]
    }
  }, CommentController.destroy)
}