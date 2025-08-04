import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  // Remplacer 'user' par 'credentials' pour plus de clarté
  credentials = {
    username: '',  // ou email selon votre besoin
    password: ''
  };
  errorMessage = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  // Renommer onLoggedin() en onSubmit()
  onSubmit() {
    this.auth.login(this.credentials.username, this.credentials.password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => this.errorMessage = err.error?.message || 'Login failed'
    });
  }
}