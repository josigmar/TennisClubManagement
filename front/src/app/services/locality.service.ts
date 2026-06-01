import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocalityService {

  // 1. API ENDPOINT CONFIGURATION
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }


  // 2. CATALOGO DE POBLACIONES
  getLocalities(): Observable<any> {
    return this.http.get(`${this.apiUrl}/localities`);
  }
}