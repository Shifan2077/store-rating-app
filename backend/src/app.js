import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes.js';
import adminRoutes from './routes/admin.routes.js';
import ratingRoutes from './routes/rating.routes.js';
import storeRoutes from './routes/store.routes.js';
import storeOwnerRoutes from './routes/storeOwner.routes.js';
import { env } from './config/env.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';

const app = express();

app.use(helmet());
app.use(cors(
  env.corsOrigin === '*'
    ? { origin: '*' }
    : { origin: env.corsOrigin, credentials: true },
));
app.use(express.json({ limit: '10kb' }));

if (env.nodeEnv !== 'test') {
  app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
}

app.get('/', (_req, res) => {
  res.status(200).json({ success: true, message: 'Store Rating API is running', data: {} });
});

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/store-owner', storeOwnerRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
