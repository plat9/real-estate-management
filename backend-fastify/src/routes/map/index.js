import { getMapData } from "../../controllers/map/index.js";

/**
 * Map routes plugin
 * @param {import("fastify").FastifyInstance} fastify
 * @param {Object} opts
 */
export async function mapRoutes(fastify, opts) {
  fastify.get("/", getMapData);
}
