// import { Injectable } from '@angular/core';
// import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { TokenService } from './token';
// import { HttpInterceptorFn } from '@angular/common/http';

// @Injectable()
// export class TokenInterceptor implements HttpInterceptor {
//   constructor(private token: TokenService) {}

//   intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
//     const token = this.token.getToken();
//     if (token) {
//       const cloned = req.clone({ headers: req.headers.set('Authorization', 'Bearer ' + token) });
//       return next.handle(cloned);
//     } else {
//       return next.handle(req);
//     }
//   }
// }



// src/app/auth/auth.interceptor.ts
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TokenService } from './token';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const tokenService = inject(TokenService);
  const token = tokenService.getToken();

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};
