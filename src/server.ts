import { fastify } from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  jsonSchemaTransform,
  type ZodTypeProvider 
} from "fastify-type-provider-zod";
import { fastifySwagger } from "@fastify/swagger";
import { fastifyCors } from "@fastify/cors";
import ScalaApiReference from "@scalar/fastify-api-reference";
import routes from "./routes/index.js";
import worker from "../utils/notification/notificationWorker.js";
import { setupWebsocket } from "../utils/notification/socket.server.js";

worker();

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifyCors, {
  origin: true,
  methods: ["GET", "POST", "DELETE", "OPTIONS", "PUT", "PATCH"],
  credentials: true
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Webhook Inspector API",
      description: "API for capturing and inspecting webhook requests",
      version: "1.0.0"
    },
  },
  transform: jsonSchemaTransform
})
app.setErrorHandler((error: Error, _, reply) => {
  reply.status(500).send({ message: error.message });
});
app.register(setupWebsocket)
app.register(routes, { prefix: "/api"})

app.register(ScalaApiReference, { routePrefix: "/docs"});



app.listen({ port: 3333, host: "0.0.0.0" }).then(() => {
	console.log("👍👍👌 HTTP server running on http://localhost:3333");
	console.log("📚📚 Documentation available at http://localhost:3333/docs");
});
