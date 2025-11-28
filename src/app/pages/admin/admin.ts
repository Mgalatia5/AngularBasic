// import { TokenService } from './../../auth/token';
// import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
// import { HttpClient, HttpClientModule } from '@angular/common/http';
// import { environment } from '../../environment/environment';
// import { CommonModule } from '@angular/common';
// import { User } from '../../model/user';

// @Component({
//   standalone: true,
//   imports: [CommonModule, HttpClientModule],
//   selector: 'admin',
//   templateUrl: './admin.html',
//   providers: [],
// })
// export class AdminComponent implements OnInit {
//   users: User[] | null = null;
//   error: any;
//   constructor(private http: HttpClient, private tokenService: TokenService) {}
//   ngOnInit() {
//     // alert(localStorage.getItem('token'));
//     this.http
//       .get<User[]>(`${environment.apiUrl}/admin/getusers`, {
//         headers: {
//           Authorization: `Bearer ${this.tokenService.getToken()}`,
//         },
//       })
//       .subscribe({
//         next: (res) => {
//           this.users = res;
//           // console.log(this.data.message);
//         },
//         error: (err) => (this.error = err?.error?.message || 'Cannot load admin data'),
//       });
//   }
// }

// src/app/pages/admin.component.ts
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment/environment';
import { CommonModule } from '@angular/common';
import { User } from '../../model/user';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'admin',
  templateUrl: './admin.html',
})
export class AdminComponent implements OnInit {
  users: User[] | null = null;
  error: any;
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.gerUsers();
  }
  gerUsers() {
    this.http.get<User[]>(`${environment.apiUrl}/admin/getusers`).subscribe({
      next: (res) => {
        this.users = res;
        this.cdr.detectChanges();
      },
      error: (err) => (this.error = err?.error?.message || 'Cannot load admin data'),
    });
  }
}
