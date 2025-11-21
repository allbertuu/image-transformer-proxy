import { FastifyPluginAsync } from "fastify";

const root: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.get("/", async (request, reply) => {
    reply.send({ message: "Welcome to the Image Transformer Proxy!" });
  });
};

export default root;
