import  Router  from "express"
import deleted from "../controllers/delete-user.js"
import auth from "../middleware/auth.js"
import autho from "../middleware/autho.js"


const router = Router()

router.delete('/:id', auth, deleted)

export default router