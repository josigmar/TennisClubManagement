import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { UserService } from '../../services/user.service'; 

@Component({
  selector: 'app-booking-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-panel.component.html',
  styleUrls: ['./booking-panel.component.css']
})
export class BookingPanelComponent implements OnInit {
  
  // 1. COMPONENT STATE
  loggedUser: any = null;
  userRole: string = '';

  bookings: any[] = [];
  courtsList: any[] = [];
  usersList: any[] = []; 
  timeSlots: string[] = []; 

  successMessage: string = '';
  errorMessage: string = '';

  minDate: string = new Date().toISOString().split('T')[0];

  newBooking: any = {
    userId: '',
    courtId: '',
    courtName: '',
    date: '',
    startTime: '',
    endTime: ''
  };

  isEditing: boolean = false;
  currentBookingId: number | null = null;
  targetBookingId: number | null = null;

  constructor(
    private router: Router, 
    private bookingService: BookingService,
    private userService: UserService 
  ) {}


  // 2. INITIALIZATION LOGIC
  ngOnInit(): void {
    const sessionData = localStorage.getItem('usuario_tfc');
    
    if (sessionData) {
      this.loggedUser = JSON.parse(sessionData);

      if (!this.loggedUser.id || !this.loggedUser.role) {
        localStorage.removeItem('usuario_tfc');
        this.router.navigate(['/login']);
        return;
      }

      this.userRole = this.loggedUser.role;
    } else {
      this.router.navigate(['/login']);
      return;
    }

    this.generateTimeSlots(); 
    this.loadBookings();
    this.loadCourts();
    
    if (this.userRole === 'admin') {
      this.loadUsers();
    }
  }

  generateTimeSlots(): void {
    for (let i = 8; i <= 23; i++) { 
      const hour = i.toString().padStart(2, '0');
      this.timeSlots.push(`${hour}:00:00`); 
      this.timeSlots.push(`${hour}:30:00`);
    }
  }

  loadUsers(): void {
    this.userService.getUsers(this.loggedUser.id, this.userRole).subscribe({
      next: (response) => this.usersList = response,
      error: (err) => console.error('Error cargando usuarios:', err)
    });
  }


  // 3. FETCH DATA 
  loadBookings(): void {
    this.bookingService.getAllBookings(this.loggedUser.id, this.userRole).subscribe({
      next: (response) => this.bookings = response,
      error: (err) => this.showFeedback('No se pudo cargar el cuadrante de pistas. Comprueba la conexión.', true)
    });
  }
  
  loadCourts(): void {
    this.bookingService.getAllCourts().subscribe({
      next: (response) => this.courtsList = response,
      error: (err) => console.error('Error cargando pistas:', err)
    });
  }

  private showFeedback(message: string, isError: boolean = false): void {
    if (isError) {
      this.errorMessage = message;
      this.successMessage = '';
    } else {
      this.successMessage = message;
      this.errorMessage = '';
    }
    setTimeout(() => {
      this.successMessage = '';
      this.errorMessage = '';
    }, 10000);
  }


