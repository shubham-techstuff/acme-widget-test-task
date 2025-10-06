export interface Product {
  code: string;
  name: string;
  price: number;
}

export interface BasketItem {
  productCode: string;
  quantity: number;
}

export interface ProductCatalog {
  getProduct(code: string): Product | undefined;
  getAllProducts(): Product[];
}

export class DefaultProductCatalog implements ProductCatalog {
  private products: Map<string, Product> = new Map();

  constructor(products: Product[]) {
    products.forEach(product => {
      this.products.set(product.code, product);
    });
  }

  getProduct(code: string): Product | undefined {
    return this.products.get(code);
  }

  getAllProducts(): Product[] {
    return Array.from(this.products.values());
  }
}

export const ACME_PRODUCTS: Product[] = [
  { code: 'R01', name: 'Red Widget', price: 32.95 },
  { code: 'G01', name: 'Green Widget', price: 24.95 },
  { code: 'B01', name: 'Blue Widget', price: 7.95 }
];