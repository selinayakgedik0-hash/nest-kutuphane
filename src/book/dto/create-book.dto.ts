import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateBookDto {

  @IsNotEmpty({message: 'title bos olamaz'})
  @IsString()
  readonly title: string;

  @IsString()
  readonly author: string;

  @IsNumber()
  readonly publishedYear: number;

  @IsString()
  readonly category: string;
}
