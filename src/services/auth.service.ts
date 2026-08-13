import { UserRepository } from '../repositories/user.repository.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { RegisterDTO, LoginDTO, UserSession } from '../types/auth.js';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export class AuthService {
  private userRepository = new UserRepository();

  async register(data: RegisterDTO) {
    if (!data.name || !data.email || !data.password) {
      throw new Error('All fields are required');
    }
    if (data.password.length < 6) {
      throw new Error('Password minimum length is 6 characters');
    }
    if (data.password !== data.confirmPassword) {
      throw new Error('Passwords do not match');
    }

    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('Email is already registered');
    }

    const hashedPassword = await hashPassword(data.password);
    return this.userRepository.createUser(data.name, data.email, hashedPassword);
  }

  async login(data: LoginDTO): Promise<UserSession> {
    if (!data.email || !data.password) {
      throw new Error('Email and password are required');
    }

    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isValidPassword = await verifyPassword(data.password, user.password_hash);
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    return { id: user.id, email: user.email, name: user.name };
  }

  generateToken(user: UserSession): string {
    return jwt.sign(user, env.SESSION_SECRET, { expiresIn: '7d' });
  }
}
