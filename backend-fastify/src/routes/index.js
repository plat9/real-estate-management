import mongoose from "mongoose";
import { usersRoutes } from "./users/index.js";
import { authRoutes } from "./auth/index.js";
import { propertiesRoutes } from "./properties/index.js";
import { enquiriesRoutes } from "./enquiries/index.js";
import { activitiesRoutes } from "./activity/index.js";
import { notificationsRoutes } from "./notifications/index.js";
import { mapRoutes } from "./map/index.js";

/**
 * 
 * @param {import("fastify").FastifyInstance} fastify 
 */
export const setFastifyRoutes = function (fastify) {
  fastify.get("/", (_, res) => {
    console.log("GET Request at base '/'");
    res.send(true);
  });

  // Simple DB health check
  fastify.get("/health/db", (_, res) => {
    const state = mongoose.connection.readyState;
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    const stateText = states[state] ?? state;

    res.send({
      connected: state === 1,
      state: stateText,
    });
  });

  fastify.register(usersRoutes, { prefix: "/users" });
  fastify.register(authRoutes, { prefix: "/auth" });
  fastify.register(propertiesRoutes, { prefix: "/properties" });
  fastify.register(enquiriesRoutes, { prefix: "/enquiries" });
  fastify.register(activitiesRoutes, { prefix: "/activities"});
  fastify.register(notificationsRoutes, { prefix: "/notifications"});
  fastify.register(mapRoutes, { prefix: "/map" });
};
