import mongoose from "mongoose";
import User from "../model/userModel.js";
import client from "../config/redis-config.js";

const updateUserRole = async (req, res) => {

    const id = req.params.id;
    const { role } = req.body;
    try {

        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "Invalid or missing parameter (ID)" });
        }
        if (!role || typeof role !== "string" || !["user", "admin"].includes(role.toLowerCase())) {
            return res.status(400).json({ error: "Role must be 'user' or 'admin'" });
        }
        if (req.user.role !== "admin") {
            return res.status(403).json({ error: "Only admins can update user roles" });
        }
        
        const updatedUser = await User.findByIdAndUpdate(
            id,
            { role: role.toLowerCase() },
            { new: true, runValidators: true }
        );
        if (!updatedUser) {
            return res.status(404).json({ error: "User not found" });
        }

        // ...after successful user update or delete...
        // Invalidate cache
        const keys = await client.keys('allUsers:page:*');
        for (const key of keys) {
            await client.del(key);
        }
        
        await client.del('allUsers:totalUsers')
        await client.del(`user:${id}`);


        const searchKeys = await client.keys('searchUsers:*');
        for (const key of searchKeys) {
            await client.del(key);
        }

        // Exclude sensitive fields from the response

        const { password, __v, ...userResponse } = updatedUser.toObject();
        return res.status(200).json({ message: "User role updated successfully", user: userResponse });
    } catch (error) {
        console.error("Error updating user role:", error);
        return res.status(500).json({ error: "Unexpected Internal Error Occurred" });
    }
};

export default updateUserRole;
