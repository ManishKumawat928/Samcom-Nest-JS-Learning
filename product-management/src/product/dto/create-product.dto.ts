import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateProductDto {
  getAllProducts(): string {
      throw new Error('Method not implemented.');
  }
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsNumber()
  price: number;
}
