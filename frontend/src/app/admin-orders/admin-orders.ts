import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { SkeletonLoaderComponent } from '../components/skeleton-loader/skeleton-loader';

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  customer: {
    name: string;
    email: string;
    pickupTime?: string;
    notes?: string;
  };
  createdAt: string;
  status?: string;
}

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, SkeletonLoaderComponent],
  templateUrl: './admin-orders.html',
  styleUrls: ['./admin-orders.css'],
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = [];
  isLoading = true;
  error = '';

  private readonly apiUrl = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.isLoading = true;
    this.error = '';

    this.http.get<Order[]>(this.apiUrl).subscribe({
      next: (orders) => {
        this.orders = orders;
        this.isLoading = false;
      },
      error: (err: any) => {
        this.error = err?.userMessage || 'Failed to load orders. Please try again.';
        this.isLoading = false;
      },
    });
  }

  retry(): void {
    if (!this.isLoading) {
      this.loadOrders();
    }
  }

  markFinished(order: Order): void {
    if (this.isLoading) {
      return;
    }

    const url = `${this.apiUrl}/${order.id}/complete`;

    this.http.patch<{ success: boolean }>(url, {}).subscribe({
      next: () => {
        this.orders = this.orders.filter((o) => o.id !== order.id);
      },
      error: () => {
        this.error = 'Failed to mark order as finished. Please try again.';
      },
    });
  }
}


