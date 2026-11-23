import { IsString, IsNotEmpty, MinLength, IsInt, Min, Max, IsIn, IsNumber } from 'class-validator';

export class CreateFilmDto {
  @IsString({ message: 'Judul harus berupa teks' })
  @IsNotEmpty({ message: 'Judul tidak boleh kosong' })
  @MinLength(2, { message: 'Judul minimal 2 karakter' })
  judul: string;

  @IsString({ message: 'Sutradara harus berupa teks' })
  @IsNotEmpty({ message: 'Sutradara tidak boleh kosong' })
  sutradara: string;

  @IsInt({ message: 'Tahun harus berupa bilangan bulat' })
  @Min(1888, { message: 'Tahun tidak boleh kurang dari 1888' })
  @Max(2030, { message: 'Tahun tidak boleh melebihi 2030' })
  tahun: number;

  @IsString({ message: 'Genre harus berupa teks' })
  @IsIn(['Drama', 'Action', 'Comedy', 'Horror', 'Sci-Fi', 'Romance', 'Animation', 'Crime'], {
    message: 'Genre harus salah satu dari: Drama, Action, Comedy, Horror, Sci-Fi, Romance, Animation, Crime',
  })
  genre: string;

  @IsNumber({}, { message: 'Rating harus berupa angka' })
  @Min(0, { message: 'Rating minimal 0' })
  @Max(10, { message: 'Rating maksimal 10' })
  rating: number;
}
