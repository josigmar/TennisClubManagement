import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  // 1. COMPONENT STATE
  email = '';
  password = '';
  successMessage = '';
  errorMessage = ''; 

  constructor(private authService: AuthService, private router: Router) {}
  

  // 2. AUTHENTICATION LOGIC
  login() { 
    const credentials = { email: this.email, password: this.password };
    
    this.authService.login(credentials).subscribe({
      next: (response) => {        
        if (response && response.user) {
          this.successMessage = 'Bienvenido, ' + response.user.name;
          this.errorMessage = ''; 
          this.openSuccessModal();
          (window as any).currentUserRole = response.user.role;
        }
      },
      error: (err) => {
        this.showFeedback(err.error?.error || 'Fallo de conexión con el servidor', true);
      }
    });
  }


  // 3. UI FEEDBACK LOGIC
  private showFeedback(message: string, isError: boolean = false): void {
    if (isError) {
      this.errorMessage = message;
      this.successMessage = '';
    } else {
      this.successMessage = message;
      this.errorMessage = '';
    }
    this.clearMessagesAfterDelay();
  }

  private clearMessagesAfterDelay(): void {
    setTimeout(() => {
      this.errorMessage = '';
    }, 10000); 
  }


  // 4. MODAL & REDIRECT LOGIC
  openSuccessModal() {
    const modalElement = document.getElementById('loginSuccessModal');
    if (modalElement) {
      const modalInstance = new (window as any).bootstrap.Modal(modalElement);

      modalElement.addEventListener('shown.bs.modal', () => {
        document.getElementById('btnAceptarLogin')?.focus();
      }, { once: true });

      modalInstance.show();
    }
  }

  redirectToDashboard() {
    const modalElement = document.getElementById('loginSuccessModal');
    const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
    modalInstance?.hide();

    if ((window as any).currentUserRole === 'admin') {
      this.router.navigate(['/admin-dashboard']);
    } else {
      this.router.navigate(['/user-dashboard']);
    }
  }
}