
import express from 'express'
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from "helmet";

import connectDB from './config/mongoose-config.js'
import ENV from './config/env-config.js'
import { swaggerUi, swaggerSpec } from './config/swagger.js';
const app = express()

// app.set('trust proxy', 1);
connectDB();


app.use(helmet())
app.use(cookieParser());
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(cors({
  origin: 'http://localhost:3000', // Replace with your frontend URL
  credentials: true
}));


import createRouter from './routes/create-user.js'
import readRouter from './routes/read-user.js'
import updateRouter from './routes/update-user.js'
import deleteRouter from './routes/delete-user.js'
import loginRouter from './routes/login-user.js'
import searchRouter from './routes/search-users.js'
import readAllRouter from './routes/read-allUsers.js'
import updateUserRoleRouter from './routes/update-user-role.js'
import bulkDeleteUsersRouter from './routes/bulk-delete-users.js'

app.use('/api/register', createRouter)
app.use('/api/users', readAllRouter)
app.use('/api/profile', readRouter)
app.use('/api/search', searchRouter)
app.use('/api/profile/update', updateRouter)
app.use('/api/profile/delete',  deleteRouter)
app.use('/api/login', loginRouter)
app.use('/api/users/:id/role', updateUserRoleRouter)
app.use('/api/users/delete',  bulkDeleteUsersRouter)

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// app.use((err, req, res, next) => {
//   if (err.code === 'EBADCSRFTOKEN') {
//     console.log('CSRF token error!');
//     console.log('Headers:', req.headers);
//     console.log('Cookies:', req.cookies);
//     return res.status(403).json({ error: 'Invalid CSRF token' });
//   }
//   next(err);
// });


const PORT = ENV.PORT

app.listen(PORT, () => {
  console.log(`APP running on port ${PORT}`)
})