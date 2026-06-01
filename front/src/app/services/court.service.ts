import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CourtService {

  // 1. API ENDPOINT CONFIGURATION
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}


  // 2. CRUD PISTAS
  getCourts(rol: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/courts`, {
      params: { rol: rol } 
    });
  }

  createCourt(courtData: any, rol: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/courts`, { 
      ...courtData, 
      rol: rol 
    });
  }

  updateCourt(id: number, courtData: any, rol: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/courts/${id}`, { 
      ...courtData, 
      rol: rol 
    });
  }

  deleteCourt(id: number, rol: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/courts/${id}`, { 
      body: { rol: rol } 
    });
  }
}