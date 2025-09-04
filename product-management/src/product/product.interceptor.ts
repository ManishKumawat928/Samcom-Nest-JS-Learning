import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { Request } from "express";
import { map, Observable } from "rxjs";

export class ProductInteceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> {
        const cxt = context.switchToHttp()
        const request = cxt.getRequest<Request>()


        if (!request.body) {
            request.body = {}
        }
        request.body.name = "product"
        console.log(request.body);
        return next.handle().pipe(map((data) => {
            data = "response intercept"
            return data;
        }))


    }
}