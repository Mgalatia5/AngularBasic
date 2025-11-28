// import { Component, signal } from '@angular/core';
// import { RouterModule, RouterOutlet } from '@angular/router';
// import { TokenService } from './auth/token';
// import { HttpClient } from '@angular/common/http';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet, RouterModule],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('angular-rbac');

//   constructor(private tokenService: TokenService, private http: HttpClient) {}


//     logout() {
//     return this.http
//       .get(`http://localhost:8080/logout`, {
//         headers: {
//           Authorization: `Bearer ${this.tokenService.getToken()}`,
//         },
//       })
//       .subscribe({
//         next: (res) => {
//           this.tokenService.signOut();
//           alert('Logged out successfully');
//           window.location.href = '/login';
//         },
//         error(err) {
//           alert('This might kill someone : '+ err.message);
//         },
//       });
//   }
// }


// src/app.component.ts (or ./app.ts in your code)
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // keep your signal if you want
  constructor() {}

  logout(){}
}
