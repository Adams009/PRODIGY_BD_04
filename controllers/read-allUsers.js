import User from "../model/userModel.js";
import { performance } from "perf_hooks";
import client from "../config/redis-config.js";

const readAll = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;

    let pageNumber = parseInt(page, 10);
    let limitNumber = parseInt(limit, 10);

    if (isNaN(pageNumber) || isNaN(limitNumber) || pageNumber < 1 || limitNumber < 1) {
        return res.status(400).json({ success: false, message: "Invalid pagination parameters" });
    }

    if (limitNumber > 100) limitNumber = 100; // Max limit

    const skip = (pageNumber - 1) * limitNumber;
    const cacheKey = `allUsers:page:${pageNumber}:limit:${limitNumber}`;
    const totalUsersKey = "allUsers:totalUsers";

    try {
        const start = performance.now();
        // Check if this page is cached
        const cacheResults = await client.get(cacheKey);
        if (cacheResults) {
            const end = performance.now();
            const parsedResults = JSON.parse(cacheResults);
            console.log(`Redis cache read: ${(end - start).toFixed(2)}ms`);
            return res.status(200).json({
                success: true,
                page: pageNumber,
                limit: limitNumber,
                totalPages: parsedResults.totalPages,
                totalUsers: parsedResults.totalUsers,
                hasNextPage: pageNumber < parsedResults.totalPages,
                hasPrevPage: pageNumber > 1,
                data: parsedResults.users,
                cache: 'redis',
                responseTime: `${(end - start).toFixed(2)}ms`
            });
        }

        const dbStart = performance.now();
        // Fetch users from DB
        const users = await User.find()
            .skip(skip)
            .limit(limitNumber)
            .select('-password -__v');
        const dbEnd = performance.now();

        if (users.length === 0) {
            return res.status(404).json({ success: false, message: "No users found" });
        }

        // Check if total users count is cached

        let totalUsers = await client.get(totalUsersKey);
        if (!totalUsers) {
            totalUsers = await User.countDocuments();
            await client.setEx(totalUsersKey, "3600", totalUsers.toString()); // cache count for 1 hour
        } else {
            totalUsers = parseInt(totalUsers, 10);
        }

        const totalPages = Math.ceil(totalUsers / limitNumber);

        // Cache the page results

        await client.setEx(
            cacheKey,
            "3600",
            JSON.stringify({ users, totalUsers: totalUsers.toString(), totalPages: totalPages.toString() })
        );

        const end = performance.now();
        console.log(`MongoDB read: ${(dbEnd - dbStart).toFixed(2)}ms, Total response: ${(end - start).toFixed(2)}ms`);
        return res.status(200).json({
            success: true,
            page: pageNumber,
            limit: limitNumber,
            totalPages,
            totalUsers,
            hasNextPage: pageNumber < totalPages,
            hasPrevPage: pageNumber > 1,
            data: users,
            cache: 'mongo',
            responseTime: `${(end - start).toFixed(2)}ms`,
            dbReadTime: `${(dbEnd - dbStart).toFixed(2)}ms`
        });
    } catch (error) {
        console.error("Read all users error:", error);
        return res.status(500).json({ error: "Unexpected Internal Error Occurred" });
    }
};

export default readAll;
