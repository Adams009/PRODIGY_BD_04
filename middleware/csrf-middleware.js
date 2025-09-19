// const csrfMiddleware = (req, res, next) => {
//   const csrfTokenCookie = req.cookies.csrfToken;
//   const csrfTokenHeader = req.headers["x-csrf-token"];

//   if (!csrfTokenCookie || !csrfTokenHeader || csrfTokenCookie !== csrfTokenHeader) {
//     return res.status(403).json({ error: "Invalid CSRF token" });
//   }

//   next();
// };

// export default csrfMiddleware;


// middleware/csrf.js
import csrf from "csurf";

// CSRF protection middleware using cookies
// export it to use in routes or app.js
const csrfProtection = csrf({ 
  cookie: { 
    key: 'csrfToken',
    httpOnly: false, // frontend needs to read it to send in header
    secure: true, //process.env.NODE_ENV === "production",
    sameSite: "None"
  } 
});

export default csrfProtection;
