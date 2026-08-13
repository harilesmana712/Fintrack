import { FastifyInstance } from 'fastify';
import * as authController from '../controllers/auth.controller.js';

export const authRoutes = async (app: FastifyInstance) => {
  app.get('/login', authController.showLogin);
  app.post('/login', authController.handleLogin);
  
  app.get('/register', authController.showRegister);
  app.post('/register', authController.handleRegister);
  
  app.post('/logout', authController.handleLogout);
};
