import User from "../model/userModel.js"
import argon from "argon2"
import jwt from "jsonwebtoken"
import ENV from "../config/env-config.js"
import crypto from 'crypto'
const login = async (req, res) => {
    try {

        const {email, password} = req.body

        if (!email || typeof email != 'string') {
            return res.status(400).json({"error": "Email must be a string and it must be provided"})
        }

        if (!password || typeof password != 'string') {
            return res.status(400).json({"error": "Password must be a string, and it must be provided"})
        }

        const trimEmail = email.toLowerCase()

        const existingUser = await User.findOne({ email : trimEmail})
        if (!existingUser) {
            return res.status(401).json({"error" : "invalid credential"})
        }

        const passwordCheck = await argon.verify(existingUser.password, password)
        if (!passwordCheck) {
            return res.status(401).json({"error" : "invalid credential"})
        }

        const {password : pw, ...userResponse} = existingUser.toObject()

        const token = jwt.sign(
            {
                id : existingUser._id,
                role : existingUser.role
            },
            ENV.JWT,
            { expiresIn: "1h" }
        )

    res.cookie("token", token, {
        httpOnly: true,
        secure: false, //process.env.NODE_ENV === "production", // only true in prod
        sameSite: 'Lax', //Lax' in dev, 'Strict' in prod
        maxAge: 15 * 60 * 1000, // 15 minutes
    });

        // const csrfToken = crypto.randomBytes(24).toString("hex");
        // res.cookie("csrfToken", csrfToken, {
        //         httpOnly: false,  // frontend can read this
        //         secure: process.env.NODE_ENV === "production",
        //         sameSite: "lax",
        //         maxAge: 60 * 60 * 1000
        // });


        return res.status(200).json({
            "message" : "Login successful",
            "user" : userResponse,
            token
        })

    } catch (error) {
        console.error("User login error:", error);
        return res.status(500).json({
            "error" : "Unexpected Internal Error Occurred",
        })
    }
}




export default login