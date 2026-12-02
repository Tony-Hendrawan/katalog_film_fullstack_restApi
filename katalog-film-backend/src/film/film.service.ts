import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Film } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFilmDto } from './dto/create-film.dto';
import { UpdateFilmDto } from './dto/update-film.dto';

@Injectable()
export class FilmService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createFilmDto: CreateFilmDto): Promise<Film> {
    const exists = await this.prisma.film.findFirst({
      where: {
        judul: { equals: createFilmDto.judul.trim(), mode: 'insensitive' },
      },
    });
    if (exists) {
      throw new ConflictException(
        `Film dengan judul "${createFilmDto.judul}" sudah terdaftar.`,
      );
    }

    return this.prisma.film.create({
      data: createFilmDto,
    });
  }

  async findAll(): Promise<Film[]> {
    return this.prisma.film.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async getStats() {
    const [totalFilm, agregasi, perGenre] = await Promise.all([
      this.prisma.film.count(),
      this.prisma.film.aggregate({
        _avg: { rating: true },
        _max: { rating: true },
        _min: { rating: true },
      }),
      this.prisma.film.groupBy({
        by: ['genre'],
        _count: { id: true },
        orderBy: { genre: 'asc' },
      }),
    ]);

    return {
      totalFilm,
      rataRataRating: agregasi._avg.rating
        ? Number(agregasi._avg.rating.toFixed(2))
        : 0,
      ratingTertinggi: agregasi._max.rating ?? 0,
      ratingTerendah: agregasi._min.rating ?? 0,
      jumlahPerGenre: perGenre.map((item) => ({
        genre: item.genre,
        jumlah: item._count.id,
      })),
    };
  }

  async findOne(id: number): Promise<Film> {
    const film = await this.prisma.film.findUnique({
      where: { id },
    });
    if (!film) {
      throw new NotFoundException(`Film dengan ID ${id} tidak ditemukan.`);
    }
    return film;
  }

  async update(id: number, updateFilmDto: UpdateFilmDto): Promise<Film> {
    await this.findOne(id);

    if (updateFilmDto.judul) {
      const isDuplicate = await this.prisma.film.findFirst({
        where: {
          id: { not: id },
          judul: { equals: updateFilmDto.judul.trim(), mode: 'insensitive' },
        },
      });
      if (isDuplicate) {
        throw new ConflictException(
          `Film dengan judul "${updateFilmDto.judul}" sudah digunakan oleh film lain.`,
        );
      }
    }

    return this.prisma.film.update({
      where: { id },
      data: updateFilmDto,
    });
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);

    await this.prisma.film.delete({
      where: { id },
    });
    return { message: `Film dengan ID ${id} berhasil dihapus.` };
  }
}
