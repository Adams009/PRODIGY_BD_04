import  Router  from "express"
import read from "../controllers/read-user.js"
import auth from "../middleware/auth.js"

const router = Router()

router.get('/:id', auth, read)

export default router