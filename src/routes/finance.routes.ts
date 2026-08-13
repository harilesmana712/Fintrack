import { FastifyInstance } from 'fastify';
import { requireAuth } from '../middleware/auth.middleware.js';
import * as fixedCostController from '../controllers/fixed-cost.controller.js';
import * as savingsController from '../controllers/savings.controller.js';
import * as financeModulesController from '../controllers/finance-modules.controller.js';
import { getAnalytics } from '../controllers/analytics.controller.js';


export const financeRoutes = async (app: FastifyInstance) => {
  app.addHook('preHandler', requireAuth);

  
  app.get('/fixed-costs', fixedCostController.index);
  app.get('/fixed-costs/create', fixedCostController.create);
  app.post('/fixed-costs', fixedCostController.store);
  app.post('/fixed-costs/:id/toggle', fixedCostController.toggle);
  app.post('/fixed-costs/:id/delete', fixedCostController.destroy);

  
  app.get('/savings', savingsController.index);
  app.get('/savings/create', savingsController.create);
  app.post('/savings', savingsController.store);
  app.post('/savings/:id/delete', savingsController.destroy);
  
    
  app.get('/emergency-fund', financeModulesController.getEmergencyFund);
  app.post('/emergency-fund', financeModulesController.updateEmergencyFund);

  
  app.get('/entertainment', financeModulesController.getEntertainment);
  app.post('/entertainment', financeModulesController.updateEntertainment);

  
  app.get('/investment', financeModulesController.getInvestment);
  app.post('/investment', financeModulesController.addInvestment);
  app.get('/analytics', getAnalytics);
  
};
