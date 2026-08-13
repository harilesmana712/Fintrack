import { FastifyRequest, FastifyReply } from 'fastify';
import { DashboardService } from '../services/dashboard.service.js';

const dashboardService = new DashboardService();

export const index = async (request: FastifyRequest, reply: FastifyReply) => {
  const userId = request.user!.id;
  const data = await dashboardService.getDashboardData(userId);

  return reply.view('dashboard/index', {
    user: request.user,
    summary: data.summary,
    recentTransactions: data.recentTransactions
  });
};
