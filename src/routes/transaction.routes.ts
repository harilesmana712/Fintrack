import { FastifyInstance } from 'fastify';
import * as txController from '../controllers/transaction.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';

export const transactionRoutes = async (app: FastifyInstance) => {
  
  app.addHook('preHandler', requireAuth);

  app.get('/transactions', txController.index);
  app.get('/transactions/create', txController.create);
  app.post('/transactions', txController.store);
  app.post('/transactions/:id/delete', txController.destroy);
};
