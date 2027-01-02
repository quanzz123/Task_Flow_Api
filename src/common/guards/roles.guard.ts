import {
    CanActivate,
    ExecutionContext,
    ForbiddenException,
    Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthenticationContext } from '@nestjs/authentication';
import { ROLES_KEY } from '../decorators/roles.decorator';
import type { SystemRole } from '../../auth/auth.types';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector,
        private readonly authContext: AuthenticationContext,
    ) { }

    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this.reflector.getAllAndOverride<SystemRole[]>(
            ROLES_KEY,
            [context.getHandler(), context.getClass()],
        );

        if (!requiredRoles || requiredRoles.length === 0) {
            return true;
        }

        const user = this.authContext.user;
        if (!user || !requiredRoles.includes(user.systemRole)) {
            throw new ForbiddenException('You do not have permission to access this resource');
        }

        return true;
    }
}
