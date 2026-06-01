import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CourtService } from '../../services/court.service';

@Component({
  selector: 'app-court-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './court-panel.component.html',
  styleUrls: ['./court-panel.component.css']
})
export class CourtPanelComponent implements OnInit {

  // 1. COMPONENT STATE
  loggedUser: any = null;
  userRole: string = '';

  courts: any[] = [];
  
  successMessage: string = '';
  errorMessage: string = '';

  newCourt: any = {
    nombre_pista: '',
    superficie: ''
  };

  isEditing: boolean = false;
  currentCourtId: number | null = null;
  targetCourtId: number | null = null;

  constructor(
    private router: Router,
    private courtService: CourtService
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

      if (this.userRole !== 'admin') {
        this.router.navigate(['/user-dashboard']);
        return;
      }
    } else {
      this.router.navigate(['/login']);
      return;
    }

    this.loadCourts();
  }


  // 3. FETCH COURTS & FEEDBACK LOGIC
  loadCourts(): void {
    this.courtService.getCourts(this.userRole).subscribe({
      next: (response) => {
        this.courts = response;
      },
      error: (err) => {
        console.error('Error cargando pistas:', err);
        this.showFeedback('No se pudo cargar el listado de pistas.', true);
      }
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


  // 4. SAVE COURT 
  saveCourt(): void {
    if (this.isEditing && this.currentCourtId) {
      this.courtService.updateCourt(this.currentCourtId, this.newCourt, this.userRole).subscribe({
        next: () => {
          const modalElement = document.getElementById('courtModal');
          if (modalElement) {
            const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
            modalInstance?.hide();

            modalElement.addEventListener('hidden.bs.modal', () => {
              this.showFeedback('Pista actualizada con éxito');
              this.loadCourts();
              this.resetForm();
            }, { once: true });
          }
        },
        error: (err) => this.showFeedback('Error al actualizar: ' + (err.error.error || 'Error desconocido'), true)
      });
    } else {
      this.courtService.createCourt(this.newCourt, this.userRole).subscribe({
        next: () => {
          const modalElement = document.getElementById('courtModal');
          if (modalElement) {
            const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
            modalInstance?.hide();

            modalElement.addEventListener('hidden.bs.modal', () => {
              this.showFeedback('Pista creada con éxito');
              this.loadCourts();
              this.resetForm();
            }, { once: true });
          }
        },
        error: (err) => this.showFeedback('Error al crear la pista: ' + (err.error.error || 'Error desconocido'), true)
      });
    }
  }


  // 5. EDIT & DELETE LOGIC 
  openNewModal(): void {
    this.resetForm();
    const modalElement = document.getElementById('courtModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement) || new (window as any).bootstrap.Modal(modalElement);
      modalInstance.show();
    }
  }

  editCourt(court: any): void {
    this.isEditing = true;
    this.currentCourtId = court.id_pista;
    this.newCourt = {
      nombre_pista: court.nombre_pista,
      superficie: court.superficie
    };

    const modalElement = document.getElementById('courtModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement) || new (window as any).bootstrap.Modal(modalElement);
      modalInstance.show();
    }
  }

  promptDelete(id: number): void {
    this.targetCourtId = id;
    const modalElement = document.getElementById('deleteModal');
    if (modalElement) {
      new (window as any).bootstrap.Modal(modalElement).show();
    }
  }

  executeDelete(): void {
    if (!this.targetCourtId) return;
    const id = this.targetCourtId;

    const modalElement = document.getElementById('deleteModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
      modalInstance?.hide();

      modalElement.addEventListener('hidden.bs.modal', () => {
        this.courtService.deleteCourt(id, this.userRole).subscribe({
          next: () => {
            this.showFeedback('Pista eliminada correctamente');
            this.loadCourts();
            this.targetCourtId = null;
          },
          error: (err) => {
            this.showFeedback('Error al eliminar: ' + (err.error.error || 'Error desconocido'), true);
            this.targetCourtId = null;
          }
        });
      }, { once: true });
    }
  }

  resetForm(): void {
    this.isEditing = false;
    this.currentCourtId = null;
    this.newCourt = { nombre_pista: '', superficie: '' };
  }
}