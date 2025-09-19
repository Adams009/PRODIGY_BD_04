import  Router  from "express"
import  update  from '../controllers/update-user.js'
import auth from "../middleware/auth.js"

const router = Router()

router.put('/:id', auth, update)

export default router