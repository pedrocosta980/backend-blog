// biome-ignore assist/source/organizeImports: keep custom import order
import type { 
  FastifyTypedInstance
} from "@/type.js";
import z from "zod";
import NotificationController from "../../controllers/NotificationController.js";

export default async function NotificationRoutes(app: FastifyTypedInstance){
  app.post("/notifications", {
    schema: {
      body: z.object({
        userId: z.string(),
        message: z.string()
      })
    }
  }, NotificationController.sendNotification)
}