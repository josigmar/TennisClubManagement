import { Component, OnInit, OnDestroy, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { OffcanvasMenuComponent } from '../../offcanvas-menu/offcanvas-menu.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, OffcanvasMenuComponent],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy, AfterViewInit {
  
  loggedUser: any = null;
  private authSubscription: Subscription = new Subscription();
  isOffcanvasOpen: boolean = false;

  constructor(
    private authService: AuthService, 
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.authSubscription = this.authService.currentUser$.subscribe(user => {
      this.loggedUser = user;
    });
  }

  ngAfterViewInit(): void {
    const offcanvasElement = document.getElementById('offcanvasMenu');
    
    if (offcanvasElement) {
      offcanvasElement.addEventListener('show.bs.offcanvas', () => {
        this.isOffcanvasOpen = true;
        this.cdr.detectChanges(); 
      });
      
      offcanvasElement.addEventListener('hidden.bs.offcanvas', () => {
        this.isOffcanvasOpen = false;
        this.cdr.detectChanges();
      });
    }
  }

  ngOnDestroy(): void {
    this.authSubscription.unsubscribe();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}