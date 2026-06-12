import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import axios from 'axios';

@Component({
  selector: 'app-lista-citas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-citas.html',
  styleUrl: './lista-citas.css'
})
export class ListaCitas implements OnInit {
  visitas: any[] = [];

  async ngOnInit() {
    try {
      const res = await axios.get('http://localhost:3000/visitas');
      this.visitas = res.data;
    } catch (e) {
      console.error('Error al obtener datos', e);
    }
  }
}