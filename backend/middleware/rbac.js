// middleware/rbac.js
export const requireRole =
  (...allowedRoles) =>
  (req, res, next) => {
    const role = req.user?.role;
    if (!role) return res.status(403).json({ message: "No role" });
    if (allowedRoles.includes(role)) return next();
    return res.status(403).json({ message: "Forbidden" });
  };

// example of ownership check factory: passes a function that returns true/false
export const requirePermission = (checkerFn) => async (req, res, next) => {
  try {
    const allowed = await checkerFn(req); // e.g. checks DB
    if (allowed) return next();
    return res.status(403).json({ message: "Forbidden" });
  } catch (err) {
    next(err);
  }
};
