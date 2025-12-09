import { register, login, refresh, logout } from '../services/auth.service.js';

export const registerController = async (req, res, next) => {
  try {
    const user = await register(req.body);
    res.status(201).json({ success: true, data: { user } });
  } catch (err) {
    next(err);
  }
};

export const loginController = async (req, res, next) => {
  try {
    const { user, accessToken, refreshToken } = await login(req.body);
    res.json({ success: true, data: { user, accessToken, refreshToken } });
  } catch (err) {
    err.status = 401;
    next(err);
  }
};

export const refreshController = async (req, res, next) => {
  try {
    const { accessToken, refreshToken } = await refresh(req.body.refreshToken);
    res.json({ success: true, data: { accessToken, refreshToken } });
  } catch (err) {
    err.status = 401;
    next(err);
  }
};

export const logoutController = async (req, res, next) => {
  try {
    await logout(req.user.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};

