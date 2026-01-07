import { requireAdmin } from "../../middleware/admin-check.js";

/**
 * Example route showing how to use admin middleware
 * This route can only be accessed by users with admin role
 */
export const adminOnlyRoutes = function (fastify, opts, done) {

    // Example: Admin-only endpoint to get all users
    fastify.get(
        "/admin/users",
        {
            preValidation: [fastify.authenticate, requireAdmin],
        },
        async (req, res) => {
            try {
                const { User } = await import("../../models/user.js");
                const users = await User.find({}).select("-password");
                return res.status(200).send({ data: users });
            } catch (error) {
                return res.status(500).send({ message: "Error fetching users" });
            }
        }
    );

    // Example: Admin-only endpoint to update user role
    fastify.patch(
        "/admin/users/:user_id/role",
        {
            preValidation: [fastify.authenticate, requireAdmin],
        },
        async (req, res) => {
            try {
                const { user_id } = req.params;
                const { role } = req.body;

                if (!["admin", "user"].includes(role)) {
                    return res.status(400).send({ message: "Invalid role" });
                }

                const { User } = await import("../../models/user.js");
                const user = await User.findOne({ user_id });

                if (!user) {
                    return res.status(404).send({ message: "User not found" });
                }

                user.role = role;
                await user.save();

                return res.status(200).send({
                    message: "User role updated successfully",
                    data: { user_id: user.user_id, role: user.role }
                });
            } catch (error) {
                return res.status(500).send({ message: "Error updating user role" });
            }
        }
    );

    done();
};
