import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [FormsModule]
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(private authService: AuthService, private router: Router) {}

 onLogin() {
  const data = { email: this.email, password: this.password }; // <--- important !
this.authService.login(data).subscribe({
  next: (res) => {
    console.log('Réponse login:', res);
    if (res.token) {
      this.authService.saveToken(res.token);
     this.router.navigate(['/pieces/add']);
    }
  },
  error: (err) => {
    console.error('Erreur de connexion', err);
  }
});
}


}
