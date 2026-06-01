import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsService } from '../../services/news.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-news-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news-dashboard.component.html',
  styleUrls: ['./news-dashboard.component.css']
})
export class NewsDashboardComponent implements OnInit, OnDestroy {

  newsList: any[] = [];
  private newsSubscription!: Subscription;

  constructor(private newsService: NewsService) {}

  ngOnInit(): void {
    this.loadNews();
  }

  loadNews(): void {
    this.newsSubscription = this.newsService.getNews().subscribe({
      next: (response) => {
        this.newsList = response;
      },
      error: (err) => console.error('Error cargando el tablón de noticias:', err)
    });
  }

  ngOnDestroy(): void {
    if (this.newsSubscription) {
      this.newsSubscription.unsubscribe();
    }
  }
}