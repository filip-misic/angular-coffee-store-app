import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService, CartItem } from '../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class CartComponent {
  constructor(public cartService: CartService) {}

  trackByItemId(_: number, cartItem: CartItem): number {
    return cartItem.item.id;
  }

  onQuantityChange(cartItem: CartItem, value: string): void {
    const quantity = Number(value);
    if (!Number.isFinite(quantity) || quantity < 0) {
      return;
    }
    this.cartService.updateQuantity(cartItem.item.id, quantity);
  }

  remove(cartItem: CartItem): void {
    this.cartService.removeItem(cartItem.item.id);
  }

  clear(): void {
    this.cartService.clear();
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }

  hasItems(): boolean {
    return this.cartService.items.length > 0;
  }
}


