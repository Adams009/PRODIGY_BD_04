import  Router  from "express"
import deleted from "../controllers/delete-user.js"
import auth from "../middleware/auth.js"


const router = Router()

/**
 * @swagger
 * /profile/delete/{id}:
 *   delete:
 *     summary: Delete user (self-delete only)
 *     tags: [Users]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted
 *       403:
 *         description: Forbidden (not your account)
 */


router.delete('/:id', auth, deleted)

export default router