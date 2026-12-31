import { TestBed } from '@angular/core/testing';
import { ProductService } from './product-service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {

    // TestBed es una utilidad que permite crear un entorno de pruebas
    // que reproduce parte del funcionamiento del framework Angular.
    // indicando que queremos configurar un módulo de pruebas que tenga disponible ProductService.
    TestBed.configureTestingModule({
      providers: [ProductService]
    });

    // Solicitamos una instancia del servicio a través del sistema de inyección de dependencias de Angular.
    service = TestBed.inject(ProductService);

    // ¿Siempre debemos utilizar TestBed?
    // Si una clase no depende de Angular ni de su sistema de inyección de dependencias,
    // puedes instanciarla directamente. const service = new ProductService();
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
