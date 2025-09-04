import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from "@nestjs/common";
import { Response } from "express";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const cxt = host.switchToHttp()
        const response = cxt.getResponse<Response>()
        const status = exception.getStatus()

        response.status(status).json({
            statusCode: status,
            message: exception.message,
        });
    }

}