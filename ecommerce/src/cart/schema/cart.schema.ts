import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ timestamps: true })
export class Cart extends Document {
    @Prop({ required: true })
    userId: string;

    @Prop({
        type: [
            {
                productId: String,
                name: String,
                price: Number,
                quantity: Number,
                subtotal: Number
            }
        ],
        required: true,
    })
    cartItems: Array<{ productId: string; name: string; price: number; quantity: number; subtotal: number }>;

    @Prop({ default: 0 })
    totalPrice: number;
}

export const CartSchema = SchemaFactory.createForClass(Cart);

CartSchema.pre<Cart>("save", function (next) {
    let total = 0; // Total price initialized

    this.cartItems.forEach((item) => {
        item.subtotal = item.price * item.quantity; // Subtotal calculate
        total += item.subtotal; // Total price add karna
    });

    this.totalPrice = total; // Assign total price

    next();
});
