import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NewsService } from '../../services/news.service';

@Component({
  selector: 'app-news-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './news-panel.component.html',
  styleUrls: ['./news-panel.component.css']
})
export class NewsPanelComponent implements OnInit {

  // 1. COMPONENT STATE
  loggedUser: any = null;
  userRole: string = '';

  newsList: any[] = [];
  
  successMessage: string = '';
  errorMessage: string = '';

  newEntry: any = {
    titulo: '',
    cuerpo: '',
    imagen: '' 
  };

  isEditing: boolean = false;
  currentNewsId: number | null = null;
  targetNewsId: number | null = null;

  constructor(
    private router: Router,
    private newsService: NewsService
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

    this.loadNews();
  }


  // 3. FETCH NEWS & FEEDBACK LOGIC
  loadNews(): void {
    this.newsService.getNews().subscribe({
      next: (response) => {
        this.newsList = response;
      },
      error: (err) => {
        console.error('Error cargando noticias:', err);
        this.showFeedback('No se pudo cargar el listado de noticias.', true);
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


  // 4. SAVE NEWS 
  saveNews(): void {
    if (this.isEditing && this.currentNewsId) {
      this.newsService.updateNews(this.currentNewsId, this.newEntry, this.userRole).subscribe({
        next: () => {
          const modalElement = document.getElementById('newsModal');
          if (modalElement) {
            const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
            modalInstance?.hide();

            modalElement.addEventListener('hidden.bs.modal', () => {
              this.showFeedback('Entrada actualizada con éxito');
              this.loadNews();
              this.resetForm();
            }, { once: true });
          }
        },
        error: (err) => this.showFeedback('Error al actualizar: ' + (err.error.error || 'Error desconocido'), true)
      });
    } else {
      this.newsService.createNews(this.newEntry, this.userRole).subscribe({
        next: () => {
          const modalElement = document.getElementById('newsModal');
          if (modalElement) {
            const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
            modalInstance?.hide();

            modalElement.addEventListener('hidden.bs.modal', () => {
              this.showFeedback('Entrada publicada con éxito');
              this.loadNews();
              this.resetForm();
            }, { once: true });
          }
        },
        error: (err) => this.showFeedback('Error al publicar: ' + (err.error.error || 'Error desconocido'), true)
      });
    }
  }


  // 5. EDIT & DELETE LOGIC 
  openNewModal(): void {
    this.resetForm();
    const modalElement = document.getElementById('newsModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement) || new (window as any).bootstrap.Modal(modalElement);
      modalInstance.show();
    }
  }

  editNews(newsItem: any): void {
    this.isEditing = true;
    this.currentNewsId = newsItem.id_noticia;
    this.newEntry = {
      titulo: newsItem.titulo,
      cuerpo: newsItem.cuerpo,
      imagen: newsItem.imagen
    };

    const modalElement = document.getElementById('newsModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement) || new (window as any).bootstrap.Modal(modalElement);
      modalInstance.show();
    }
  }

  promptDelete(id: number): void {
    this.targetNewsId = id;
    const modalElement = document.getElementById('deleteModal');
    if (modalElement) {
      new (window as any).bootstrap.Modal(modalElement).show();
    }
  }

  executeDelete(): void {
    if (!this.targetNewsId) return;
    const id = this.targetNewsId;

    const modalElement = document.getElementById('deleteModal');
    if (modalElement) {
      const modalInstance = (window as any).bootstrap.Modal.getInstance(modalElement);
      modalInstance?.hide();

      modalElement.addEventListener('hidden.bs.modal', () => {
        this.newsService.deleteNews(id, this.userRole).subscribe({
          next: () => {
            this.showFeedback('Entrada eliminada correctamente');
            this.loadNews();
            this.targetNewsId = null;
          },
          error: (err) => {
            this.showFeedback('Error al eliminar: ' + (err.error.error || 'Error desconocido'), true);
            this.targetNewsId = null;
          }
        });
      }, { once: true });
    }
  }

  resetForm(): void {
    this.isEditing = false;
    this.currentNewsId = null;
    this.newEntry = { titulo: '', cuerpo: '', imagen: '' };
  }
}