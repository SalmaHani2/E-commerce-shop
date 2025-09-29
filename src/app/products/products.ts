import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe, NgFor } from '@angular/common';


@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, NgFor, CurrencyPipe],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {
  products = [
    { id: 1, name: 'Bag', price: 1200, image: 'https://i.pinimg.com/736x/ef/5c/96/ef5c96ba5ba7b1c343099cd2ead1397e.jpg' },
    { id: 2, name: 'Bag', price: 150, image: 'https://i.pinimg.com/1200x/60/73/f0/6073f0dd43a89954e28fa541ae273032.jpg' },
    { id: 3, name: 'Sunglasses', price: 800, image: 'https://i.pinimg.com/736x/01/76/3e/01763e8909415d8c0a284531acff860f.jpg' },
    { id: 4, name: 'Bag', price: 500, image: 'https://i.pinimg.com/1200x/4a/fa/e8/4afae81d0c9db57f20b95126d3b81dfe.jpg' },
    { id: 5, name: 'Bag', price: 1200, image: 'https://i.pinimg.com/1200x/7b/2f/a6/7b2fa6e8c64ce1f2c9f384a1ba865b5c.jpg' },
    { id: 6, name: 'Sunglasses', price: 150, image: 'https://i.pinimg.com/1200x/6a/b8/8a/6ab88a38d52fac26254a7e208bed1799.jpg' },
    { id: 7, name: 'Sunglasses', price: 800, image: 'https://i.pinimg.com/736x/58/e6/45/58e6454cce3dd044b89ba39a302526fa.jpg' },
    { id: 8, name: 'Shoes', price: 500, image: 'https://i.pinimg.com/736x/fa/66/b1/fa66b1b35f5e09b07197e15abc01eee2.jpg' },
    { id: 9, name: 'Shoes', price: 1200, image: 'https://i.pinimg.com/736x/ec/53/47/ec534764c75ccc1eb77b62537fdcdebc.jpg' },
    { id: 10, name: 'Shoes', price: 150, image: 'https://i.pinimg.com/1200x/00/73/24/007324f6323e246008e7318e976c797b.jpg' },
    { id: 11, name: 'Bag', price: 800, image: 'https://i.pinimg.com/1200x/90/a8/dc/90a8dc4bdab531c8b7785fd144043ca3.jpg' },
    { id: 12, name: 'Bag', price: 500, image: 'https://i.pinimg.com/736x/b5/95/1c/b5951cd2db29a8cc91a8e5a1e30a867b.jpg' },
    { id: 13, name: 'Shoes', price: 500, image: 'https://i.pinimg.com/736x/81/ea/80/81ea80f14a8704918c45f85c7284d6ce.jpg' },
    { id: 14, name: 'Shoes', price: 1200, image: 'https://i.pinimg.com/1200x/07/75/c2/0775c22cb44eaeb1ee586605ed6a13e8.jpg' },
    { id: 15, name: 'Shoes', price: 150, image: 'https://i.pinimg.com/1200x/ba/28/69/ba2869caff1e7e2665e8bdabd8c78682.jpg' },
    { id: 16, name: 'Bag', price: 800, image: 'https://i.pinimg.com/736x/d1/4c/8b/d14c8b2e50f3b1c9bbb647e381fa6416.jpg' },
    { id: 17, name: 'Bag', price: 500, image: 'https://i.pinimg.com/1200x/a4/2b/92/a42b92f2294985d902f94d682917fd64.jpg' },
    { id: 18, name: 'Bag', price: 1200, image: 'https://i.pinimg.com/1200x/83/e1/b4/83e1b429ae5c8033381d0da48cd3815b.jpg' },
    { id: 19, name: 'Bag', price: 150, image: 'https://i.pinimg.com/1200x/ce/7c/ff/ce7cfff5ad4f5f6d7388957117d7f99f.jpg' },
    { id: 20, name: 'Sunglasses', price: 800, image: 'https://i.pinimg.com/1200x/6e/cf/03/6ecf03fe77bcc7a520b7cc4acd9517ed.jpg' },
  ];

    // Method to split products into slides
  getProductSlides(slideSize: number = 3): any[][] {
    const slides: any[][] = [];
    for (let i = 0; i < this.products.length; i += slideSize) {
      slides.push(this.products.slice(i, i + slideSize));
    }
    return slides;
  }
}
