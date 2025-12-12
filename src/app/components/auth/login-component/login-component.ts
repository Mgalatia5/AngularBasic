

// login.component.ts
// Production-ready login component for Angular 20.x
// Features:
// - Signals for reactive state (username, password, loading, error)
// - Auto-redirect if already logged in
// - Loading spinner during login
// - Clear error messages on new attempts
// - Proper cleanup and type safety
// - Uses AuthService with refresh token support

import { Component, inject, signal, effect, OnDestroy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css']
})
export class LoginComponent implements OnDestroy {
  private authService = inject(AuthService);
  private router = inject(Router);

  // Reactive state using signals (Angular 20+ best practice)
  username = signal('');
  password = signal('');
  loading = signal(false);
  error = signal<string | null>(null);

  constructor() {
    // Auto-redirect if user is already authenticated
    // Why: Prevents logged-in users from seeing login page
    effect(() => {
      if (this.authService.isAuthenticated()) {
        this.router.navigate(['/dashboard']);
      }
    });
  }

  // Login submission
  onSubmit(): void {
    // Reset error and set loading
    this.error.set(null);
    this.loading.set(true);
localStorage.clear();

    const username = this.username().trim();
    const password = this.password().trim();

    // Basic client-side validation
    if (!username || !password) {
      this.error.set('Please enter both username and password');
      this.loading.set(false);
      return;
    }

    this.authService.login(username, password).subscribe({
      next: () => {
        // Login successful → redirect to dashboard
        // No need to store tokens here — AuthService already does it
        this.loading.set(false);
        this.router.navigate(['/admin']);
      },
      error: (err: any) => {
        // Handle different error cases from backend
        this.loading.set(false);

        if (err.status === 401) {
          this.error.set('Invalid username or password');
        } else if (err.status === 0 || !navigator.onLine) {
          this.error.set('Cannot connect to server. Check your internet connection.');
        } else {
          this.error.set(err.error?.message || 'Login failed. Please try again.');
        }
      }
    });
  }

  // Optional: Clear error when user starts typing again
  // Improves UX — error disappears as soon as user corrects input
  onInputChange(): void {
    if (this.error()) {
      this.error.set(null);
    }
  }

  // Cleanup (rarely needed with signals, but good practice)
  ngOnDestroy(): void {
    // Signals auto-cleanup, but included for completeness
  }
}
