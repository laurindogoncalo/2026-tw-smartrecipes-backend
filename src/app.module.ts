import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { FavoritesModule } from './favorites/favorites.module';
import { PantryModule } from './pantry/pantry.module'; //adicionamos pantry

@Module({
  imports: [AuthModule, FavoritesModule, PantryModule],  
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}