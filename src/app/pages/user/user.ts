import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { environment } from '../../environment/environment';
import { CommonModule } from '@angular/common';
import { TokenService } from '../../auth/token';

@Component({
  imports: [CommonModule, HttpClientModule],
  standalone: true,
  providers: [TokenService],
  templateUrl: './user.html',
})
export class UserComponent implements OnInit {
  data: any;
  constructor(private http: HttpClient, private tokenService: TokenService) {}
  ngOnInit() {
    this.http.get(`${environment.apiUrl}/user/dashboard`,{
      headers: {
        Authorization: 'Bearer ' + this.tokenService.getToken()
      }
    }).subscribe((res) => (this.data = res));
  }
}
