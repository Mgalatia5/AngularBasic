


// permission.guard.ts
// New functional guard for permission-based authorization.
// Why: For routes requiring specific permissions (e.g., ['CREATE_USER']).
// Configured via route data: { ..., data: { requiredPermissions: ['CREATE_USER'] } }
// Checks if user has ALL required permissions.

import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from './auth-service';

export const permissionGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const requiredPermissions = route.data['requiredPermissions'] as string[];

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  const userPermissions = authService.getUserPermissions();
  const hasPermissions = requiredPermissions.every(perm => userPermissions.includes(perm));

  if (!hasPermissions) {
    router.navigate(['/forbidden']);
    return false;
  }

  return true;
};
