import { FastifyRequest, FastifyReply } from 'fastify';
import { AuthService } from '../services/auth.service.js';
import { RegisterDTO, LoginDTO } from '../types/auth.js';

const authService = new AuthService();

export const showLogin = async (request: FastifyRequest, reply: FastifyReply) => {
  return reply.view('auth/login', { error: null });
};

export const showRegister = async (request: FastifyRequest, reply: FastifyReply) => {
  return reply.view('auth/register', { error: null });
};

export const handleRegister = async (request: FastifyRequest<{ Body: RegisterDTO }>, reply: FastifyReply) => {
  try {
    await authService.register(request.body);
    return reply.redirect('/login');
  } catch (error: any) {
    return reply.view('auth/register', { error: error.message });
  }
};

export const handleLogin = async (request: FastifyRequest<{ Body: LoginDTO }>, reply: FastifyReply) => {
  try {
    const user = await authService.login(request.body);
    const token = authService.generateToken(user);
    
    
    reply.setCookie('fintrack_session', token, {
      path: '/',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 
    });

    return reply.redirect('/dashboard'); 
  } catch (error: any) {
    return reply.view('auth/login', { error: error.message });
  }
};

export const handleLogout = async (request: FastifyRequest, reply: FastifyReply) => {
  reply.clearCookie('fintrack_session');
  return reply.redirect('/login');
};
