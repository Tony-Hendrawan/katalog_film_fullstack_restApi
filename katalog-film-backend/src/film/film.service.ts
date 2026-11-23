import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateFilmDto } from './dto/create-film.dto';
import { UpdateFilmDto } from './dto/update-film.dto';
import { Film } from './entities/film.entity';

@Injectable()
export class FilmService {
  // Data disimpan sementara di memory array
  private films: Film[] = [
    { id: 1, judul: 'The Shawshank Redemption', sutradara: 'Frank Darabont', tahun: 1994, genre: 'Drama', rating: 9.3 },
    { id: 2, judul: 'The Godfather', sutradara: 'Francis Ford Coppola', tahun: 1972, genre: 'Drama', rating: 9.2 },
    { id: 3, judul: 'The Godfather Part II', sutradara: 'Francis Ford Coppola', tahun: 1974, genre: 'Drama', rating: 9.0 },
    { id: 4, judul: 'The Dark Knight', sutradara: 'Christopher Nolan', tahun: 2008, genre: 'Action', rating: 9.0 },
    { id: 5, judul: 'Pulp Fiction', sutradara: 'Quentin Tarantino', tahun: 1994, genre: 'Crime', rating: 8.9 },
  ];

  create(createFilmDto: CreateFilmDto): Film {
    // Skenario Error 1: ConflictException jika judul film sudah ada
    const exists = this.films.some(
      (f) => f.judul.toLowerCase() === createFilmDto.judul.trim().toLowerCase(),
    );
    if (exists) {
      throw new ConflictException(`Film dengan judul "${createFilmDto.judul}" sudah terdaftar.`);
    }

    const newFilm: Film = {
      id: this.films.length > 0 ? Math.max(...this.films.map((f) => f.id)) + 1 : 1,
      ...createFilmDto,
    };
    this.films.push(newFilm);
    return newFilm;
  }

  findAll(): Film[] {
    return this.films;
  }

  findOne(id: number): Film {
    const film = this.films.find((f) => f.id === id);
    // Skenario Error 2: NotFoundException jika id tidak ditemukan
    if (!film) {
      throw new NotFoundException(`Film dengan ID ${id} tidak ditemukan.`);
    }
    return film;
  }

  update(id: number, updateFilmDto: UpdateFilmDto): Film {
    const filmIndex = this.films.findIndex((f) => f.id === id);
    if (filmIndex === -1) {
      throw new NotFoundException(`Film dengan ID ${id} tidak ditemukan.`);
    }

    if (updateFilmDto.judul) {
      const judulBaru = updateFilmDto.judul.trim().toLowerCase();
      const isDuplicate = this.films.some(
        (f) => f.id !== id && f.judul.toLowerCase() === judulBaru,
      );
      if (isDuplicate) {
        throw new ConflictException(`Film dengan judul "${updateFilmDto.judul}" sudah digunakan oleh film lain.`);
      }
    }

    this.films[filmIndex] = {
      ...this.films[filmIndex],
      ...updateFilmDto,
    };
    return this.films[filmIndex];
  }

  remove(id: number): { message: string } {
    const filmIndex = this.films.findIndex((f) => f.id === id);
    if (filmIndex === -1) {
      throw new NotFoundException(`Film dengan ID ${id} tidak ditemukan.`);
    }
    this.films.splice(filmIndex, 1);
    return { message: `Film dengan ID ${id} berhasil dihapus.` };
  }
}
