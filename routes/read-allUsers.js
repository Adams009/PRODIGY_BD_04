import  Router  from "express";
import auth from "../middleware/auth.js"
import readAll from "../controllers/read-allUsers.js";

const router = Router()

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users (paginated)
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of users
 *       404:
 *         description: No users found
 */


router.get('/', auth, readAll)

export default router