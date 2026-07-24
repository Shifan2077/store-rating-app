import { verifyToken } from '../utils/jwt.js';

export const authenticateToken = (req, _res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    return next(Object.assign(new Error('Authentication token is required.'), { statusCode: 401 }));
  }

  try {
    req.user = verifyToken(token);
    return next();
  } catch {
    return next(Object.assign(new Error('Invalid or expired authentication token.'), { statusCode: 401 }));
  }
};
