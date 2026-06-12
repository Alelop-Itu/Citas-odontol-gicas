import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import axios from 'axios';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-formulario-visitas',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './formulario-visitas.html',
  styleUrls: ['./formulario-visitas.css']
})
export class FormularioVisitas {
  visita = { nombre: '', motivo: '', fecha: '' };
  mensaje = '';

  async registrar(event: Event) {
    event.preventDefault();
    try {
      await axios.post('http://localhost:3000/visitas', this.visita);
      this.mensaje = '¡Registro exitoso!';
      this.visita = { nombre: '', motivo: '', fecha: '' }; 
    } catch (err) {
      this.mensaje = 'Error al registrar';
    }
  }
}