  // 4. SAVE BOOKING 
  saveBooking(): void {
    const payload = {
      ...this.newBooking
    };

    if (this.userRole !== 'admin') {
      payload.userId = this.loggedUser.id;
    }

    if (this.isEditing && this.currentBookingId) {
      this.bookingService.updateBooking(this.currentBookingId, payload, this.loggedUser.id, this.userRole).subscribe({
        next: () => {
          const modalElement = document.getElementById('bookingModal');
          if (modalElement) {
            const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
            modalInstance?.hide();

            modalElement.addEventListener('hidden.bs.modal', () => {
              this.showFeedback('Reserva actualizada con éxito');
              this.loadBookings();
              this.resetForm();
            }, { once: true });
          }
        },
        error: (err) => {
          const modalElement = document.getElementById('bookingModal');
          if (modalElement) {
            const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
            modalInstance?.hide();

            modalElement.addEventListener('hidden.bs.modal', () => {
              this.showFeedback('Error al actualizar: ' + (err.error.error || 'Error desconocido'), true);
            }, { once: true });
          }
        }
      });
    } else {
      this.bookingService.createBooking(payload, this.loggedUser.id, this.userRole).subscribe({
        next: () => {
          const modalElement = document.getElementById('bookingModal');
          if (modalElement) {
             const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
             modalInstance?.hide();

             modalElement.addEventListener('hidden.bs.modal', () => {
               this.showFeedback('Reserva creada con éxito');
               this.loadBookings();
               this.resetForm();
             }, { once: true });
          }
        },
        error: (err) => {
          const modalElement = document.getElementById('bookingModal');
          if (modalElement) {
             const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
             modalInstance?.hide();

             modalElement.addEventListener('hidden.bs.modal', () => {
               this.showFeedback('Error al crear la reserva: ' + (err.error.error || 'Error desconocido'), true);
             }, { once: true });
          }
        }
      });
    }
  }


  // 5. EDIT LOGIC
  openNewModal(): void {
     this.resetForm();
     const modalElement = document.getElementById('bookingModal');
     if(modalElement) {
        const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement) || new (window as any).bootstrap.Modal(modalElement);
        modalInstance.show();
     }
  }

  openEditModal(booking: any): void {
    this.isEditing = true;
    this.currentBookingId = booking.id_reserva;
    this.newBooking = {
      userId: booking.id_usuario,
      courtId: booking.id_pista,
      courtName: booking.nombre_pista,
      date: booking.fecha,
      startTime: booking.hora_inicio,
      endTime: booking.hora_fin
    };

    const modalElement = document.getElementById('bookingModal');
    if(modalElement) {
       const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement) || new (window as any).bootstrap.Modal(modalElement);
       modalInstance.show();
    }
  }


  // 6. CANCEL LOGIC
  promptCancel(id: number): void {
    this.targetBookingId = id;
    const modalElement = document.getElementById('cancelModal');
    if (modalElement) {
      new (window as any).bootstrap.Modal(modalElement).show();
    }
  }

  executeCancel(): void {
    if (!this.targetBookingId) return;
    const id = this.targetBookingId;

    const modalElement = document.getElementById('cancelModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
      modalInstance?.hide();

      modalElement.addEventListener('hidden.bs.modal', () => {
        this.bookingService.cancelBooking(id, this.loggedUser.id, this.userRole).subscribe({
          next: () => {
            this.showFeedback('Reserva cancelada correctamente');
            this.loadBookings();
            this.targetBookingId = null;
          },
          error: (err) => {
            this.showFeedback('Error al cancelar: ' + (err.error.error || 'Error desconocido'), true);
            this.targetBookingId = null;
          }
        });
      }, { once: true });
    }
  }

  
  // 7. DELETE LOGIC 
  promptDelete(id: number): void {
    this.targetBookingId = id;
    const modalElement = document.getElementById('deleteModal');
    if (modalElement) {
      new (window as any).bootstrap.Modal(modalElement).show();
    }
  }

  executeDelete(): void {
    if (!this.targetBookingId) return;
    const id = this.targetBookingId;

    const modalElement = document.getElementById('deleteModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
      modalInstance?.hide();

      modalElement.addEventListener('hidden.bs.modal', () => {
        this.bookingService.deleteBooking(id, this.loggedUser.id, this.userRole).subscribe({
          next: () => {
            this.showFeedback('Reserva eliminada del sistema');
            this.loadBookings();
            this.targetBookingId = null;
          },
          error: (err) => {
            this.showFeedback('Error al eliminar: ' + (err.error.error || 'Error desconocido'), true);
            this.targetBookingId = null;
          }
        });
      }, { once: true });
    }
  }

  resetForm(): void {
    this.isEditing = false;
    this.currentBookingId = null;
    this.newBooking = { userId: '', courtId: '', courtName: '', date: '', startTime: '', endTime: '' };
  }
}