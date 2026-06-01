import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewsService {

  // 1. API ENDPOINT CONFIGURATION
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}


  // 2. CRUD NOTICIAS
  getNews(): Observable<any> {
    return this.http.get(`${this.apiUrl}/news`);
  }

  createNews(newsData: any, rol: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/news`, { 
      ...newsData, 
      rol: rol 
    });
  }

  updateNews(id: number, newsData: any, rol: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/news/${id}`, { 
      ...newsData, 
      rol: rol 
    });
  }

  deleteNews(id: number, rol: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/news/${id}`, { 
      body: { rol: rol } 
    });
  }
}