// // import { Injectable } from '@angular/core';

// // const TOKEN_KEY = 'verySecretJwtKeyChangeMeToAStrongOne';
// // const USER_KEY = 'auth-user';

// // @Injectable({ providedIn: 'root' })
// // export class TokenService {
// //   signOut(): void {
// //     window.sessionStorage.clear();
// //   }

// //   public saveToken(token: string): void {
// //     window.sessionStorage.setItem(TOKEN_KEY, token);
// //   }

// //   public getToken(): string | null {
// //     return window.sessionStorage.getItem(TOKEN_KEY);
// //   }

// //   public saveUser(user: any): void {
// //     window.sessionStorage.setItem(USER_KEY, JSON.stringify(user));
// //   }

// //   public getUser(): any {
// //     const user = window.sessionStorage.getItem(USER_KEY);
// //     if (user) return JSON.parse(user);
// //     return null;
// //   }
// // }


// import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
// import { isPlatformBrowser } from '@angular/common';

// const TOKEN_KEY = 'auth-token';
// const USER_KEY = 'auth-user';

// @Injectable({ providedIn: 'root' })
// export class TokenService {

//   constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

//   private isBrowser(): boolean {
//     return isPlatformBrowser(this.platformId);
//   }

//     saveUser(user: any): void {
//     if (this.isBrowser()) {
//       localStorage.setItem(USER_KEY, JSON.stringify(user));

//       // alert('User saved in localStorage \n' + this.getUser().roles);
//     }
//   }

//   signOut(): void {
//     if (this.isBrowser()) {
//       localStorage.clear();
//     }
//   }

//   saveToken(token: string): void {
//     if (this.isBrowser()) {
//       var tok = localStorage.setItem(TOKEN_KEY, token);
//       // alert('Token saved in localStorage \n' + this.getToken());
//     }else{
//       alert('No localStorage stored - not in browser');
//     }
//   }

//   getToken(): string | null {
//     if (this.isBrowser()) {
//       return localStorage.getItem(TOKEN_KEY);
//     }
//     return null;
//   }

//   getUser(): any {
//     if (this.isBrowser()) {
//       const user = localStorage.getItem(USER_KEY);
//       if (user) {
//         return JSON.parse(user);
//       }
//     }
//     return null;
//   }
// }




// src/app/auth/token.service.ts
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const TOKEN_KEY = 'auth-token';
const USER_KEY = 'auth-user';

@Injectable({ providedIn: 'root' })
export class TokenService {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  saveUser(user: any): void {
    if (this.isBrowser()) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  }

  signOut(): void {
    if (this.isBrowser()) {
      localStorage.clear();
    }
  }

  saveToken(token: string): void {
    if (this.isBrowser()) {
      localStorage.setItem(TOKEN_KEY, token);
    }
  }

  getToken(): string | null {
    if (this.isBrowser()) {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  }

  getUser(): any {
    if (this.isBrowser()) {
      const user = localStorage.getItem(USER_KEY);
      if (user) {
        return JSON.parse(user);
      }
    }
    return null;
  }
}
