import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
    
    private products = [
        { id: 1, name: 'Laptop', price: 2500 },
        { id: 2, name: 'Mouse', price: 80 }
    ];

    getProducts() {
        return this.products;
    }

    getProductById(id: number) {
        return this.products.find(product => product.id === id);
    }

    calculateTotal(price: number, quantity: number) {
        return price * quantity;
    }
}
