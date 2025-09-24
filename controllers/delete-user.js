import mongoose from "mongoose";
import User from "../model/userModel.js";
import client from "../config/redis-config.js";

const deleted = async (req, res) => {
    const id = req.params.id
    try {
        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ "Bad Request": "Invalid or missing parameter (ID)" });
        }

        const existingUser = await User.findById(id)
        if (!existingUser) {
            return res.status(404).json({"Not Found" : "User not found"})
        }

        if (req.user.id !== id && req.user.role !== "admin") {
        return res.status(403).json({ "Forbidden": "You are not allowed to delete this user" });
        }

        const deletedUser = await User.findByIdAndDelete(id)
        if (deletedUser && deletedUser.password) {
                delete deletedUser.password // Remove password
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

        return res.status(200).json({
            "message" : "User deleted successfully",
            "deletedUser" : deletedUser
        })
    } catch (error) {
        console.error("Delete user error:", error); // Log the error
        return res.status(500).json({ error: "Unexpected Internal Error Occurred" });
    }

}

export default deleted