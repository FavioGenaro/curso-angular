import { Component, inject } from '@angular/core';
import { ProductService } from '../../service/product-service';

@Component({
  selector: 'app-product-list',
  standalone: false,
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {

  public productService = inject( ProductService )

  public products = this.productService.getProducts();

}
