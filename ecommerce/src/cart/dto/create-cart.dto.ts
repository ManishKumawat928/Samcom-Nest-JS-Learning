import { IsNotEmpty } from "class-validator";

export class CreateCartDto {
    @IsNotEmpty()
    userId: string;

    @IsNotEmpty()
    productId: string;
    @IsNotEmpty()
    name: string;
    @IsNotEmpty()
    price: number;
    @IsNotEmpty()
    quantity: number;
    @IsNotEmpty()
    subtotal: number;


    @IsNotEmpty()
    totalPrice: number;

}