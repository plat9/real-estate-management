/**
 * Middleware to check if the authenticated user has admin role
 * Use this to protect admin-only routes
 * 
 * @param {import("fastify").FastifyRequest} req
 * @param {import("fastify").FastifyReply} res
 */
export const requireAdmin = async function (req, res) {
    try {
        // First verify the user is authenticated (done by fastify.authenticate)
        await req.jwtVerify();
        const user_id = req.user.id;

        // Import User model
        const { User } = await import("../models/user.js");

        // Get the user from database
        const user = await User.findOne({ user_id });

        if (!user) {
            return res.status(401).send({
                message: "Error: User not found."
            });
        }

        // Check if user has admin role
        if (user.role !== "admin") {
            return res.status(403).send({
                message: "Error: Access denied. Admin privileges required."
            });
        }

        // User is admin, continue to route handler
        req.user.role = user.role;
    } catch (err) {
        return res.send(err);
    }
};
