import { Catch, NestMiddleware } from "@nestjs/common";
import { NextFunction, Response, Request } from "express";

export class ProductMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        console.log('Product middleware');
        const protocol = req.protocol
        const host = req.get('host')
        const url = req.originalUrl
        const method = req.method
        const date = new Date().toDateString()

        console.log(`${protocol}:/${host}/${url} ${method} ${date}`);
        next();
    }

}