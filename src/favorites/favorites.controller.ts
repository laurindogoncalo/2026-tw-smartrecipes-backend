import { Controller, Get, Post, Delete, Body, Param, Headers, UnauthorizedException } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { AuthService } from '../auth/auth.service';

@Controller('api/favorites')
export class FavoritesController {
  constructor(
    private favoritesService: FavoritesService,
    private authService: AuthService
  ) {}

  // Função auxiliar para ler a "pulseira" (token) que vem do frontend
  private getUserIdFromToken(headers: any): number {
    const authHeader = headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token não fornecido');
    }
    const token = authHeader.split(' ')[1];
    try {
      const decoded = this.authService.validateToken(token);
      return decoded.sub; // O "sub" guarda o ID do utilizador
    } catch {
      throw new UnauthorizedException('Token inválido ou expirado');
    }
  }

  @Get()
  getFavorites(@Headers() headers: any) {
    const userId = this.getUserIdFromToken(headers);
    const favs = this.favoritesService.getFavorites(userId);
    return { favorites: favs };
  }

  @Post()
  addFavorite(@Headers() headers: any, @Body() meal: any) {
    const userId = this.getUserIdFromToken(headers);
    return this.favoritesService.addFavorite(userId, meal);
  }

  @Delete(':id')
  removeFavorite(@Headers() headers: any, @Param('id') mealId: string) {
    const userId = this.getUserIdFromToken(headers);
    return this.favoritesService.removeFavorite(userId, mealId);
  }
}