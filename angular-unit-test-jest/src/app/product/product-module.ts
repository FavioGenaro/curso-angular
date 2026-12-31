import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductList } from './components/product-list/product-list';
import { ProductsRoutingModule } from './products-routing.module';

@NgModule({
  declarations: [ProductList],
  imports: [
    CommonModule,
    ProductsRoutingModule
  ],
})
export class ProductModule {}
