import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
 // Switch between APIs easily 👇
  // private apiUrl = 'https://fakestoreapi.com';   // returns array
  private apiUrl = 'https://dummyjson.com';   // returns object with "products"

  constructor(private http: HttpClient) {}

  // ✅ Get all products
  getProducts(): Observable<any[]> {
    return this.http.get<any>(`${this.apiUrl}/products`).pipe(
      map((res: any) => {
        // If API returns { products: [...] }, return products
        if (res.products) {
          return res.products;
        }
        // Otherwise (FakeStoreAPI returns array), return directly
        return res;
      })
    );
  }

  // ✅ Get single product by id
  getProduct(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/products/${id}`);
  }

  // ✅ Get categories (different endpoints per API)
  getCategories(): Observable<string[]> {
    if (this.apiUrl.includes('dummyjson')) {
      // DummyJSON doesn’t have direct categories, so extract them
      return this.getProducts().pipe(
        map((products: any[]) => [...new Set(products.map(p => p.category))])
      );
    } else {
      // FakeStoreAPI supports categories endpoint
      return this.http.get<string[]>(`${this.apiUrl}/products/categories`);
    }
  }
}
