import { Component,OnInit } from '@angular/core';
import { CommonModule, SlicePipe, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
   imports: [CommonModule, RouterModule, CurrencyPipe],
   standalone:true,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})

export class Cart  
{
  cartItems: any[] = [];

  constructor() {
    const savedCart = localStorage.getItem('cart');
    this.cartItems = savedCart ? JSON.parse(savedCart) : [];
  }

  removeFromCart(item: any) {
    this.cartItems = this.cartItems.filter(p => p.id !== item.id);
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  getTotal() {
    return this.cartItems.reduce((sum, item) => sum + item.price, 0);
  }
}
