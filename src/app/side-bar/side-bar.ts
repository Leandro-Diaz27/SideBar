// Importa Output y EventEmitter
import { Component, Output, EventEmitter, Input } from '@angular/core';
import { RouterLink } from '@angular/router'; // Asegúrate de que tus imports estén


@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [RouterLink], // Añade RouterLink si usas [routerLink]
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.scss'
})
export class SideBarComponent {

  // 1. Crea el "avisador" (Output)
  @Output() onToggleSidebar = new EventEmitter<void>();

  @Input() colapsado: boolean = false;
  // 2. Crea el método que se llama desde el botón
  onToggle(): void {
    // 3. Emite la señal al padre
    this.onToggleSidebar.emit();
  }
  
}