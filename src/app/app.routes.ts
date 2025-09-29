import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { ProductDetail } from './components/product-detail/product-detail';
import { Cart } from './components/cart/cart'; 
import { ProductList } from './components/product-list/product-list';
import { LoginComponent } from './components/login/login';
import { SignUpComponent } from './components/sign-up/sign-up'; 
import { Contact } from './components/contact/contact'; 


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
    { path: 'contact', component: Contact },
  { path: 'products/:category', component: ProductList }, // category filter
  { path: 'product/:id', component: ProductDetail },
  { path: 'cart', component: Cart },

  // 🔥 Authentication routes
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignUpComponent },

  { path: '**', redirectTo: '' } // fallback
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
