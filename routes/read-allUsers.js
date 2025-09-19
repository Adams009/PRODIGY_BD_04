import  Router  from "express";
import auth from "../middleware/auth.js"
import readAll from "../controllers/read-allUsers.js";

const router = Router()

router.get('/', auth, readAll)

export default router