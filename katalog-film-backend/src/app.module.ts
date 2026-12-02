import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FilmModule } from './film/film.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, FilmModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
