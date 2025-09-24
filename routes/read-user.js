import  Router  from "express"
import read from "../controllers/read-user.js"
import auth from "../middleware/auth.js"

const router = Router()

/**
 * @swagger
 * /profile/{id}:
 *   get:
 *     summary: Get single user by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User found
 *       404:
 *         description: User not found
 */


router.get('/:id', auth, read)

export default router