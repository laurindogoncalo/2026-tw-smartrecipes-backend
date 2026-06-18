import { Injectable } from '@nestjs/common';
import db from '../database';

@Injectable()
export class FavoritesService {
  
  getFavorites(userId: number) {
    // Procura na base de dados todos os favoritos que pertencem a este userId
    return db.prepare('SELECT * FROM favorites WHERE user_id = ?').all(userId);
  }

  addFavorite(userId: number, meal: any) {
    // Insere um novo favorito associando-o ao userId do utilizador logado
    const result = db.prepare(`
      INSERT INTO favorites (user_id, meal_id, meal_name, meal_thumb, meal_category, meal_area)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(userId, meal.meal_id, meal.meal_name, meal.meal_thumb, meal.meal_category, meal.meal_area);

    return { id: result.lastInsertRowid, message: 'Favorito adicionado com sucesso' };
  }

  removeFavorite(userId: number, mealId: string) {
    // Remove o favorito apenas se ele pertencer ao utilizador atual
    db.prepare('DELETE FROM favorites WHERE user_id = ? AND meal_id = ?').run(userId, mealId);
    return { message: 'Favorito removido com sucesso' };
  }
}