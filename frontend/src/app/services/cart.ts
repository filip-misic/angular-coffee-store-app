import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import type { MenuItem } from './menu';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

const STORAGE_KEY = 'beans-and-brews-cart-v1';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(
    CartService.loadInitial()
  );
  readonly items$: Observable<CartItem[]> = this.itemsSubject.asObservable();

  private static loadInitial(): CartItem[] {
    if (typeof window === 'undefined') {
      return [];
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw) as CartItem[];
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed;
    } catch {
      return [];
    }
  }

  private persist(items: CartItem[]): void {
    try {
      if (typeof window === 'undefined') {
        return;
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore persistence errors
    }
  }

  get items(): CartItem[] {
    return this.itemsSubject.value;
  }

  addItem(item: MenuItem): void {
    const items = [...this.itemsSubject.value];
    const existing = items.find((i) => i.item.id === item.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ item, quantity: 1 });
    }

    this.itemsSubject.next(items);
    this.persist(items);
  }

  removeItem(itemId: number): void {
    const items = this.itemsSubject.value.filter((i) => i.item.id !== itemId);
    this.itemsSubject.next(items);
    this.persist(items);
  }

  updateQuantity(itemId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(itemId);
      return;
    }

    const items = [...this.itemsSubject.value];
    const existing = items.find((i) => i.item.id === itemId);

    if (existing) {
      existing.quantity = quantity;
      this.itemsSubject.next(items);
      this.persist(items);
    }
  }

  clear(): void {
    this.itemsSubject.next([]);
    this.persist([]);
  }

  getTotal(): number {
    return this.itemsSubject.value.reduce(
      (sum, cartItem) => sum + cartItem.item.price * cartItem.quantity,
      0
    );
  }

  getTotalCount(): number {
    return this.itemsSubject.value.reduce(
      (sum, cartItem) => sum + cartItem.quantity,
      0
    );
  }
}

