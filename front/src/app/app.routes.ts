import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component'; 
import { BookingPanelComponent } from './components/booking-panel/booking-panel.component';
import { CourtPanelComponent } from './components/court-panel/court-panel.component';
import { UserPanelComponent } from './components/user-panel/user-panel.component';
import { NewsDashboardComponent } from './components/news-dashboard/news-dashboard.component';
import { NewsPanelComponent } from './components/news-panel/news-panel.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '', 
    component: LayoutComponent, 
    children: [

      // 1. PUBLIC ROUTES (Rutas de Acceso Libre)
      { path: '', component: HomeComponent, pathMatch: 'full' },
      { path: 'news', component: NewsDashboardComponent }, 
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },


      // 2. PROTECTED ROUTES (Rutas Blindadas por Guard y Roles)
      
      // Dashboards (Acceso exclusivo por rol)
      { 
        path: 'user-dashboard', 
        component: UserDashboardComponent, 
        canActivate: [authGuard],
        data: { expectedRoles: ['user'] }
      },
      { 
        path: 'admin-dashboard', 
        component: AdminDashboardComponent, 
        canActivate: [authGuard],
        data: { expectedRoles: ['admin'] }
      },

      // Gestión Exclusiva de Admin
      { 
        path: 'courts-panel',
        component: CourtPanelComponent, 
        canActivate: [authGuard],
        data: { expectedRoles: ['admin'] } 
      },
      { 
        path: 'news-panel',
        component: NewsPanelComponent, 
        canActivate: [authGuard],
        data: { expectedRoles: ['admin'] } 
      },

      // Componentes Compartidos (Gestión mixta)
      { 
        path: 'booking-panel', 
        component: BookingPanelComponent, 
        canActivate: [authGuard],
        data: { expectedRoles: ['admin', 'user'] }
      },
      { 
        path: 'user-panel', 
        component: UserPanelComponent, 
        canActivate: [authGuard],
        data: { expectedRoles: ['admin', 'user'] }
      }
    ]
  },
  
  // 3. FALLBACK ROUTE (Ruta comodín)
  { path: '**', redirectTo: '' }
];