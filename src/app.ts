import Fastify, { FastifyInstance } from 'fastify';
import fastifyView from '@fastify/view';
import fastifyStatic from '@fastify/static';
import fastifyFormbody from '@fastify/formbody';
import fastifyCookie from '@fastify/cookie';
import ejs from 'ejs';
import path from 'path';
import { fileURLToPath } from 'url';

import { env } from './config/env.js';
import { authRoutes } from './routes/auth.routes.js';
import { transactionRoutes } from './routes/transaction.routes.js';
import { dashboardRoutes } from './routes/dashboard.routes.js';
import { financeRoutes } from './routes/finance.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const buildApp = async (): Promise<FastifyInstance> => {
  const app = Fastify({
    logger: env.NODE_ENV === 'development',
  });

  await app.register(fastifyFormbody);

  await app.register(fastifyCookie, {
    secret: env.SESSION_SECRET,
  });

  await app.register(fastifyStatic, {
    root: path.join(__dirname, '../public'),
    prefix: '/public/',
  });

  await app.register(fastifyView, {
    engine: {
      ejs,
    },
    root: path.join(__dirname, 'views'),
    layout: 'layouts/main.ejs',
    viewExt: 'ejs',
  });


  app.addHook('preHandler', async (request, reply) => {
    reply.locals = {
      currentPath: request.url.split('?')[0],
    };
  });

  app.get('/health', async () => {
    return {
      status: 'ok',
      message: 'FinTrack API is running',
    };
  });

  await app.register(authRoutes);
  await app.register(transactionRoutes);
  await app.register(dashboardRoutes);
  await app.register(financeRoutes);

  return app;
};