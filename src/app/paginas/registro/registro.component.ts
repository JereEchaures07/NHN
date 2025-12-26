import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css'],
})
export class RegistroComponent {
  nuevoUsuario = {
    nombre: '',
    apellido: '',
    email: '',
    direccion: '',
    telefono: '',
    provincia: '',
    codigoPostal: '',
    ciudad: '',
    usuario: '',
    password: '',
  };

  error: string | null = null;

  registrar(): void {
    this.error = null;

    if (
      !this.nuevoUsuario.nombre ||
      !this.nuevoUsuario.apellido ||
      !this.nuevoUsuario.email ||
      !this.nuevoUsuario.password
    ) {
      this.error =
        'Completá los campos obligatorios (nombre, apellido, email y contraseña).';
      return;
    }

    console.log('Registrar usuario', this.nuevoUsuario);
  }
}
