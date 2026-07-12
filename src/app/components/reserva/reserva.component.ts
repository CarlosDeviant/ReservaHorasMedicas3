import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Estructura de una reserva médica
interface Reserva {
  nombre: string;
  especialidad: string;
  fecha: string;
}

@Component({
  selector: 'app-reserva',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './reserva.component.html',
  styleUrl: './reserva.component.css'
})
export class ReservaComponent implements OnInit {
  // Campos del formulario
  nombre: string = '';
  especialidad: string = '';
  fecha: string = '';

  // Fecha mínima seleccionable (hoy), usada para bloquear fechas pasadas
  fechaMinima: string = new Date().toISOString().split('T')[0];

  // Lista de especialidades disponibles (para el <select>)
  especialidades: string[] = [
    'Medicina General',
    'Cardiología',
    'Dermatología',
    'Pediatría',
    'Traumatología',
    'Oftalmología',
    'Odontología'
  ];

  // Lista de reservas que se muestran en pantalla
  reservas: Reserva[] = [];

  // Clave usada en localStorage
  private readonly CLAVE = 'reservas';

  ngOnInit() {
    // Al cargar el componente, recupera las reservas guardadas
    const data = localStorage.getItem(this.CLAVE);
    if (data) {
      this.reservas = JSON.parse(data);
    }
  }

  // Indica si la fecha ingresada es anterior a hoy
  get fechaEsPasada(): boolean {
    return !!this.fecha && this.fecha < this.fechaMinima;
  }

  // Guarda una nueva reserva
  reservar(form: any) {
    if (form.invalid || this.fechaEsPasada) {
      return;
    }

    const nuevaReserva: Reserva = {
      nombre: this.nombre,
      especialidad: this.especialidad,
      fecha: this.fecha
    };

    // Agrega la reserva a la lista
    this.reservas.push(nuevaReserva);

    // Guarda la lista completa en localStorage
    localStorage.setItem(this.CLAVE, JSON.stringify(this.reservas));

    // Limpia el formulario
    form.resetForm();
  }

  // Elimina una reserva por su posición
  eliminar(indice: number) {
    this.reservas.splice(indice, 1);
    localStorage.setItem(this.CLAVE, JSON.stringify(this.reservas));
  }
}
