import mongoose from "mongoose";
import User from "../model/userModel.js";
import client from "../config/redis-config.js";

const bulkDeleteUsers = async (req, res) => {
    const { ids } = req.body; // expects an array of user IDs
    try {
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ error: "No user IDs provided for bulk delete" });
        }
        // Validate all IDs
        const invalidIds = ids.filter(id => !mongoose.Types.ObjectId.isValid(id));
        if (invalidIds.length > 0) {
            return res.status(400).json({ error: `Invalid user IDs: ${invalidIds.join(", ")}` });
        }
        const result = await User.deleteMany({ _id: { $in: ids } });

         // ...after successful user update or delete...
        // Invalidate cache
        const keys = await client.keys('allUsers:page:*');
        for (const key of keys) {
            await client.del(key);
        }
        
        await client.del('allUsers:totalUsers')

        const deleteUserKeys = ids.map(id => `user:${id}`);
        for (const key of deleteUserKeys) {
            await client.del(key);
        }

        const searchKeys = await client.keys('searchUsers:*');
        for (const key of searchKeys) {
            await client.del(key);
        }

        return res.status(200).json({ message: "Users deleted successfully", deletedCount: result.deletedCount });
    } catch (error) {
        return res.status(500).json({ error: "Unexpected Internal Error Occurred" });
    }
};

export default bulkDeleteUsers;
