import { ProductCatalog } from './models/Product';
import { DeliveryStrategy } from './strategies/DeliveryStrategy';
import { OfferStrategy } from './strategies/OfferStrategy';

export interface BasketSummary {
  subtotal: number;
  discountAmount: number;
  discountDescription: string;
  deliveryCharge: number;
  total: number;
  items: Array<{ productCode: string; quantity: number; unitPrice: number; subtotal: number }>;
}

export class Basket {
  private items: Map<string, number> = new Map();

  constructor(
    private catalog: ProductCatalog,
    private deliveryStrategy: DeliveryStrategy,
    private offerStrategy: OfferStrategy
  ) {}

  add(productCode: string): void {
    const product = this.catalog.getProduct(productCode);
    if (!product) {
      throw new Error(`Product with code '${productCode}' not found in catalog`);
    }

    const currentQuantity = this.items.get(productCode) || 0;
    this.items.set(productCode, currentQuantity + 1);
  }

  total(): number {
    const summary = this.calculateSummary();
    return Math.round(summary.total * 100) / 100;
  }

  getSummary(): BasketSummary {
    return this.calculateSummary();
  }

  getItems(): Array<{ productCode: string; quantity: number }> {
    return Array.from(this.items.entries()).map(([productCode, quantity]) => ({
      productCode,
      quantity
    }));
  }

  clear(): void {
    this.items.clear();
  }

  private calculateSummary(): BasketSummary {
    let subtotal = 0;
    const itemDetails: Array<{ productCode: string; quantity: number; unitPrice: number; subtotal: number }> = [];

    for (const [productCode, quantity] of this.items.entries()) {
      const product = this.catalog.getProduct(productCode);
      if (!product) {
        throw new Error(`Product with code '${productCode}' not found in catalog`);
      }

      const itemSubtotal = product.price * quantity;
      subtotal += itemSubtotal;

      itemDetails.push({
        productCode,
        quantity,
        unitPrice: product.price,
        subtotal: itemSubtotal
      });
    }

    const offerResult = this.offerStrategy.calculateDiscount(this.items, this.catalog);
    const discountedSubtotal = subtotal - offerResult.discountAmount;
    const deliveryCharge = this.deliveryStrategy.calculateDeliveryCharge(discountedSubtotal);
    const total = discountedSubtotal + deliveryCharge;

    return {
      subtotal: Math.round(subtotal * 100) / 100,
      discountAmount: Math.round(offerResult.discountAmount * 100) / 100,
      discountDescription: offerResult.description,
      deliveryCharge: Math.round(deliveryCharge * 100) / 100,
      total: Math.round(total * 100) / 100,
      items: itemDetails.map(item => ({
        ...item,
        unitPrice: Math.round(item.unitPrice * 100) / 100,
        subtotal: Math.round(item.subtotal * 100) / 100
      }))
    };
  }
}