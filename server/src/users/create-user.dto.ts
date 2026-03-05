import { IsString, MinLength, IsNumber } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Name is required be a string' })
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  name: string;

  @IsNumber({ allowNaN: false })
  age: number;
}
