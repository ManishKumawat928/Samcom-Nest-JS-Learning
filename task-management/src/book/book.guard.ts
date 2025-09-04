import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Request, Response } from "express";
@Injectable()
export class BookGuard implements CanActivate {
    public username: string = "notes";
    public password: string = "12345";
    canActivate(context: ExecutionContext): boolean {
        const cxt = context.switchToHttp()
        const request = cxt.getRequest<Request>()

        if (request.header('username') === undefined || request.header('password') === undefined) return false
        return request.header('username') === this.username && request.header('password') === this.password
    }
}