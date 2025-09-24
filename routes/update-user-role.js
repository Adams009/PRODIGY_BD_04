import Router from 'express'
import auth from '../middleware/auth.js'
import updateUserRole from '../controllers/update-user-role.js'
import autho from '../middleware/autho.js'

const router = Router()

/**
 * @swagger
 * /users/{id}/role:
 *   put:
 *     summary: Update a user's role (admin only)
 *     tags: [Admin]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - role
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [user, admin]
 *     responses:
 *       200:
 *         description: Role updated
 *       403:
 *         description: Forbidden
 */


router.put('/:id/role', auth, autho("admin"), updateUserRole)

export default router