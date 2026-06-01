import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {

  // 1. COMPONENT STATE
  loggedUser: any = null;

  constructor(private router: Router) {}


  // 2. INITIALIZATION & SECURITY LOGIC
  ngOnInit(): void {
    const sessionData = localStorage.getItem('usuario_tfc');
    
    if (sessionData) {
      this.loggedUser = JSON.parse(sessionData);

      if (!this.loggedUser.id || !this.loggedUser.role) {
        localStorage.removeItem('usuario_tfc');
        this.router.navigate(['/login']);
        return;
      }
      
      if (this.loggedUser.role !== 'user') {
        this.router.navigate(['/admin-dashboard']);
        return;
      }
    } else {
      this.router.navigate(['/login']);
    }
  }
}