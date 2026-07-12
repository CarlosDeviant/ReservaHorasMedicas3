import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio.component';
import { ReservaComponent } from './components/reserva/reserva.component';
import { AboutComponent } from './components/about/about.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Ruta por defecto -> Login (Inicio)
  { path: '', component: InicioComponent },

  // Formulario de reserva (protegido: requiere login)
  { path: 'reserva', component: ReservaComponent, canActivate: [authGuard] },

  // Página About
  { path: 'about', component: AboutComponent },

  // Cualquier ruta desconocida vuelve al login
  { path: '**', redirectTo: '' }
];
