import jwt from 'jsonwebtoken';
import { jwtSecret } from '../config/index.js';
import User from '../models/user.model.js';

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(' ')[1] || req.cookies?.accessToken;
  if (!token) return res.status(401).json({ success: false, error: { message: 'Unauthorized' } });
  try {
    const decoded = jwt.verify(token, jwtSecret);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ success: false, error: { message: 'User not found' } });
    req.user = { id: user._id.toString(), role: user.role, email: user.email };
    return next();
  } catch (err) {
    return res.status(401).json({ success: false, error: { message: 'Invalid token' } });
  }
};

export default authMiddleware;

