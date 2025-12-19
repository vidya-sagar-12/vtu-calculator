module.exports = (req, res, next) => {
  // authMiddleware must run first
  if (!req.user || !req.user.role) {
    return res.status(401).json({
      message: "Unauthorized: user not authenticated"
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access only"
    });
  }

  next();
};
