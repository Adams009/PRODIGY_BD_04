import Router from 'express'
import auth from '../middleware/auth.js'
import autho from '../middleware/autho.js'
import bulkDeleteUsers from '../controllers/bulk-delete-users.js'

const router = Router()

/**
 * @swagger
 * /users/delete:
 *   delete:
 *     summary: Bulk delete users (admin only)
 *     tags: [Admin]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - ids
 *             properties:
 *               ids:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Users deleted successfully
 *       400:
 *         description: Invalid IDs
 */


router.delete('/', auth, autho("admin"), bulkDeleteUsers)

export default router