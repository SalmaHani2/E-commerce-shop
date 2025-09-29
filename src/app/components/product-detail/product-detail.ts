import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product-service'; // adjust path

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css']
})
export class ProductDetail implements OnInit {
  product: any;
  selectedImage: string = '';
  quantity: number = 1;
  relatedProducts: any[] = [];
  reviews: any[] = [];
  newReview = { name: '', rating: 0, comment: '' };

  constructor(private route: ActivatedRoute, private productService: ProductService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(id).subscribe(product => {
      this.product = product;

      // Set main image
      this.selectedImage = product.images?.[0] || '';

      // Fetch related products by category
      this.productService.getProducts().subscribe(products => {
        this.relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
      });
    });
  }

  addToCart(product: any, quantity: number = 1) {
    console.log('Added to cart:', product.title, 'Quantity:', quantity);
    // TODO: integrate with cart service
    alert("added to cart....")
  }

  addToWishlist(product: any) {
    console.log('Added to wishlist:', product.title);
    // TODO: integrate with wishlist service
    alert("added to whishlist....")
  }

  submitReview() {
    if (this.newReview.name && this.newReview.rating && this.newReview.comment) {
      this.reviews.unshift({
        ...this.newReview,
        date: new Date()
      });
      this.newReview = { name: '', rating: 0, comment: '' };
    }
  }
}
