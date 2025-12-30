import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  standalone: true,
  imports: [FormsModule]
})
export class RegisterComponent {
  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    const data = { email: this.email, password: this.password, name: this.name };
    this.authService.register(data).subscribe({
      next: (res) => {
        console.log('Inscription réussie', res);
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Erreur d\'inscription', err);
      }
    });
  }
}
