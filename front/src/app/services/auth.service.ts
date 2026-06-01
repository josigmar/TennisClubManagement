import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  // 1. API ENDPOINT CONFIGURATION (Configuración de la ruta)
  private apiUrl = 'http://localhost:8080/api';

  private currentUserSubject = new BehaviorSubject<any>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) { }


  // 2. SESSION MANAGEMENT LOGIC
  private getUserFromStorage(): any {
    const sessionData = localStorage.getItem('usuario_tfc');
    if (sessionData) {
      try {
        const parsed = JSON.parse(sessionData);
        if (parsed.id && parsed.role) {
          return parsed;
        }
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  logout(): void {
    localStorage.removeItem('usuario_tfc');
    this.currentUserSubject.next(null); 
  }


  // 3. HTTP METHODS -> AUTHENTICATION METHODS
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: any) => {
        if (response.status === 'success' && response.user) {
          localStorage.setItem('usuario_tfc', JSON.stringify(response.user));
          this.currentUserSubject.next(response.user);
        }
      })
    );
  }

  registerUser(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }
}