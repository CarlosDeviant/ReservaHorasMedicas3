//importar herramientas de Angular necesarias 
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  // Modelo del formulario de login
  usuario: string = '';
  password: string = '';
  error: boolean = false;

  // Credenciales de acceso del paciente (para la demo)
  private readonly USUARIO_VALIDO = 'paciente';
  private readonly PASSWORD_VALIDO = '1234';

  // Inyecta el servicio Router para poder cambiar de pantalla
  constructor(private router: Router) {}

  login(form: any) {
    // Si el formulario es inválido, no continúa
    if (form.invalid) {
      this.error = true;
      return;
    }

    // Valida credenciales
    if (this.usuario === this.USUARIO_VALIDO && this.password === this.PASSWORD_VALIDO) {
      // Marca la sesión como iniciada y redirige al formulario de reserva
      localStorage.setItem('logueado', 'true');
      this.error = false;
      this.router.navigate(['/reserva']);
    } else {
      this.error = true;
    }
  }
}
