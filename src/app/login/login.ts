import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
// 2. Inyéctalo en el constructor
  //    (puedes poner 'public router: Router' si REALMENTE 
  //     quieres usarlo en el html, pero 'private' es mejor práctica)
  constructor(private router: Router) { }

  // 3. Crea un método para manejar el clic
  onLogin(): void {
    // Aquí, en el futuro, pondrás la lógica para
    // verificar el email y la contraseña.

    // 4. Navega a la ruta '/main' (no '/main-content')
    this.router.navigate(['/main']);
  }
}


