import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  // 1. COMPONENT STATE 
  loggedUser: any = null;

  constructor(private router: Router) {}


  // 2. LIFECYCLE HOOKS 
  ngOnInit(): void {
    const sessionData = localStorage.getItem('usuario_tfc');
    
    if (sessionData) {
      this.loggedUser = JSON.parse(sessionData);

      if (!this.loggedUser.id || !this.loggedUser.role) {
        localStorage.removeItem('usuario_tfc');
        this.router.navigate(['/login']);
        return;
      }

      if (this.loggedUser.role !== 'admin') {
        this.router.navigate(['/user-dashboard']);
        return;
      }
    } else {
      this.router.navigate(['/login']);
    }
  }
}