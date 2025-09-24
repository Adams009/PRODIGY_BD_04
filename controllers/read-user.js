import mongoose from "mongoose"
import User from "../model/userModel.js"
import client from "../config/redis-config.js";

const read = async (req, res) => {
    const id = req.params.id
    try {
        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({"Bad Request" : "Invalid or missing parameter (ID)"});
        }

        const cacheKey = `user:${id}`;
        const cacheResults = await client.get(cacheKey);
        
        if (cacheResults) {
            const userResponse = JSON.parse(cacheResults);
            return res.status(200).json(userResponse);
        }

        const existingUser = await User.findById(id)
        if (!existingUser) {
            return res.status(404).json({"Not Found" : "User not found"})
        }

        const userResponse = existingUser.toObject()
        if (userResponse && userResponse.password) {
                delete userResponse.password // Remove password
                delete userResponse.__v // Remove __v
        }

        // Cache the result
        await client.setEx(cacheKey, "3600", JSON.stringify(userResponse));

        return res.status(200).json(userResponse)

        } catch  (error){
            return res.status(500).json({error : "Unexpected Internal Error Occurred"})
        }
}

export default read