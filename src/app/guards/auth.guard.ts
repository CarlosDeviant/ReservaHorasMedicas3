//CanActivateFn es un tipo de función para crear guards
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

/**
 * Guard sencillo:
 * Solo deja entrar a la ruta si el paciente inició sesión.
 * Si no, lo devuelve al login.
 */
export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const logueado = localStorage.getItem('logueado') === 'true';

  if (logueado) {
    return true;
  }

  router.navigate(['']);
  return false;
};
