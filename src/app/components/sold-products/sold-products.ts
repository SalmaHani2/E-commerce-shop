import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sold-products',
  standalone: true, 
  imports: [CommonModule], 
  templateUrl: './sold-products.html',
  styleUrls: ['./sold-products.css']
})
export class SoldProductsComponent {
  soldProducts = [
    { id: 1, name: 'Laptop Dell XPS', price: 25000, date: '2025-09-15' },
    { id: 2, name: 'iPhone 15 Pro', price: 45000, date: '2025-09-16' },
    { id: 3, name: 'Samsung TV 55"', price: 18000, date: '2025-09-17' }
  ];
}
