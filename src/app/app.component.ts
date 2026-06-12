import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import axios from 'axios';
import { RouterOutlet, RouterModule } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,                        
  imports: [FormsModule, CommonModule, RouterOutlet, RouterModule],    
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']     
})
export class AppComponent implements OnInit {
  visita = { nombre: '', motivo: '', fecha: '' };
  visitas: any[] = [];
  mensaje = '';

  async ngOnInit() {
    await this.obtenerVisitas();
  }

  async registrar() {
    try {
      await axios.post('http://localhost:3000/visitas', this.visita);
      this.mensaje = '¡Registro exitoso!';
      this.visita = { nombre: '', motivo: '', fecha: '' };
    } catch (e) {
      alert('Error: Asegúrate de llenar todos los campos');
    }
  }

  async obtenerVisitas() {
    try {
      const res = await axios.get('http://localhost:3000/visitas');
      this.visitas = res.data;
    } catch (e) {
      console.error('Error al obtener visitas', e);
    }
  }
}