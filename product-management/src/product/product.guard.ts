import { CanActivate, ExecutionContext } from "@nestjs/common";
import { Request } from "express";
import { Observable } from "rxjs";

export class ProductGuard implements CanActivate {
    // Check if the user has the required role to access the product route
    public username: string = "admin";
    public password: string = "password";
    canActivate(context: ExecutionContext): boolean | Observable<boolean> {
        const cxt = context.switchToHttp()
        const request = cxt.getRequest<Request>()

        if (request.header("username") === undefined || request.header("password") === undefined) return false
        return request.header('username') === this.username && request.header('password') === this.password

        return true
    }

}