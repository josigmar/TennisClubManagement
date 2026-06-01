import { ApplicationConfig, provideZoneChangeDetection, LOCALE_ID } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app.routes';

// ====================================================================
// CONFIGURACIÓN DE IDIOMA (Soporte nativo para Español)
// ====================================================================
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';

// Registramos los datos regionales de España en el motor de Angular
registerLocaleData(localeEs, 'es');

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    
    // Añadido withComponentInputBinding() para poder pasar IDs por la URL fácilmente
    provideRouter(routes, withComponentInputBinding()),
    
    // Mantenemos tu configuración óptima para peticiones HTTP
    provideHttpClient(withFetch()),
    
    // Inyectamos el idioma español como predeterminado en toda la app
    { provide: LOCALE_ID, useValue: 'es' }
  ]
};