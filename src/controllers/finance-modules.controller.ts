import { FastifyRequest, FastifyReply } from 'fastify';
import { EmergencyFundRepository } from '../repositories/emergency-fund.repository.js';
import { EntertainmentRepository } from '../repositories/entertainment.repository.js';
import { InvestmentRepository } from '../repositories/investment.repository.js';

const emergencyRepo = new EmergencyFundRepository();
const entertainmentRepo = new EntertainmentRepository();
const investmentRepo = new InvestmentRepository();


export const getEmergencyFund = async (request: FastifyRequest, reply: FastifyReply) => {
  const fund = await emergencyRepo.getByUser(request.user!.id);
  return reply.view('emergency-fund/index', { user: request.user, fund });
};

export const updateEmergencyFund = async (request: FastifyRequest<{ Body: any }>, reply: FastifyReply) => {
  const { target_amount, current_amount, monthly_contribution } = request.body;
  await emergencyRepo.upsert(request.user!.id, Number(target_amount), Number(current_amount), Number(monthly_contribution));
  return reply.redirect('/emergency-fund');
};


export const getEntertainment = async (request: FastifyRequest, reply: FastifyReply) => {
  const now = new Date();
  const month = now.getMonth() + 1; 
  const year = now.getFullYear();

  const budget = await entertainmentRepo.getBudget(request.user!.id, month, year);
  const actualSpent = await entertainmentRepo.getActualSpending(request.user!.id, month, year);

  return reply.view('entertainment/index', { 
    user: request.user, 
    month, year, budget, actualSpent 
  });
};

export const updateEntertainment = async (request: FastifyRequest<{ Body: any }>, reply: FastifyReply) => {
  const { month, year, monthly_budget } = request.body;
  await entertainmentRepo.setBudget(request.user!.id, Number(month), Number(year), Number(monthly_budget));
  return reply.redirect('/entertainment');
};


export const getInvestment = async (request: FastifyRequest, reply: FastifyReply) => {
  const investments = await investmentRepo.findAll(request.user!.id);
  return reply.view('investment/index', { user: request.user, investments });
};

export const addInvestment = async (request: FastifyRequest<{ Body: any }>, reply: FastifyReply) => {
  const { name, monthly_target } = request.body;
  await investmentRepo.create(request.user!.id, name, Number(monthly_target));
  return reply.redirect('/investment');
};
