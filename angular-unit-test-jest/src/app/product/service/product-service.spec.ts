import { TestBed } from '@angular/core/testing';
import { ProductService } from './product-service';

describe('ProductService', () => {
  let service: ProductService;

  // beforeEach(() => {
  //   TestBed.configureTestingModule({});
  //   service = TestBed.inject(ProductService);
  // });

  // it('should be created', () => {
  //   expect(service).toBeTruthy();
  // });


  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductService]
    });

    service = TestBed.inject(ProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all products', () => {

    const products = service.getProducts();

    expect(products.length).toBe(2);
    expect(products[0].name).toBe('Laptop');

  });

  it('should return a product by id', () => {

    const product = service.getProductById(1);

    expect(product).toEqual({
      id: 1,
      name: 'Laptop',
      price: 2500
    });

  });

  it('should calculate the total price', () => {

    const total = service.calculateTotal(100, 3);

    expect(total).toBe(300);

  });


});
