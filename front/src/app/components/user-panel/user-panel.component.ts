import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { LocalityService } from '../../services/locality.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-panel.component.html',
  styleUrls: ['./user-panel.component.css']
})
export class UserPanelComponent implements OnInit {

  // 1. COMPONENT STATE
  loggedUser: any = null;
  userRole: string = '';

  users: any[] = [];
  localitiesList: any[] = [];
  successMessage: string = '';
  errorMessage: string = '';

  editingUser: any = {
    nombre: '', apellido_1: '', apellido_2: '', direccion: '', id_poblacion: '',
    cp: '', provincia: '', telefono: '', nif: '', iban: '', fecha_nacimiento: '',
    genero: '', nivel_tenis: '', email: '', rol: '', password: '' 
  };

  isEditing: boolean = false;
  currentUserId: number | null = null;
  userToDeleteId: number | null = null;

  constructor(
    private router: Router, 
    private userService: UserService,
    private localityService: LocalityService,
    private authService: AuthService 
  ) {}


  // 2. INITIALIZATION LOGIC
  ngOnInit(): void {
    const sessionData = localStorage.getItem('usuario_tfc');
    
    if (sessionData) {
      this.loggedUser = JSON.parse(sessionData);

      if (!this.loggedUser.id || !this.loggedUser.role) {
        this.authService.logout();
        this.router.navigate(['/login']);              
        return;
      }

      this.userRole = this.loggedUser.role;
    } else {
      this.router.navigate(['/login']);
      return;
    }

    this.loadUsers();
    this.loadLocalities();
  }


  // 3. FETCH DATA 
  loadUsers(): void {
    this.userService.getUsers(this.loggedUser.id, this.userRole).subscribe({
      next: (response) => {
        this.users = response;
      },
      error: (err) => {
        console.error('Error fetching users:', err);
        this.showFeedback('No se pudieron cargar los datos del perfil. Comprueba la conexión.', true);
      }
    });
  }

  loadLocalities(): void {
    this.localityService.getLocalities().subscribe({
      next: (response) => this.localitiesList = response,
      error: (err) => console.error('Error fetching localities:', err)
    });
  }


  // 4. REACTIVE UI LOGIC
  onLocalityChange(): void {
    const selectedLocality = this.localitiesList.find(loc => loc.id_poblacion == this.editingUser.id_poblacion);
    if (selectedLocality) {
      this.editingUser.cp = selectedLocality.cp;
      this.editingUser.provincia = selectedLocality.provincia;
    } else {
      this.editingUser.cp = '';
      this.editingUser.provincia = '';
    }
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


  // 5. UPDATE USER PROFILE
  saveUser(): void {
    const payload = {
      ...this.editingUser
    };

    if (this.userRole === 'admin') {
       payload.rol_nuevo = this.editingUser.rol; 
    }

    if (this.currentUserId) {
      this.userService.updateUser(this.currentUserId, payload, this.loggedUser.id, this.userRole).subscribe({
        next: () => {
          const modalElement = document.getElementById('userModal');
          if (modalElement) {
            const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
            modalInstance?.hide();

            modalElement.addEventListener('hidden.bs.modal', () => {
              
              if (this.currentUserId === this.loggedUser.id && this.editingUser.rol !== this.userRole) {
                this.openSelfDemotionModal();
                return;
              }
              
              this.showFeedback('Perfil actualizado con éxito');
              this.loadUsers(); 
              this.resetForm(); 
            }, { once: true });
          }
        },
        error: (err) => {
          const modalElement = document.getElementById('userModal');
          if (modalElement) {
             const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
             modalInstance?.hide();

             modalElement.addEventListener('hidden.bs.modal', () => {
               this.showFeedback('Error al actualizar: ' + (err.error.error || 'Error desconocido'), true);
             }, { once: true });
          }
        }
      });
    }    
  }

  private openSelfDemotionModal(): void {
    const modalElement = document.getElementById('selfDemotionModal');
    if (modalElement) {
      const modalInstance = new (window as any).bootstrap.Modal(modalElement, {
        backdrop: 'static',
        keyboard: false
      });
      modalInstance.show();
    }
  }

  executeSelfDemotionLogout(): void {
    const modalElement = document.getElementById('selfDemotionModal');
    
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
      if (modalInstance) {
        modalInstance.hide();
      }

      modalElement.addEventListener('hidden.bs.modal', () => {
        this.authService.logout();
        this.router.navigate(['/login']);
      }, { once: true });
    }
  }

  
  // 6. EDIT & DELETE LOGIC
  openEditModal(user: any): void {
    this.isEditing = true;
    this.currentUserId = user.id_usuario;
    
    this.editingUser = {
      nombre: user.nombre, apellido_1: user.apellido_1, apellido_2: user.apellido_2,
      direccion: user.direccion, id_poblacion: user.id_poblacion, cp: user.cp, 
      provincia: user.provincia, telefono: user.telefono, nif: user.nif, 
      iban: user.iban, fecha_nacimiento: user.fecha_nacimiento, genero: user.genero, 
      nivel_tenis: user.nivel_tenis, email: user.email, rol: user.rol, password: '' 
    };

    const modalElement = document.getElementById('userModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement) || new (window as any).bootstrap.Modal(modalElement);
      modalInstance.show();
    }
  }

  confirmDelete(id: number): void {
    this.userToDeleteId = id;
    const modalElement = document.getElementById('deleteConfirmModal');
    if (modalElement) {
      const modalInstance = new (window as any).bootstrap.Modal(modalElement);
      modalInstance.show();
    }
  }

  executeDelete(): void {
    if (!this.userToDeleteId) return;
    const id = this.userToDeleteId;

    const modalElement = document.getElementById('deleteConfirmModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
      modalInstance?.hide();

      modalElement.addEventListener('hidden.bs.modal', () => {
        this.userService.deleteUser(id, this.loggedUser.id, this.userRole).subscribe({
          next: () => {
            this.showFeedback('Cuenta eliminada correctamente');
            
            if (id === this.loggedUser.id) {
              this.authService.logout(); 
              this.router.navigate(['/login']);
            } else {
               this.loadUsers();
            }
            this.userToDeleteId = null;
          },
          error: (err) => {
            this.showFeedback('Error al eliminar: ' + (err.error.error || 'Error desconocido'), true);
            this.userToDeleteId = null;
          }
        });
      }, { once: true });
    }
  }

  resetForm(): void {
    this.isEditing = false;
    this.currentUserId = null;
    this.editingUser = { nombre: '', apellido_1: '', apellido_2: '', direccion: '', id_poblacion: '', cp: '', provincia: '', telefono: '', nif: '', iban: '', fecha_nacimiento: '', genero: '', nivel_tenis: '', email: '', rol: '', password: '' };
  }
}