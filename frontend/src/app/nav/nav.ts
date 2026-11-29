import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../services/cart';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nav.html',
  styleUrls: ['./nav.css']
})
export class NavComponent {
  isSigningOut = false;
  logoutError = '';

  constructor(
    private cartService: CartService,
    public authService: AuthService,
    private router: Router
  ) {}

  get cartCount(): number {
    return this.cartService.getTotalCount();
  }

  logout(): void {
    if (this.isSigningOut) {
      return;
    }

    this.isSigningOut = true;
    this.logoutError = '';

    this.authService.logout().subscribe({
      next: () => {
        this.isSigningOut = false;
        void this.router.navigate(['/']);
      },
      error: (error: { userMessage?: string }) => {
        this.isSigningOut = false;
        this.logoutError =
          error.userMessage || 'Unable to sign out. Please try again.';
      },
    });
  }
}

