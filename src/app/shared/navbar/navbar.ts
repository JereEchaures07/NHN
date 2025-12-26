import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  menuAbierto: boolean = false;
  busqueda: string = '';
  dropdownActivo: string | null = null; // controla dropdown abierto


  toggleMenu() {
    this.menuAbierto = !this.menuAbierto;
  }

  toggleDropdown(nombre: string) {
    this.dropdownActivo = this.dropdownActivo === nombre ? null : nombre;
  }


}
