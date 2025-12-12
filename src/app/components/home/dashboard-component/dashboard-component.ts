import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common'; // ← ADD THESE
import { AuthService } from '../../../services/auth-service';
import { HttpClient } from '@angular/common/http';
import { Env } from '../../../env';

@Component({
  selector: 'app-dashboard-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiUrl = Env.apiUrl;

  data = signal<string | null>(null);
  hasCreatePermission = computed(() =>
    this.authService.getUserPermissions().includes('CREATE_USER')
  );

  ngOnInit(): void {
    this.http.get(`${this.apiUrl}/auth/admin`, { responseType: 'text' }).subscribe({
      next: (response) => this.data.set(response),
      error: (err) => {
        console.error('Backend error:', err);
        this.data.set('Error: ' + err.status + ' – ' + err.statusText);
      }
    });
  }

  logout(): void {
    this.authService.logout();
    window.location.href = '/login';
  }
}
