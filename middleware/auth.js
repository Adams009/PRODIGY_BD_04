import jwt from 'jsonwebtoken';
import ENV from '../config/env-config.js';

const auth = (req, res, next) => {
    try {
        const cookieToken = req.cookies.token

        if (!cookieToken) {
           return res.status(401).json({ error: "Access denied. No token provided" }); 
        }
        const decoded = jwt.verify(cookieToken, ENV.JWT)
        req.user = decoded
        next()
    } catch (error) {
         return res.status(403).json({ error: "Invalid or expired token." });
    }

}


export default auth