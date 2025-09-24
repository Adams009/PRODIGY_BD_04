import mongoose from "mongoose";
import User from "../model/userModel.js";
import client from "../config/redis-config.js";

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
const update = async (req, res) => {
    const id = req.params.id
    try {

        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
                    return res.status(400).json({"Bad Request" : "Invalid or missing parameter (ID)"});
        }
        const existingUser = await User.findById(id)
        if (!existingUser) {
            return res.status(404).json({"error" : "User not found"})
        }

        if (req.user.id !== id) {
            return res.status(403).json({ "Forbidden": "You are not allowed to update this user" });
        }

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({"error": "No data provided for update"});
        }

        const {name, email, age} = req.body

        if (name && typeof name != 'string') {
            return res.status(400).json({"error": "Name must be a string"})
        }
        
        if (email && typeof email != 'string') {
            return res.status(400).json({"error": "Email must be a string"})
        }
    
        if (age !== undefined && (typeof age !== 'number' || age < 0 || Number.isNaN(age)))  {
             return res.status(400).json({"error": "Age must be a number"})
        } 

        if (email && !isValidEmail(email.toLowerCase())) {
            return res.status(400).json({"error": "Invalid email format"});
        }

        const dataToUpdate = []
        if (name) dataToUpdate.push({name})
        if (email) {
            const trimEmail = email.toLowerCase()
            dataToUpdate.push({email : trimEmail})
        }


        if (dataToUpdate.length > 0) {
            const existingUpdate = await User.findOne({ 
                $or : dataToUpdate,
                _id: { $ne: id }    
            })
            if (existingUpdate) {
                if (existingUpdate.name === name) {
                    return res.status(409).json({ error: `Name already exists` });
                }
                if (existingUpdate.email === email.toLowerCase()) {
                    return res.status(409).json({ error: `Email already exists` });
                }
            }
        }


        let newUpdate = {}
        if (name) newUpdate.name = name
        if (email) {
            const trimEmail = email.toLowerCase()
            newUpdate.email = trimEmail
        }
        if (age !== undefined) newUpdate.age = age

        const updatedUser = await User.findByIdAndUpdate(id, newUpdate, 
            {   
                new: true ,
                runValidators: true
            }
        )

        // ...after successful user update or delete...
        // Invalidate cache
        const keys = await client.keys('allUsers:page:*');
        for (const key of keys) {
            await client.del(key);
        }

        const searchKeys = await client.keys('searchUsers:*');
        for (const key of searchKeys) {
            await client.del(key);
        }

        await client.del('allUsers:totalUsers');

        await client.del(`user:${id}`);
        

        const {__v, password : pw, ...userResponse} = updatedUser.toObject()

        return res.status(200).json({
            "message" : "User updated successfully",
            "user" : userResponse
        })

    } catch (error) {
        return res.status(500).json({
            "error" : "Unexpected Internal Error Occurred",
            "details": error.message
        })
    }
}


export default update