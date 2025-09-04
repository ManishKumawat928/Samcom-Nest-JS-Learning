import { CreateCartDto } from './dto/create-cart.dto';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Cart } from './schema/cart.schema';
import { Model } from 'mongoose';
import { UpdateCartDto } from './dto/update-cart.dto';

@Injectable()
export class CartService {
    constructor(@InjectModel(Cart.name) private cartModel: Model<Cart>) { }

    // Create a new cart
    async createCart(createCartDto: CreateCartDto, userId: string) {
        const newCart = new this.cartModel({ ...createCartDto, userId });
        // console.log({...createCartDto});
        return await newCart.save();
    }

    //  Users can view their cart with total price
    async findCartByUserId(userId: string) {
        const cart = await this.cartModel.findOne({ userId })
        if (!cart) {
            throw new NotFoundException("Cart not found")
        }
        return ({ message: "Find cart successfully", cart })
    }


    //   update product quantity in the cart 
    async updateCart(userId: string, productId: string, updateCartDto: UpdateCartDto) {
        const cart = await this.cartModel.findOne({ userId });

        if (!cart) {
            throw new NotFoundException("Cart not found");
        }

        const cartItem = cart.cartItems.find(item => item.productId.toString() === productId);
        // console.log(cartItem);


        if (!cartItem) {
            throw new NotFoundException("Product not found in cart");
        }

        const newQuantity = updateCartDto.quantity

        //  Total Price
        let total = 0;
        if (typeof newQuantity !== "number" || newQuantity < 1) {
            throw new BadRequestException("Quantity must be a positive number");
        }

        cartItem.quantity = newQuantity;
        cartItem.subtotal = cartItem.price * newQuantity;
        total += cartItem.subtotal;

        //  Total Price
        cart.totalPrice = total;

        await cart.save();
        return { message: "Cart updated successfully", cart };
    }


    //  Users can remove products from the cart using the userId and productId
    async deleteCartItem(userId: string, productId: string) {
        const cart = await this.cartModel.findOneAndUpdate({ userId }, { $pull: { cartItems: { productId } } }, { new: true });
        if (!cart) {
            throw new NotFoundException("Cart not found");
        }


        if (cart.cartItems.length === 0) {
            await cart.deleteOne()
            return { message: "Cart deleted successfully" };
        }

        const total = cart.cartItems.reduce((total, item) => total + item.subtotal, 0);
        cart.totalPrice = total;

        await cart.save();
        return { message: "Cart item deleted successfully", cart };
    }





}
