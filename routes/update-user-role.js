import Router from 'express'
import auth from '../middleware/auth.js'
import updateUserRole from '../controllers/update-user-role.js'
import autho from '../middleware/autho.js'

const router = Router()

router.put('/:id/role', auth, autho("admin"), updateUserRole)

export default router