import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import { jwtRefreshSecret, jwtSecret } from '../config/index.js';

const ACCESS_EXPIRES = '1h';
const REFRESH_EXPIRES = '7d';

const signAccess = (user) => jwt.sign({ id: user._id, role: user.role, email: user.email }, jwtSecret, { expiresIn: ACCESS_EXPIRES });
const signRefresh = (user) => jwt.sign({ id: user._id }, jwtRefreshSecret, { expiresIn: REFRESH_EXPIRES });

/**
 * Registers a user with hashed password.
 */
export const register = async ({ email, password, name, role = 'applicant' }) => {
  const existing = await User.findOne({ email });
  if (existing) throw new Error('User already exists');
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashed, name, role });
  return user;
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid credentials');
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('Invalid credentials');
  const accessToken = signAccess(user);
  const refreshToken = signRefresh(user);
  user.refreshToken = refreshToken;
  await user.save();
  return { user, accessToken, refreshToken };
};

export const refresh = async (token) => {
  const decoded = jwt.verify(token, jwtRefreshSecret);
  const user = await User.findById(decoded.id);
  if (!user || user.refreshToken !== token) throw new Error('Invalid refresh token');
  const accessToken = signAccess(user);
  const refreshToken = signRefresh(user);
  user.refreshToken = refreshToken;
  await user.save();
  return { accessToken, refreshToken };
};

export const logout = async (userId) => {
  await User.findByIdAndUpdate(userId, { refreshToken: null });
};

