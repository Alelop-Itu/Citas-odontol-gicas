import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import axios from 'axios';

@Component({
  selector: 'app-lista-citas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-citas.html',
  styleUrls: ['./lista-citas.css']
})
export class ListaCitas implements OnInit {
  visitas: any[] = [];

    constructor(private cdr: ChangeDetectorRef) {}

  async ngOnInit() {
    try {
      const res = await axios.get('http://localhost:3000/visitas');
      console.log('Visitas recibidas:', res.data);
      this.visitas = res.data;
      this.cdr.detectChanges();
    } catch (e) {
      console.error('Error al cargar visitas', e);
    }
  }
}