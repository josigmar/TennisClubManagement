import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {  

  // 1. API ENDPOINT CONFIGURATION
  private apiUrl = 'http://localhost:8080/api'; 

  constructor(private http: HttpClient) { }


  // 2. GET BOOKINGS & COURTS
  getAllBookings(userId: number, role: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/bookings`, {
      params: { userId: userId.toString(), rol: role }
    });
  }

  getAllCourts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/courts-list`);
  }


  // 3. CRUD RESERVAS
  createBooking(bookingData: any, actionUserId: number, role: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/bookings`, {
      ...bookingData,
      actionUserId: actionUserId,
      rol: role
    });
  }

  updateBooking(id: number, bookingData: any, actionUserId: number, role: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/bookings/${id}`, {
      ...bookingData,
      actionUserId: actionUserId,
      rol: role
    });
  }

  cancelBooking(id: number, actionUserId: number, role: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/bookings/cancel/${id}`, {
      actionUserId: actionUserId,
      rol: role
    });
  }

  deleteBooking(id: number, actionUserId: number, role: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/bookings/${id}`, {
      body: { 
        actionUserId: actionUserId, 
        rol: role 
      }
    });
  }


  // 4. OFFCANVAS HELPER (Pistas disponibles)
  getAvailableCourts(fecha: string, horaInicio: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/courts-available`, {
      params: { 
        fecha: fecha, 
        hora_inicio: horaInicio 
      }
    });
  }
}