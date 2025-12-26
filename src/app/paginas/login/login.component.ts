import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  usuario = { email: '', password: '' };
  remember = false;
  showPassword = false;
  error: string | null = null;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  iniciarSesion(): void {
    this.error = null;

    if (!this.usuario.email || !this.usuario.password) {
      this.error = 'Completá todos los campos.';
      return;
    }

    console.log('Iniciar sesión', this.usuario, 'remember:', this.remember);
  }
}
