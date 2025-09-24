import User from '../model/userModel.js';
import argon from 'argon2';
import client from '../config/redis-config.js';

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
const create = async (req, res) => {
    try {

        const {name, email, age, password, role} = req.body

        if (!name || typeof name != 'string') {
            return res.status(400).json({"error": "Name must be a string and it is required."})
        }
        
        if (!email || typeof email != 'string') {
            return res.status(400).json({"error": "Email must be a string and it is required."})
        }
    
        if (age === undefined || typeof age != 'number' || age < 0 || Number.isNaN(age)) {
            return res.status(400).json({"error": "Age is required and must be a positive number."})
        }

        if (!password || typeof password != 'string' || password.length < 6) {
            return res.status(400).json({"error": "Password must be a string, must be at least 6 characters long and it is required."})
        }

        if (!role || typeof role != 'string' || !['user', 'admin'].includes(role.toLowerCase())) {
            return res.status(400).json({"error": "Role must be a string and it is required."})
        }

        const trimEmail = email.toLowerCase()

        if (!isValidEmail(trimEmail)) {
            return res.status(400).json({"error": "Invalid email format"});
        }

        const existingUser = await User.findOne({ $or : [{name},{ email : trimEmail}]})

        if (existingUser) {
            if (existingUser.name === name) {
                return res.status(409).json({ error: `Name already exists` });
            }
            if (existingUser.email === trimEmail) {
                return res.status(409).json({ error: `Email already exists` });
            }
        }

        const hashpassword = await argon.hash(password)

        const createdUser = await User.create({
            name,
            email: trimEmail,
            age,
            password : hashpassword,
            role : role.toLowerCase(),
            status : 'active'
        })

         // ...after successful user update or delete...
        // Invalidate cache
        const keys = await client.keys('allUsers:page:*');
        for (const key of keys) {
            await client.del(key);
        }
        
        await client.del('allUsers:totalUsers')

        const {__v, password : pw, ...userResponse} = createdUser.toObject()

        return res.status(201).json({
            'message' : "User created successfully",
            "user" : userResponse
        })

    } catch (error) {
        console.error("User creation error:", error);
        return res.status(500).json({
            "error" : "Unexpected Internal Error Occurred"
        })
    }
}


export default create