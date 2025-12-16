import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CartService } from '../services/cart';
import { AuthService } from '../services/auth';
import { environment } from '../../environments/environment';

interface CheckoutForm {
  name: string;
  email: string;
  pickupTime: string;
  notes: string;
}

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css'],
})
export class CheckoutComponent implements OnInit {
  form: CheckoutForm = {
    name: '',
    email: '',
    pickupTime: '',
    notes: '',
  };

  submitted = false;
  isSubmitting = false;
  error = '';
  totalSnapshot = 0;

  private readonly apiUrl = `${environment.apiUrl}/orders`;

  constructor(
    public cartService: CartService,
    private http: HttpClient,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Pre-fill form with user info if logged in
    const user = this.authService.currentUser;
    if (user) {
      this.form.name = user.name;
      this.form.email = user.email;
    }
  }

  get isValid(): boolean {
    return !!this.form.name && !!this.form.email && !!this.form.pickupTime;
  }

  submit(): void {
    if (!this.isValid || this.cartService.items.length === 0 || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.error = '';

    const total = this.cartService.getTotal();
    const payload = {
      items: this.cartService.items.map((ci) => ({
        id: ci.item.id,
        name: ci.item.name,
        price: ci.item.price,
        quantity: ci.quantity,
      })),
      total,
      customer: {
        name: this.form.name,
        email: this.form.email,
        pickupTime: this.form.pickupTime,
        notes: this.form.notes,
      },
    };

    const headers = new HttpHeaders(this.authService.getAuthHeaders());
    this.http.post<{ id: string }>(this.apiUrl, payload, { headers }).subscribe({
      next: () => {
        this.totalSnapshot = total;
        this.cartService.clear();
        this.submitted = true;
        this.isSubmitting = false;
      },
      error: (err) => {
        const message =
          err?.error?.error ||
          'Something went wrong placing your order. Please try again.';
        this.error = message;
        this.isSubmitting = false;
      },
    });
  }
}


