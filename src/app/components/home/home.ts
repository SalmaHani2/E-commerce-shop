import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule, Router } from '@angular/router';
import { CommonModule, SlicePipe, CurrencyPipe } from '@angular/common';
import { ProductService } from '../../services/product-service';
import { FormsModule } from '@angular/forms';
import { ProductsComponent } from '../../products/products';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,ProductsComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']  // fixed typo from styleUrl to styleUrls
})
export class Home implements OnInit {
  products: any[] = [];
  categories: string[] = [];
  searchTerm: string = "";
  isDarkMode: boolean = false;

  // ✅ Load More feature
  productsToShow: number = 10; // initially show 10 products

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((data: any[]) => {
      this.products = data; // fixed typo
    });

    this.productService.getCategories().subscribe((cats: string[]) => {
      this.categories = cats;
    });
  }

  filterByCategory(category: string) {
    this.router.navigate(['/products'], { queryParams: { category } });
  }

  viewDetails(id: number) {
    this.router.navigate(['/details', id]);
  }

  addToCart(product: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.title} added to cart!`);
  }

  // 🌙 Dark mode toggle
  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
  }

  // 👤 Fake login button (you can connect real API later)
  login() {
    alert('Login button clicked! You can connect it to Auth API later.');
  }

  // 🔥 Load More button function
  loadMore() {
    this.productsToShow += 10; // show 10 more products each click
  }
}

