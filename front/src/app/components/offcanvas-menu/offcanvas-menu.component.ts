import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsService } from '../../services/news.service';
import { BookingService } from '../../services/booking.service';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-offcanvas-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './offcanvas-menu.component.html',
  styleUrls: ['./offcanvas-menu.component.css']
})
export class OffcanvasMenuComponent implements OnInit, OnDestroy {

  newsList: any[] = [];
  availableCourts: any[] = [];
  
  currentTimeSlot: string = '';
  private timeSubscription!: Subscription;
  private newsSubscription!: Subscription;
  private courtsSubscription!: Subscription;

  constructor(
    private newsService: NewsService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.loadNews();
    this.calculateCurrentTimeSlot();

    this.timeSubscription = interval(60000).subscribe(() => {
      this.calculateCurrentTimeSlot();
    });
  }

  loadNews(): void {
    this.newsSubscription = this.newsService.getNews().subscribe({
      next: (response) => {
        this.newsList = response.slice(0, 3); 
      },
      error: (err) => console.error('Error cargando noticias en offcanvas:', err)
    });
  }

  calculateCurrentTimeSlot(): void {
    const now = new Date();
    const currentHour = now.getHours();
    
    const startHour = `${currentHour.toString().padStart(2, '0')}:00`;
    const endHour = `${(currentHour === 23 ? 0 : currentHour + 1).toString().padStart(2, '0')}:00`;
    this.currentTimeSlot = `De ${startHour} a ${endHour}`;

    const currentDate = now.toISOString().split('T')[0];

    this.courtsSubscription = this.bookingService.getAvailableCourts(currentDate, startHour).subscribe({
      next: (response) => {
        this.availableCourts = response;
      },
      error: (err) => console.error('Error verificando disponibilidad de pistas:', err)
    });
  }

  ngOnDestroy(): void {
    if (this.timeSubscription) this.timeSubscription.unsubscribe();
    if (this.newsSubscription) this.newsSubscription.unsubscribe();
    if (this.courtsSubscription) this.courtsSubscription.unsubscribe();
  }
}