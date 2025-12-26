// src/app/paginas/home/home.component.ts

import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  // Carousel
  slides = [
    {
      titulo: 'Obras civiles en plantas industriales',
      descripcion:
        'Construcción de bases, refuerzos estructurales y ampliaciones en áreas operativas.',
      img: 'assets/img/home/slide-obras.jpg',
    },
    {
      titulo: 'Instalaciones eléctricas y tableros',
      descripcion:
        'Montaje y mantenimiento de tableros de fuerza, iluminación y canalizaciones.',
      img: 'assets/img/home/slide-electricas.jpg',
    },
    {
      titulo: 'Herrería y portones industriales',
      descripcion:
        'Fabricación de portones corredizos, rejas perimetrales y estructuras metálicas.',
      img: 'assets/img/home/slide-herreria.jpg',
    },
  ];

  currentSlide = 0;

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide(): void {
    this.currentSlide =
      (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  // Servicios destacados
  destacados = [
    {
      titulo: 'Mantenimiento integral de bases',
      resumen:
        'Electricidad, gas, plomería, aire acondicionado y pintura en un solo equipo.',
      detalle:
        'Programas de mantenimiento preventivo y correctivo adaptados a la operación de tu planta.',
      puntos: [
        'Relevamiento técnico inicial',
        'Plan de mantenimiento programado',
        'Reportes de tareas ejecutadas',
      ],
      img: 'assets/img/home/destacado-mantenimiento.jpg',
      mostrarMas: false,
    },
    {
      titulo: 'Obras civiles para oficinas',
      resumen:
        'Refacciones, ampliaciones y adecuaciones funcionales de espacios administrativos.',
      detalle:
        'Trabajamos por etapas para minimizar el impacto en la operación diaria de la oficina.',
      puntos: [
        'Tabiques y cielorrasos',
        'Revestimientos y pisos',
        'Instalaciones complementarias',
      ],
      img: 'assets/img/home/destacado-oficinas.jpg',
      mostrarMas: false,
    },
    {
      titulo: 'Herrería y cerramientos',
      resumen:
        'Portones, rejas y estructuras metálicas a medida para predios y naves.',
      detalle:
        'Diseño, fabricación e instalación con terminaciones pensadas para uso intensivo.',
      puntos: [
        'Portones corredizos automatizables',
        'Cerramientos perimetrales',
        'Estructuras de protección y pasarelas',
      ],
      img: 'assets/img/home/destacado-herreria.jpg',
      mostrarMas: false,
    },
    {
      titulo: 'Desinfecciones y limpieza de oficinas',
      resumen:
        'Servicios de higiene y desinfección periódica para espacios de trabajo.',
      detalle:
        'Protocolos específicos para salas de reuniones, sectores administrativos y áreas comunes.',
      puntos: [
        'Productos aprobados para uso profesional',
        'Cronograma adaptable a turnos',
        'Registro de intervenciones',
      ],
      img: 'assets/img/home/destacado-desinfeccion.jpg',
      mostrarMas: false,
    },
  ];

  toggleDetalle(item: any): void {
    item.mostrarMas = !item.mostrarMas;
  }
}
