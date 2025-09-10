import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';  
import { CommonModule } from '@angular/common'; 
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginData = { username: '', password: '' };
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
  this.authService.login(this.loginData.username, this.loginData.password).subscribe({
    next: (res) => {
      this.authService.saveToken(res.token);

      const roles = this.authService.getUserRoles();
      if (roles.includes('ROLE_ADMIN')) {
        this.router.navigate(['/dashboard-admin']);
      } else if (roles.includes('ROLE_EMPLOYEE')) {
        this.router.navigate(['/dashboard-user']);
      } else {
        this.router.navigate(['/forbidden']);
      }
    },
    error: (err) => {
      this.errorMessage = 'Nom d’utilisateur ou mot de passe incorrect';
    }
  });
}
}