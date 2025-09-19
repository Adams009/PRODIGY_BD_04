import searchUsers from '../controllers/search-users.js'
import  Router  from "express"
import auth from "../middleware/auth.js"

const router = Router()

router.get('/', auth, searchUsers)

export default router