import { Controller, Get, Post, Delete, Body, Param, Headers, UnauthorizedException } from '@nestjs/common';
import { PantryService } from './pantry.service';
import { AuthService } from '../auth/auth.service';

@Controller('api/pantry')
export class PantryController {
  constructor(
    private pantryService: PantryService,
    private authService: AuthService
  ) {}

  private getUserIdFromToken(headers: any): number {
    const authHeader = headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token não fornecido');
    }
    const token = authHeader.split(' ')[1];
    try {
      const decoded = this.authService.validateToken(token);
      return decoded.sub;
    } catch {
      throw new UnauthorizedException('Token inválido');
    }
  }

  @Get()
  getIngredients(@Headers() headers: any) {
    const userId = this.getUserIdFromToken(headers);
    const ingredients = this.pantryService.getIngredients(userId);
    return { pantry: ingredients };
  }

  @Post()
  addIngredient(@Headers() headers: any, @Body() body: { ingredient_name: string }) {
    const userId = this.getUserIdFromToken(headers);
    return this.pantryService.addIngredient(userId, body.ingredient_name);
  }

  @Delete(':id')
  removeIngredient(@Headers() headers: any, @Param('id') id: number) {
    const userId = this.getUserIdFromToken(headers);
    return this.pantryService.removeIngredient(userId, Number(id));
  }
}