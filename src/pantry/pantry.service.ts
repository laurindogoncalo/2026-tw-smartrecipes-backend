import { Injectable } from '@nestjs/common';
import db from '../database';

@Injectable()
export class PantryService {
  
  getIngredients(userId: number) {
    return db.prepare('SELECT * FROM pantry WHERE user_id = ?').all(userId);
  }

  addIngredient(userId: number, ingredientName: string) {
    // Guarda o nome do ingrediente sempre em letra minúscula para facilitar a pesquisa mais tarde
    const nameLower = ingredientName.trim().toLowerCase();
    
    // Verifica se o ingrediente já existe na dispensa do utilizador para não duplicar
    const existing = db.prepare('SELECT id FROM pantry WHERE user_id = ? AND ingredient_name = ?').get(userId, nameLower);
    if (existing) return { message: 'Ingrediente já existe na dispensa' };

    const result = db.prepare('INSERT INTO pantry (user_id, ingredient_name) VALUES (?, ?)').run(userId, nameLower);
    return { id: result.lastInsertRowid, ingredient_name: nameLower, message: 'Ingrediente adicionado' };
  }

  removeIngredient(userId: number, id: number) {
    db.prepare('DELETE FROM pantry WHERE user_id = ? AND id = ?').run(userId, id);
    return { message: 'Ingrediente removido com sucesso' };
  }
}