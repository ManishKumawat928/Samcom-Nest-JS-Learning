import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";

@Injectable()
export class RoleGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const cxt = context.switchToHttp()
        const request = cxt.getRequest()
        const response = cxt.getResponse()

        const user = request.user
        // console.log(user);
        if (!user || user.role !== 'admin') {
            throw new ForbiddenException("You must be an administrator")
        }

        return true

    }
}