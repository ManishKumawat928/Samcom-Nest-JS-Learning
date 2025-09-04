import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Request } from "express";
import { map, Observable } from "rxjs";



@Injectable()
export class UserInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> {
        const ctx = context.switchToHttp()
        const request = ctx.getRequest<Request>()
        console.log("Request Body:", request.body);

        if (!request.body) request.body = {};

        request.body.name = "this is the name"
        request.body.age = 22
        return next.handle().pipe(map((data) => {
            data = "from intercept request"
            return data
        }))
    }

}