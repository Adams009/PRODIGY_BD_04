import  Router  from "express"
import  update  from '../controllers/update-user.js'
import auth from "../middleware/auth.js"

const router = Router()

/**
 * @swagger
 * /profile/update/{id}:
 *   put:
 *     summary: Update user (self-update only)
 *     tags: [Users]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               age:
 *                 type: number
 *     responses:
 *       200:
 *         description: User updated successfully
 *       403:
 *         description: Forbidden (not your account)
 */


router.put('/:id', auth, update)

export default router