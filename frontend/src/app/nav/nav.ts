import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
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
  constructor(
    private cartService: CartService,
    public authService: AuthService
  ) {}

  get cartCount(): number {
    return this.cartService.getTotalCount();
  }

  logout(): void {
    this.authService.logout();
  }
}

