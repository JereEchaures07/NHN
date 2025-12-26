import { Routes } from '@angular/router';
import { ContactoComponent } from './paginas/contacto/contacto.component';
import { ClientesComponent } from './paginas/clientes/clientes.component';
import { ServiciosComponent } from './paginas/servicios/servicios.component';
import { LoginComponent } from './paginas/login/login.component';
import { RegistroComponent } from './paginas/registro/registro.component';
import { SobreNosotrosComponent } from './paginas/sobre-nosotros/sobre-nosotros.component';
import { HomeComponent } from './paginas/home/home.component';

export const routes: Routes = [


/* FRONTEND */
  { path: 'home', component: HomeComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'sobre nosotros', component: SobreNosotrosComponent },
  { path: 'servicios', component: ServiciosComponent },
  { path: 'contacto', component: ContactoComponent },

  /* BACKEND */
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },

  /* REDIRECCIÓN POR DEFECTO */
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  /* PÁGINA 404 */
  { path: '**', redirectTo: 'home' }
];
