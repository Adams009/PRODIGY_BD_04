import User from "../model/userModel.js";
import client from "../config/redis-config.js";
import { performance } from "perf_hooks";

const searchUsers = async (req, res) => {
    try {
        const { name, email } = req.query;
        let query = {};
        if (name) {
            query.name = { $regex: name, $options: "i" };
        }
        if (email) {
            query.email = { $regex: email, $options: "i" };
        }

        const cacheKey = `searchUsers:name:${name || ""}:email:${email || ""}`;
        const start = performance.now();
        const cacheResults = await client.get(cacheKey);
        if (cacheResults) {
            const end = performance.now();
            const parsedResults = JSON.parse(cacheResults);
            console.log(`Redis cache read: ${(end - start).toFixed(2)}ms`);
            return res.status(200).json({
                success: true,
                data: parsedResults,
                cache: "redis",
                responseTime: `${(end - start).toFixed(2)}ms`
            });
        }

        const dbStart = performance.now();
        const users = await User.find(query, { password: 0, __v: 0 });
        const dbEnd = performance.now();

        // Cache the search results for 10 minutes
        await client.setEx(cacheKey, "600", JSON.stringify(users));
        const end = performance.now();

        console.log(`MongoDB read: ${(dbEnd - dbStart).toFixed(2)}ms, Total response: ${(end - start).toFixed(2)}ms`);
        return res.status(200).json({
            success: true,
            data: users,
            cache: "mongo",
            responseTime: `${(end - start).toFixed(2)}ms`,
            dbReadTime: `${(dbEnd - dbStart).toFixed(2)}ms`
        });
    } catch (error) {
        return res.status(500).json({ error: "Unexpected Internal Error Occurred" });
    }
};

export default searchUsers;
