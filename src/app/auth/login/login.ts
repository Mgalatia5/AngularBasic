// import { HttpClientModule } from '@angular/common/http';
// import { Component, NgModule } from '@angular/core';
// import { Router, RouterLink } from '@angular/router';
// import { TokenService } from '../token';
// import { AuthService } from '../auth';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';

// @Component({
//   standalone: true,
//   selector: 'app-login',
//   imports: [FormsModule, CommonModule, HttpClientModule, RouterLink],
//   // providers: [AuthService, TokenService],
//   templateUrl: './login.html',
// })
// export class LoginComponent {
//   username = '';
//   password = '';
//   error: string | null = null;

//   constructor(
//     private auth: AuthService,
//     private tokenService: TokenService,
//     private router: Router
//   ) {}

//   onSubmit() {
//     this.auth.login({ username: this.username, password: this.password }).subscribe({
//       next: (res) => {
//         this.tokenService.saveUser({ username: res.username, roles: res.roles, id: res.id });
//         console.log(res);
//         this.tokenService.saveToken(res.token);
//         // alert(res.token);
//         // redirect based on role
//         setTimeout(() => {
//           if (res.roles.includes('ROLE_ADMIN')) this.router.navigate(['/admin']);
//           else this.router.navigate(['/user']);
//         }, 0);
//       },
//       error: (err) => (this.error = err?.error?.message || 'Login failed'),
//     });
//   }
// }

// src/app/auth/login.component.ts
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth';
import { TokenService } from '../token';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.html',
  imports: [FormsModule, CommonModule, HttpClientModule, RouterLink], // add imports if using standalone imports, but not required here if using module bootstrap
})
export class LoginComponent {
  username = '';
  password = '';
  error: string | null = null;

  constructor(
    private auth: AuthService,
    private tokenService: TokenService,
    private router: Router
  ) {}

  onSubmit() {
    this.auth.login({ username: this.username, password: this.password }).subscribe({
      next: (res) => {
        // Save token before navigation
        this.tokenService.saveToken(res.token);
        this.tokenService.saveUser({ username: res.username, roles: res.roles, id: res.id });

        // Microtask to allow interceptor pick-up under SSR/zoneless
        if (res.roles.includes('ROLE_ADMIN')) this.router.navigate(['/admin']);
        else this.router.navigate(['/user']);
      },
      error: (err) => (this.error = err?.error?.message || 'Login failed'),
    });
  }
}
