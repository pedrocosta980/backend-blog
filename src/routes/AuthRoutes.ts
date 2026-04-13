// biome-ignore assist/source/organizeImports: keep custom import order
import type { 
  FastifyTypedInstance
} from "@/type.js";
import z from "zod";
import AuthController from "@controllers/AuthController.js";
import RefreshTokenController from "@controllers/RefreshTokenController.js";

export default async function AuthRoutes(app: FastifyTypedInstance){
  app.post("/login",{
    config: {
      rateLimit: {
        max: 5,
        timeWindow: "1 minute"
      }
    },
    schema: {
      tags: ["auth"],
      description: "Log in",
      body: z.object({
        password: z.string(),
        email: z.email()
      }),
    }
  }, AuthController.login);

  app.post("/register",{
    config: {
      rateLimit: {
        max: 5,
        timeWindow: "1 minute"
      }
    },
    schema: {
      tags: ["auth"],
      description: "Register",
      body: z.object({
        name: z.string(),
        email: z.email(),
        password: z.string(),
      }),
    }
  }, AuthController.register);

  app.post("/refresh",{
    config: {
      rateLimit: {
        max: 5,
        timeWindow: "5 minute"
      }
    },
    schema: {
      tags: ["auth"],
      description: "Refresh token",
      body: z.object({
        token: z.string()
      }),
    }
  }, RefreshTokenController.create);
}