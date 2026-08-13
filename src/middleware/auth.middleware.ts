import { FastifyRequest, FastifyReply } from 'fastify';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { UserSession } from '../types/auth.js';


declare module 'fastify' {
  interface FastifyRequest {
    user?: UserSession;
  }
}

export const requireAuth = async (request: FastifyRequest, reply: FastifyReply) => {
  const token = request.cookies['fintrack_session'];
  
  if (!token) {
    return reply.redirect('/login');
  }

  try {
    const decoded = jwt.verify(token, env.SESSION_SECRET) as UserSession;
    request.user = decoded; 
  } catch (error) {
    reply.clearCookie('fintrack_session');
    return reply.redirect('/login');
  }
};
