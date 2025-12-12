
// New functional guard for role-based authorization.
// Why: Protects routes based on user role (e.g., only 'ROLE_ADMIN' for admin pages).
// Configured via route data: { ..., data: { requiredRole: 'ROLE_ADMIN' } }
// Redirects to login or forbidden if unauthorized.

import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from './auth-service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const requiredRole = route.data['requiredRole'] as string;

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  const userRole = authService.getUserRole();
  if (userRole !== requiredRole) {
    router.navigate(['/forbidden']); // Assume a forbidden component exists
    return false;
  }

  return true;
};
