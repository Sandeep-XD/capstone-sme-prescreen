const roleMiddleware = (roles = []) => (req, res, next) => {
  if (!roles.length) return next();
  if (!req.user) return res.status(401).json({ success: false, error: { message: 'Unauthorized' } });
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, error: { message: 'Forbidden' } });
  }
  return next();
};

export default roleMiddleware;

