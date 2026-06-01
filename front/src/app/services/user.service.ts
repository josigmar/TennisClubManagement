import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  // 1. API ENDPOINT CONFIGURATION
  private apiUrl = 'http://localhost:8080/api'; 

  constructor(private http: HttpClient) { }


  // 2. CRUD USUARIOS (Filtro por identidad)
  getUsers(userId: number, role: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/users`, {
      params: { userId: userId.toString(), rol: role }
    });
  }

  updateUser(id: number, userData: any, actionUserId: number, role: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/users/${id}`, {
      ...userData,
      actionUserId: actionUserId,
      rol: role
    });
  }

  deleteUser(id: number, actionUserId: number, role: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${id}`, {
      body: { 
        actionUserId: actionUserId, 
        rol: role 
      }
    });
  }
}