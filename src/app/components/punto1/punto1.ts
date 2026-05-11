import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-punto1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './punto1.html',
  styleUrl: './punto1.css',
})
export class Punto1{
 
  indice: number = 0;
  mostrar: boolean = true; 

  eventos = [
    { nombre: 'Taller de Yoga', descripcion: 'Relajación y meditación.', img: 'img/yoga.jpg' },
    { nombre: 'Curso de Angular', descripcion: 'Desarrollo web moderno.', img: 'img/angular.jpg' },
    { nombre: 'Charla Tech', descripcion: 'Novedades en IA 2026.', img: 'img/tech.jpg' }
  ];

  avanzar() {
    this.mostrar = false; // Apaga el contenido
    this.indice = (this.indice < this.eventos.length - 1) ? this.indice + 1 : 0;
    
    // El setTimeout es vital para que el DOM se entere del cambio
    setTimeout(() => {
      this.mostrar = true; 
    }, 10);
  }

  retroceder() {
    this.mostrar = false;
    this.indice = (this.indice > 0) ? this.indice - 1 : this.eventos.length - 1;
    
    setTimeout(() => {
      this.mostrar = true;
    }, 10);
  }
}


