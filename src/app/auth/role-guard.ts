// import { Injectable } from '@angular/core';
// import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
// import { TokenService } from './token';

// @Injectable({ providedIn: 'root' })
// export class RoleGuard implements CanActivate {
//   constructor(private tokenService: TokenService, private router: Router) {}

//   canActivate(route: ActivatedRouteSnapshot): boolean {
//     const expectedRoles = route.data['roles'] as Array<string>;
//     const user = this.tokenService.getUser();
//     if (!user) {
//       this.router.navigate(['/login']);
//       return false;
//     }
//     const roles: string[] = user.roles || [];
//     const matched = roles.some(r => expectedRoles.includes(r));
//     if (!matched) {
//       // optionally redirect
//       this.router.navigate(['/login']);
//     }
//     return matched;
//   }
// }


// src/app/auth/role-guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { TokenService } from './token';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private tokenService: TokenService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRoles = route.data['roles'] as Array<string>;
    const user = this.tokenService.getUser();
    if (!user) {
      this.router.navigate(['/login']);
      return false;
    }
    const roles: string[] = user.roles || [];
    const matched = roles.some(r => expectedRoles.includes(r));
    if (!matched) {
      this.router.navigate(['/login']);
      return false;   // <-- return false here
    }
    return true;
  }
}








