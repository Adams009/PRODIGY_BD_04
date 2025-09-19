const autho = (...roles) => {
  // Returns the middleware function
  return (req, res, next) => {
    try {
      // Check if user exists (authenticated)
      if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      // Check if user's role is allowed
      if (roles.includes(req.user.role)) {
        return next(); // user allowed
      }

      // User is authenticated but not authorized
      return res.status(403).json({ error: "Forbidden: You do not have permission" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Unexpected error in authorization middleware" });
    }
  };
};

export default autho;
