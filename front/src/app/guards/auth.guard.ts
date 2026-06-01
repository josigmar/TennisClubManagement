import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// AUTHENTICATION & MULTI-ROLE GUARD (Barrera de Seguridad y Roles)
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // 1. Verificamos si existe la sesión en el disco duro
  const loggedUserStr = localStorage.getItem('usuario_tfc');
  
  if (!loggedUserStr) {
    router.navigate(['/login']); 
    return false;
  }

  // 2. Parseamos el JSON para leer sus propiedades (id y rol)
  const loggedUser = JSON.parse(loggedUserStr);

  // INTEGRITY CHECK: Si el payload está corrupto o le faltan datos vitales, destruimos y bloqueamos
  if (!loggedUser.id || !loggedUser.role) {
    localStorage.removeItem('usuario_tfc');
    router.navigate(['/login']);
    return false;
  }
  
  // 3. Leemos qué roles permite la ruta que está intentando cargar
  const expectedRoles = route.data['expectedRoles'] as Array<string>;

  // 4. Si la ruta exige roles específicos y el usuario NO está en la lista:
  if (expectedRoles && !expectedRoles.includes(loggedUser.role)) {
    // Redirigimos a su sitio legítimo según su rol
    if (loggedUser.role === 'admin') {
      router.navigate(['/admin-dashboard']);
    } else {
      router.navigate(['/user-dashboard']);
    }
    return false; // Bloqueamos el intento de acceso
  }

  // ACCESO CONCEDIDO: Está logueado y su rol está permitido
  return true; 
};