import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  providers: [AuthService],
  selector: 'app-register',
  template: `
  <div class="container">
    <h2>Register</h2>
    <form (ngSubmit)="onSubmit()">
      <input [(ngModel)]="username" name="username" placeholder="username" class="form-control mb-2" required />
      <input [(ngModel)]="password" name="password" type="password" placeholder="password" class="form-control mb-2" required />
      <button class="btn btn-success" type="submit">Register</button>
    </form>
    <div *ngIf="msg" class="alert alert-info mt-2">{{msg}}</div>
  </div>
  `
})
export class RegisterComponent {
  username = '';
  password = '';
  msg: string | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.auth.register({ username: this.username, password: this.password }).subscribe({
      next: res => {
        this.msg = res.message || 'Registered';
        setTimeout(() => this.router.navigate(['/login']), 1000);
      },
      error: err => this.msg = err?.error?.message ?? 'Register failed'
    });
  }
}
