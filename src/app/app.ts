import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { SideBarComponent } from './side-bar/side-bar';
import { Perfil } from './perfil/perfil';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, SideBarComponent, Footer],

  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  
  // 1. Aquí guardamos el estado
  public sidebarColapsado = false;

  // 2. Este método se ejecutará cuando el hijo emita la señal
  toggleSidebar(): void {
    this.sidebarColapsado = !this.sidebarColapsado;
  }
  
}
