import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductList } from './product-list';
import { ProductService } from '../../service/product-service';
import { of } from 'rxjs';
import { jest } from '@jest/globals';

describe('ProductList', () => {
  let component: ProductList;
  let fixture: ComponentFixture<ProductList>;

  // creamos una version simulada del servicio ProductService para poder controlar su comportamiento durante las pruebas.
  let productServiceMock: jest.Mocked<Pick<ProductService, 'getProducts'>>;

  beforeEach(async () => {

    // creamos un objeto productServiceMock que simula el comportamiento del servicio ProductService.
    productServiceMock = {
      // Tipamos jest.fn con la firma real de getProducts para evitar mocks con tipo UnknownFunction.
      getProducts: jest
        .fn<ProductService['getProducts']>()
        .mockReturnValue([{ id: 1, name: 'Laptop', price: 2500 }, { id: 2, name: 'Laptop', price: 2500 }]),
    };

    await TestBed.configureTestingModule({
      declarations: [ProductList], // importamos el componente ProductList para que pueda ser instanciado en el entorno de pruebas.
      providers: [ // proporcionamos el servicio ProductService con la versión simulada que hemos creado.
        // provide quiere decir que estamos proporcionando una implementación específica para ProductService.
        // useValue indica que queremos usar la versión simulada productServiceMock en lugar de la implementación real.
        { provide: ProductService, useValue: productServiceMock },
      ],
    }).compileComponents();


    // Creamos una instancia del componente ProductList y la almacenamos en la variable component.  
    fixture = TestBed.createComponent(ProductList);
    component = fixture.componentInstance;
    // esperamos a que todas las operaciones asincrónicas pendientes se completen antes de continuar con las pruebas.
    await fixture.whenStable();
    
    // detectamos cambios en el componente para que se actualice su estado y se refleje en la vista.
    // funciona como un disparador para que Angular ejecute su ciclo de detección de cambios y actualice la vista del componente.
    fixture.detectChanges();
  });

  it('debe consultar lista de productos', () => {
    // realizamos una llamada adcional, dado que al inicio al redenrizar el componente,
    // se llama al método getProducts del servicio ProductService para obtener la lista de productos.
    // productServiceMock.getProducts(); // llamamos al método getProducts del servicio simulado para verificar que se llama correctamente.

    expect(productServiceMock.getProducts).toHaveBeenCalledTimes(1);
  });


  it('should create', () => {
    // Verificamos que el componente se haya creado correctamente.
    expect(component).toBeTruthy();
  });

  it('should load products', () => {
    // Verificamos que la propiedad products del componente contenga los productos simulados 
    // proporcionados por el servicio ProductService.
    expect(component.products.length).toBe(2);

  });

  it('should render products in HTML', () => {

    const compiled = fixture.nativeElement as HTMLElement;
    // accedermos al DOM del componente renderizado y buscamos todos los elementos <li> que representan los productos.
    const products = compiled.querySelectorAll('li');

    expect(products.length).toBe(2);

    // Verificamos que el contenido del primer elemento <li> contenga el nombre del producto esperado.
    expect(products[0].textContent).toContain('Laptop');

  });

  
});
