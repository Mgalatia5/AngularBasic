import { Injectable, inject, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { tap, catchError, switchMap } from 'rxjs/operators';
import { Env } from '../env';

// Helper to detect if we're in browser or server
export const isBrowser = typeof window !== 'undefined' && typeof window.document !== 'undefined';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = Env.apiUrl;
  private accessTokenKey = 'accessToken';
  private refreshTokenKey = 'refreshToken';
  private isRefreshing = false;
  private refreshTokenSubject = new BehaviorSubject<string | null>(null);

  // SAFE: Only runs in browser
  private getItem(key: string): string | null {
    return isBrowser ? localStorage.getItem(key) : null;
  }

    private removeItem(key: string): void {
    if (isBrowser) {
      localStorage.removeItem(key);
    }
  }

  private setItem(key: string, value: string): void {
    if (isBrowser) {
      localStorage.setItem(key, value);
    }
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, { username, password }).pipe(
      tap((response: any) => {
        if (response.accessToken && response.refreshToken) {
          this.setItem(this.accessTokenKey, response.accessToken);
          this.setItem(this.refreshTokenKey, response.refreshToken);
        }else{
          this.logout();
          alert("Something went wrong, try again or check your system admin");
        }
      })
    );
  }

  refreshToken(): Observable<any> {
    const refreshToken = this.getItem(this.refreshTokenKey);
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token'));
    }
    return this.http.post(`${this.apiUrl}/refresh`, { refreshToken }).pipe(
      tap((response: any) => {
        if (response.accessToken) {
          this.setItem(this.accessTokenKey, response.accessToken);
          this.refreshTokenSubject.next(response.accessToken);
        }
      }),
      catchError((err) => {
        this.logout();
        return throwError(() => err);
      })
    );
  }

  handleRefresh(originalRequest: Observable<any>): Observable<any> {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
      this.refreshTokenSubject.next(null);
      return this.refreshToken().pipe(
        switchMap(() => originalRequest),
        tap(() => this.isRefreshing = false)
      );
    } else {
      return this.refreshTokenSubject.pipe(
        switchMap((token) => token ? originalRequest : throwError(() => new Error('Refresh failed')))
      );
    }
  }

  logout(): void {
    this.removeItem(this.accessTokenKey);
    this.removeItem(this.refreshTokenKey);
  }

  // SAFE: No crash on server
  isAuthenticated(): boolean {
    return !!this.getItem(this.accessTokenKey);
  }

  getAccessToken(): string | null {
    return this.getItem(this.accessTokenKey);
  }


  // NEW: Extract authorities from JWT (Spring standard)
  private getAuthorities(): string[] {
    const token = this.getAccessToken();
    // const token = "    eyJhbGciOiJIUzI1NiJ9.eyJhdXRob3JpdGllcyI6WyJDUkVBVEVfVVNFUiIsIlZJRVdfQURNSU5fUEFHRSIsIlJPTEVfQURNSU4iXSwic3ViIjoiYWRtaW5AZ21haWwuY29tIiwiaWF0IjoxNzY1NTQyMzE2LCJleHAiOjE3NjU1NDMyMTZ9.hNBjhClGvduoma-P00_53mFb7MQ6sXnWpxj0uW7H9vY"
    // alert(token);
    if (!token || !isBrowser) return [];

    try {
      const payload = token.split('.')[1];
      const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
      // alert(decoded.authorities);
      return decoded.authorities || [];  // ← This is what Spring puts
    } catch {
      return [];
    }
  }

  // NEW: Get role from authorities (Spring convention: starts with ROLE_)
  getUserRole(): string {
    const authorities = this.getAuthorities();
    const role = authorities.find(auth => auth.startsWith('ROLE_'));
    return role || 'ROLE_USER'; // fallback
  }

  // NEW: Get all permissions (excluding the role)
  getUserPermissions(): string[] {
    const authorities = this.getAuthorities();
    return authorities.filter(auth => !auth.startsWith('ROLE_'));
  }
}



