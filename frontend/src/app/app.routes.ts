import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { MenuComponent } from './menu/menu';
import { LocationsComponent } from './locations/locations';
import { CartComponent } from './cart/cart';
import { CheckoutComponent } from './checkout/checkout';
import { AdminOrdersComponent } from './admin-orders/admin-orders';
import { SignUpComponent } from './signup/signup';
import { LoginComponent } from './login/login';
import { NotFoundComponent } from './not-found/not-found';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'menu',
    component: MenuComponent,
  },
  {
    path: 'locations',
    component: LocationsComponent,
  },
  {
    path: 'cart',
    component: CartComponent,
  },
  {
    path: 'checkout',
    component: CheckoutComponent,
    canActivate: [authGuard],
  },
  {
    path: 'admin/orders',
    component: AdminOrdersComponent,
  },
  {
    path: 'signup',
    component: SignUpComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '**',
    component: NotFoundComponent,
  },
];
