import { Routes } from '@angular/router';

// Importar los componentes que se van a cargar dinámicamente
import { Main } from './main/main';
import { Login } from './login/login';
import { Perfil } from './perfil/perfil';
export const routes: Routes = [
  // Si la URL está vacía (ej: localhost:4200/), redirige a /main
  { path: '', redirectTo: '/main', pathMatch: 'full' },
  
  // Si la URL es /main (ej: localhost:4200/main), carga MainComponent
  { path: 'main', component: Main },
  
  // Si la URL es /login (ej: localhost:4200/login), carga LoginComponent
  { path: 'login', component: Login },

  { path: 'perfil', component: Perfil}
];