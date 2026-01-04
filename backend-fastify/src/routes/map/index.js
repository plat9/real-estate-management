import { getMapData } from "../../controllers/map/index.js";

/**
 * @param {import("fastify").FastifyInstance} fastify
 */
export const mapRoutes = function (fastify) {
  fastify.get("/", getMapData);
};
