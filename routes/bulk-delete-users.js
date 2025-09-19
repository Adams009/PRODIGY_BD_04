import Router from 'express'
import auth from '../middleware/auth.js'
import autho from '../middleware/autho.js'
import bulkDeleteUsers from '../controllers/bulk-delete-users.js'

const router = Router()

router.delete('/', auth, autho("admin"), bulkDeleteUsers)

export default router