import { FastifyRequest, FastifyReply } from 'fastify';
import { FixedCostRepository } from '../repositories/fixed-cost.repository.js';
import { CreateFixedCostDTO } from '../types/finance.js';

const repository = new FixedCostRepository();

export const index = async (request: FastifyRequest, reply: FastifyReply) => {
  const fixedCosts = await repository.findAll(request.user!.id);
  
  
  const totalMonthly = fixedCosts
    .filter(fc => fc.is_active && fc.frequency === 'monthly')
    .reduce((sum, fc) => sum + Number(fc.amount), 0);

  return reply.view('fixed-costs/index', { user: request.user, fixedCosts, totalMonthly });
};

export const create = async (request: FastifyRequest, reply: FastifyReply) => {
  return reply.view('fixed-costs/create', { error: null });
};

export const store = async (request: FastifyRequest<{ Body: CreateFixedCostDTO }>, reply: FastifyReply) => {
  try {
    if (request.body.amount <= 0) throw new Error('Amount must be greater than 0');
    await repository.create(request.user!.id, request.body);
    return reply.redirect('/fixed-costs');
  } catch (error: any) {
    return reply.view('fixed-costs/create', { error: error.message });
  }
};

export const toggle = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  await repository.toggleActive(request.user!.id, Number(request.params.id));
  return reply.redirect('/fixed-costs');
};

export const destroy = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  await repository.delete(request.user!.id, Number(request.params.id));
  return reply.redirect('/fixed-costs');
};
