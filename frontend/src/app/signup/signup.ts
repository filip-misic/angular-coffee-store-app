import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class SignUpComponent {
  form = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  isLoading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  get isValid(): boolean {
    return (
      !!this.form.name &&
      !!this.form.email &&
      !!this.form.password &&
      this.form.password.length >= 6 &&
      this.form.password === this.form.confirmPassword
    );
  }

  get passwordMismatch(): boolean {
    return (
      !!this.form.confirmPassword &&
      this.form.password !== this.form.confirmPassword
    );
  }

  submit(): void {
    if (!this.isValid || this.isLoading) {
      return;
    }

    this.isLoading = true;
    this.error = '';

    this.authService.signup(this.form.name, this.form.email, this.form.password).subscribe({
      next: (response) => {
        this.authService.setAuth(response.token, response.user);
        this.router.navigate(['/menu']);
      },
      error: (err) => {
        this.error = err.error?.error || 'Failed to create account. Please try again.';
        this.isLoading = false;
      },
    });
  }
}

