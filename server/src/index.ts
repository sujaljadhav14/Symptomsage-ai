import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { createProxyMiddleware } from 'http-proxy-middleware';

import logger from './utils/logger.js';
import reportRoutes from './routes/reportRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load env vars from root .env.local
dotenv.config({ path: join(__dirname, '../../.env.local') });

const app = express();

// Security middleware
app.use(helmet());

// Cross-origin and body parsing
app.use(cors());
app.use(express.json());

// Ollama Proxy
app.use('/api/ollama', createProxyMiddleware({
    target: process.env.VITE_OLLAMA_URL || 'http://localhost:11434',
    changeOrigin: true,
    pathRewrite: {
        '^/api/ollama': '', // Remove /api/ollama prefix when forwarding
    },
}));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

// API Routes
app.use('/api', reportRoutes);

// Centralized error handler
app.use(errorHandler);

const PORT = process.env.SERVER_PORT || 5005;

app.listen(PORT, () => {
    logger.info(`Server running on http://localhost:${PORT}`);
});
