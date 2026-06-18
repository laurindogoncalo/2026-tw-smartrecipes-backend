import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import db from '../database';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async register(name: string, email: string, password: string) {
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) throw new ConflictException('Email já registado');

    const hashed = await bcrypt.hash(password, 10);
    db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(name, email, hashed);

    return { message: 'Utilizador criado com sucesso' };
  }

  async login(email: string, password: string) {
    const user: any = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user) throw new UnauthorizedException('Credenciais inválidas');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException('Credenciais inválidas');

    const token = this.jwtService.sign({ sub: user.id, email: user.email });
    return {
      message: 'Login bem-sucedido',
      token,
      user: { id: user.id, name: user.name, email: user.email },
    };
  }

  validateToken(token: string) {
    return this.jwtService.verify(token);
  }
}