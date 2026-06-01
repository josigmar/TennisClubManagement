import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { LocalityService } from '../../services/locality.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RecaptchaModule, RecaptchaFormsModule } from 'ng-recaptcha'; 
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule, RecaptchaModule, RecaptchaFormsModule],
  templateUrl: './register.component.html', 
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  
  registerForm!: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  localitiesList: any[] = [];

  recaptchaSiteKey: string = environment.recaptchaSiteKey;

  isPasswordVisible: boolean = false;
  isPasswordFocused: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService, 
    private localityService: LocalityService 
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      rol: ['user'],
      nombre: ['', Validators.required],
      apellido_1: ['', Validators.required],
      apellido_2: [''],
      direccion: ['', Validators.required],
      id_poblacion: ['', Validators.required], 
      cp: [{ value: '', disabled: true }], 
      provincia: [{ value: '', disabled: true }],
      telefono: ['', Validators.required],
      nif: ['', Validators.required],
      iban: ['', Validators.required],
      fecha_nacimiento: ['', Validators.required],
      genero: ['', Validators.required],
      nivel_tenis: ['', Validators.required],
      email: ['', [
        Validators.required, 
        Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')
      ]],
      password: ['', [
        Validators.required, 
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[\W_]).{6,}$/)
      ]],
      recaptchaToken: ['', Validators.required],
      acepta_privacidad: [true, Validators.requiredTrue],
      fecha_aceptacion: [new Date().toISOString().split('T')[0]]
    });

    this.loadLocalities();
  }

  loadLocalities(): void {
    this.localityService.getLocalities().subscribe({
      next: (response) => {
        this.localitiesList = response;
      },
      error: (err) => {
        console.error('Error fetching localities:', err);
        this.errorMessage = 'No se pudo cargar el diccionario de poblaciones.';
      }
    });
  }

  onLocalityChange(): void {
    const selectedId = this.registerForm.get('id_poblacion')?.value;
    const selectedLocality = this.localitiesList.find(loc => loc.id_poblacion == selectedId);
    
    if (selectedLocality) {
      this.registerForm.patchValue({
        cp: selectedLocality.cp,
        provincia: selectedLocality.provincia
      });
    } else {
      this.registerForm.patchValue({ cp: '', provincia: '' });
    }
  }

  togglePasswordVisibility(): void {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  onPasswordFocus(): void {
    this.isPasswordFocused = true;
  }

  onPasswordBlur(): void {
    this.isPasswordFocused = false;
  }

  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.registerForm.valid) {
      const payload = this.registerForm.getRawValue();

      this.authService.registerUser(payload).subscribe({
        next: () => {
          this.showFeedback('¡Usuario creado correctamente!');
          
          this.registerForm.reset({
            rol: 'user',
            genero: '',
            nivel_tenis: '',
            id_poblacion: '',
            recaptchaToken: '', 
            acepta_privacidad: true,
            fecha_aceptacion: new Date().toISOString().split('T')[0]
          });
        },
        error: (err) => {
          this.showFeedback(err.error?.error || 'Error al conectar con el servidor local.', true);
        }
      });
    } else {
      this.registerForm.markAllAsTouched();
      this.showFeedback('Por favor, rellena todos los campos obligatorios del formulario.', true);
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
}