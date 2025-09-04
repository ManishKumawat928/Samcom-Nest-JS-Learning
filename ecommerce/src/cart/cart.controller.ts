import { CartService } from './cart.service';
import { Body, Controller, Delete, Get, Param, Post, Put, UseInterceptors } from '@nestjs/common';
import { CreateCartDto } from './dto/create-cart.dto';
import { HideCartSensitiveData } from './hide-cart-sensitive-data.interceptors';
import { UpdateCartDto } from './dto/update-cart.dto';

@Controller('cart')
export class CartController {
    constructor(private cartService: CartService) { }

    // add a new cart
    @Post('add-cart')
    create(@Body() createCartDto: CreateCartDto) {
        return this.cartService.createCart(createCartDto, createCartDto.userId)
    }

    // users can view cart
    @UseInterceptors(HideCartSensitiveData)
    @Get('view-cart/:userId')
    get(@Param('userId') userId: string) {
        return this.cartService.findCartByUserId(userId)
    }

    // update product quantity in the cart
    @Put('update-cart/:userId/:productId')
    async updateCart(
        @Param('userId') userId: string,
        @Param('productId') productId: string,
        @Body() updateCartDto: UpdateCartDto
    ) {
        return this.cartService.updateCart(userId, productId, updateCartDto);
    }


    //  Users can remove products from the cart
    @Delete('remove-product/:userId/:productId')
    removeProduct(@Param('userId') userId: string, @Param('productId') productId: string) {
        return this.cartService.deleteCartItem(userId, productId)
    }




}
