// src/movies/dto/update-movie.dto.ts
import { PartialType } from '@nestjs/swagger';
import { CreateMovieDto } from './create-movie.dto';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateMovieDto extends PartialType(CreateMovieDto) {
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
