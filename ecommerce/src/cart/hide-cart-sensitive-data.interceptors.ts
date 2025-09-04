import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { map, Observable } from "rxjs";

export class HideCartSensitiveData implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> {
        const cxt = context.switchToHttp();
        const request = cxt.getRequest()

        return next.handle().pipe(map((data) => {
            //  Users can view their cart with total price
            if (request.user) {
                return {
                    cartItems: data.cart.cartItems.map((item) => {
                        return {
                            name: item.name,
                            quantity: item.quantity,
                            price: item.price,
                            subtotal: item.subtotal,
                        }
                    }),
                    totalPrice: data.cart.totalPrice
                }
            }
        }))

    }
}