import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../model/User';
import { catchError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  private apiUrl = 'http://localhost:8080/api/admin/getusers';
  // private apiUrl = 'https://fakestoreapi.com/users';

  getUsers(): Observable<User[]> {
    // Logic to get users
    return this.http.get<User[]>(this.apiUrl);
  }

  updateUser(user: User): Observable<User> {
    // Logic to update user
    return this.http.put<User>(`${this.apiUrl}/${user.id}`, user).pipe(
      catchError((error) => {
        console.error('Error updating user:', error);
        throw error;
      })
    );
  }

  saveUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(
      catchError((error) => {
        console.error('Error Creating user:', error);
        throw error;
      })
    );
  }

  removeUser(user: User): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/${user.id}`).pipe(
      catchError((error) => {
        console.error('Error removing user:', error);
        throw error;
      })
    );
  }
}
