
import express from 'express'
import cors from 'cors';
import cookieParser from 'cookie-parser';
// import csrf from "csurf";
import helmet from "helmet";

import connectDB from './config/mongoose-config.js'
import ENV from './config/env-config.js'
import csrfProtection from './middleware/csrf-middleware.js';

const app = express()

connectDB();

app.use(helmet())
app.use(cookieParser());
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// app.use(cors());

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// const csrfProtection = csrf({ cookie: true });
// app.use(csrfProtection);


// app.get("/csrf-token", csrfProtection, (req, res) => {
//   res.json({ csrfToken: req.csrfToken() });
// });


import createRouter from './routes/create-user.js'
import readRouter from './routes/read-user.js'
import updateRouter from './routes/update-user.js'
import deleteRouter from './routes/delete-user.js'
import loginRouter from './routes/login-user.js'
import searchRouter from './routes/search-users.js'
import readAllRouter from './routes/read-allUsers.js'
import updateUserRoleRouter from './routes/update-user-role.js'
import bulkDeleteUsersRouter from './routes/bulk-delete-users.js'
import csrfRoute from './routes/crsf-route.js'

app.use('/api/csrf-token', csrfRoute)

app.use('/api/register', csrfProtection, createRouter)
app.use('/api/users', readAllRouter)
app.use('/api/profile', readRouter)
app.use('/api/search', searchRouter)
app.use('/api/profile/update', csrfProtection, updateRouter)
app.use('/api/profile/delete', csrfProtection, deleteRouter)
app.use('/api/login', csrfProtection, loginRouter)
app.use('/api/users/:id/role', csrfProtection, updateUserRoleRouter)
app.use('/api/users/delete', csrfProtection, bulkDeleteUsersRouter)

const PORT = ENV.PORT

app.listen(PORT, () => {
  console.log(`APP running on port ${PORT}`)
})