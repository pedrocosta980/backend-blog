import type { FastifyTypedInstance } from "@/type.js";
import AuthRoutes from "./AuthRoutes.js";
import CommentRoutes from "./CommentRoutes.js";
import PostRoutes from "./PostRoutes.js";
import NotificationRoutes from "./NotificationRoutes.js";

export default async function routes(app: FastifyTypedInstance){
  // app.register(UserRoutes, { prefix: "/users" });
  app.register(AuthRoutes, { prefix: "/auth"})
  app.register(CommentRoutes, { prefix: "/comments" })
  app.register(PostRoutes, { prefix: "/posts" })
  app.register(NotificationRoutes, { prefix: "/notifications" })
}

