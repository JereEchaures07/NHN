import { Component } from '@angular/core';
import { Servicio } from '../../models/producto.model'; // ajusta la ruta si tu estructura es distinta
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios.component.html',
  styleUrls: ['./servicios.component.css'],
})
export class ServiciosComponent {
  servicios: Servicio[] = [
    {
      titulo: 'Obras Civiles',
      resumen: 'Obras pequeñas y medianas para empresas, predios y oficinas.',
      detalle:
        'Ejecución de bases, ampliaciones, refacciones internas y externas con cuadrillas especializadas.',
      puntos: [
        'Movimiento de suelo y hormigón',
        'Estructuras metálicas y de mampostería',
        'Refacciones de oficinas y naves',
        'Mantenimiento en Base de A/A',
      ],
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0nhfI266Ro4pIcs_8s-ot2X-tczlze5oKmg&s',
      mostrarMas: false,
    },

    {
      titulo: 'Instalaciones Eléctricas',
      resumen: 'Montaje y mantenimiento de instalaciones eléctricas industriales.',
      detalle:
        'Diseño, instalación y mantenimiento de tableros, canalizaciones y sistemas de iluminación.',
      puntos: [
        'Tableros de fuerza y comando',
        'Adecuaciones a normativas vigentes',
        'Mantenimiento preventivo y correctivo',
      ],
      img: 'https://blog.inimtec.com/wp-content/uploads/2022/07/Instalaciones-el%C3%A9ctricas-en-interior-y-exterior.png',
      mostrarMas: false,
    },
    {
      titulo: 'Herrería y metalurgica',
      resumen: 'Fabricación e instalación de estructuras y cerramientos metálicos.',
      detalle:
        'Soluciones en herrería para bases, depósitos y oficinas con terminaciones industriales.',
      puntos: [
        'Portones corredizos y levadizos',
        'Rejas industriales y perimetrales',
        'Estructuras a medida',
      ],
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE7zZ3zYE8bsW_pE3BmiZnikDHA33OIMFSoQ&s',
      mostrarMas: false,
    },
    {
      titulo: 'Desinfección y Limpieza',
      resumen: 'Servicios de higiene y desinfección para oficinas y predios.',
      detalle:
        'Protocolos orientados a espacios de trabajo, salas de reunión y áreas comunes.',
      puntos: [
        'Desinfección programada',
        'Limpieza profunda de oficinas',
        'Productos habilitados para uso profesional',
      ],
      img: 'https://papelmatic.com/wp-content/uploads/2025/08/papelmatic-higiene-profesional-guia-limpieza-desinfeccion-oficinas.jpg',
      mostrarMas: false,
    },
    {
      titulo: 'Gestión Administrativa de Compras',
      resumen:
        'Gestión integral de compras corporativas y optimización de la cadena de suministro.',
      detalle:
        'Organización, control y mejora continua del área de compras, alineando procesos con normas y mejores prácticas.',
      puntos: [
        'Gestión de compras a empresas',
        'Implementación de procedimientos bajo normas IRAM 9001',
        'Auditoría interna de procedimientos de la cadena Supply & Chain',
        'Capacitaciones de compras',
        'Capacitación de liderazgo',
      ],
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmGfCSY8xR0IZoVQIMEbz7Q9xY_mcvqOmSMA&s', // cambia si quieres otra imagen
      mostrarMas: false,
    },
  ];

  toggleVerMas(index: number): void {
    this.servicios[index].mostrarMas = !this.servicios[index].mostrarMas;
  }
}
