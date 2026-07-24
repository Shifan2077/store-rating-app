import { changeUserPassword, loginUser, registerUser } from '../services/auth.service.js';
import { changePasswordSchema, loginSchema, registerSchema, validate } from '../validations/auth.validation.js';

export const register = async (req, res, next) => {
  try {
    const result = await registerUser(validate(registerSchema, req.body));
    res.status(201).json({ success: true, message: 'Registration successful.', data: result });
  } catch (error) { next(error); }
};

export const login = async (req, res, next) => {
  try {
    const result = await loginUser(validate(loginSchema, req.body));
    res.status(200).json({ success: true, message: 'Login successful.', data: result });
  } catch (error) { next(error); }
};

export const changePassword = async (req, res, next) => {
  try {
    await changeUserPassword(req.user.userId, validate(changePasswordSchema, req.body));
    res.status(200).json({ success: true, message: 'Password changed successfully.', data: {} });
  } catch (error) { next(error); }
};
