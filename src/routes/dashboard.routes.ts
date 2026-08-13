import { FastifyInstance } from 'fastify';
import * as dashboardController from '../controllers/dashboard.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';

export const dashboardRoutes = async (app: FastifyInstance) => {
  app.addHook('preHandler', requireAuth);
  app.get('/dashboard', dashboardController.index);
};
