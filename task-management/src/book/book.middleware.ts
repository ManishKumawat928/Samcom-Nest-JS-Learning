import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

@Injectable()
export class BookMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        console.log("Middleware : Book data processed");
        let protocol = req.protocol
        let hostname = req.get('host')
        let url = req.originalUrl
        let method = req.method
        let date = new Date().toDateString()

        console.log(`${protocol}://${hostname}${url} ${method} ${date} `);

        next()
    }

} {

}