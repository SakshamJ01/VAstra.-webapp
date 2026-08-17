import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { healthRouter } from './routes/healthRoutes.js';
import { productRouter } from './routes/productRoutes.js';

export const app = express();
app.disable('x-powered-by');
const allowedOrigins = new Set([
  process.env.CLIENT_URL || 'http://localhost:5173',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
]);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 250, standardHeaders: 'draft-7', legacyHeaders: false }));
app.use('/api/health', healthRouter);
app.use('/api/products', productRouter);
app.use(notFound);
app.use(errorHandler);
