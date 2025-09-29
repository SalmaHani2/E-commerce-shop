import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, NgFor, NgIf, FormsModule, RouterModule, CurrencyPipe],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductList implements OnInit {
  products: any[] = [];
  paginatedProducts: any[] = [];
  categories: string[] = [];
  currentCategory: string = '';
  
  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 4;
  totalPages: number = 0;

  constructor(private productService: ProductService, private route: ActivatedRoute) {}

  ngOnInit() {
    // Get route category param
    this.route.params.subscribe((params: any) => {
      this.currentCategory = params['category'] || '';
      this.loadProducts();
    });

    this.productService.getCategories().subscribe(cats => this.categories = cats);
  }

  loadProducts() {
    this.productService.getProducts().subscribe(data => {
      // Filter by category if selected
      this.products = this.currentCategory ? data.filter(p => p.category === this.currentCategory) : data;

      // Pagination
      this.totalPages = Math.ceil(this.products.length / this.itemsPerPage);
      this.currentPage = 1;
      this.setPaginatedProducts();
    });
  }

  setPaginatedProducts() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedProducts = this.products.slice(start, end);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.setPaginatedProducts();
  }
}

