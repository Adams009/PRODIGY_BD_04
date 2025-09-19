import Router from "express";

import login from "../controllers/login-user.js";

const router = Router();

router.post('/', login)

export default router