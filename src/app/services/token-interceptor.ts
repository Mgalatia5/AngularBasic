
// token.interceptor.ts
// Enhanced interceptor for refresh token handling.
// Why: Automatically adds token to requests and handles 401 by refreshing.
// Prevents logout on expiration; improves UX.
// Uses RxJS for retry logic after refresh.

import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, throwError, catchError, switchMap } from 'rxjs';
import { AuthService } from './auth-service';

export const tokenInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  const authService = inject(AuthService);
  let token = authService.getAccessToken();

  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next(req).pipe(
    catchError((error: any) => {
      if (error instanceof HttpErrorResponse && error.status === 401) {
        // Handle 401 by refreshing
        return authService.handleRefresh(next(req));
      }
      return throwError(() => error);
    })
  );
};
