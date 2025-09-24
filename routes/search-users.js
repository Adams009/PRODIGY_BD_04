import searchUsers from '../controllers/search-users.js'
import  Router  from "express"
import auth from "../middleware/auth.js"

const router = Router()

/**
 * @swagger
 * /search:
 *   get:
 *     summary: Search users by name or email
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Search results
 *       500:
 *         description: Internal error
 */


router.get('/', auth, searchUsers)

export default router