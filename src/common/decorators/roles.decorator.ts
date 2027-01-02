import { SetMetadata } from '@nestjs/common';
import type { SystemRole } from '../../auth/auth.types';

export const ROLES_KEY = 'roles';

/**
 * Đánh dấu các systemRole được phép truy cập route hoặc controller.
 */
export const Roles = (...roles: SystemRole[]) => SetMetadata(ROLES_KEY, roles);
