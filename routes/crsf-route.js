import csrfProtection from '../middleware/csrf-middleware.js';
import Router from 'express'

export const router = Router()

router.get('/', csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});


export default router

