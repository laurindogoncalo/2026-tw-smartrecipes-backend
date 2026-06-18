import { Module } from '@nestjs/common';
import { FavoritesController } from './favorites.controller';
import { FavoritesService } from './favorites.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule], // Precisamos do AuthModule para validar os tokens!
  controllers: [FavoritesController],
  providers: [FavoritesService],
})
export class FavoritesModule {}