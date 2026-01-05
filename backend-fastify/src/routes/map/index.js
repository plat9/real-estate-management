import { getMapData } from "../../controllers/map/index.js";

/**
 * Map routes plugin
 * @param {import("fastify").FastifyInstance} fastify
 * @param {Object} opts
 * @param {Function} done
 */
export const mapRoutes = function (fastify, opts, done) {
  fastify.get("/", getMapData);
  done();
};
