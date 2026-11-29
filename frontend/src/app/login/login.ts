import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  form = {
    email: '',
    password: '',
  };

  isLoading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  get sessionExpired(): boolean {
    return this.route.snapshot.queryParamMap.get('sessionExpired') === 'true';
  }

  get isValid(): boolean {
    return !!this.form.email && !!this.form.password;
  }

  submit(): void {
    if (!this.isValid || this.isLoading) {
      return;
    }

    this.isLoading = true;
    this.error = '';

    this.authService.login(this.form.email, this.form.password).subscribe({
      next: (response) => {
        this.authService.setAuth(response.token, response.user);
        this.router.navigate(['/menu']);
      },
      error: (err) => {
        this.error = err.error?.error || 'Failed to sign in. Please try again.';
        this.isLoading = false;
      },
    });
  }
}

