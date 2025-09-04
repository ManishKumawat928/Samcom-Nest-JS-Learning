import { Injectable, NestMiddleware, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { NextFunction } from "express";

@Injectable()
export class AuthMiddleware implements NestMiddleware {
    constructor(private jwtService: JwtService) { }
    use(req: any, res: any, next: NextFunction) {
        const token = req.header('Authorization')
        if (!token) {
            throw new UnauthorizedException("Invalid token provided")
        }
        try {
            const decoded = this.jwtService.verify(token)
            req.user = decoded;
            next();
        } catch (error) {
            throw new UnauthorizedException("Invalid token provided")
        }

    }
}