import { ProductCatalog } from '../models/Product';

export interface OfferCalculationResult {
  discountAmount: number;
  description: string;
}

export interface OfferStrategy {
  calculateDiscount(items: Map<string, number>, catalog: ProductCatalog): OfferCalculationResult;
}

export class RedWidgetBuyOneGetHalfPriceStrategy implements OfferStrategy {
  private readonly targetProductCode = 'R01';

  calculateDiscount(items: Map<string, number>, catalog: ProductCatalog): OfferCalculationResult {
    const redWidgetQuantity = items.get(this.targetProductCode) || 0;
    
    if (redWidgetQuantity < 2) {
      return { discountAmount: 0, description: 'No offer applied' };
    }

    const redWidget = catalog.getProduct(this.targetProductCode);
    if (!redWidget) {
      return { discountAmount: 0, description: 'Product not found' };
    }

    const discountedWidgets = Math.floor(redWidgetQuantity / 2);
    const discountAmount = Math.round(discountedWidgets * (redWidget.price * 0.5) * 100) / 100;

    return {
      discountAmount,
      description: `Red Widget offer: ${discountedWidgets} widget(s) at half price`
    };
  }
}

export class CompositeOfferStrategy implements OfferStrategy {
  constructor(private strategies: OfferStrategy[]) {}

  calculateDiscount(items: Map<string, number>, catalog: ProductCatalog): OfferCalculationResult {
    let totalDiscount = 0;
    const descriptions: string[] = [];

    for (const strategy of this.strategies) {
      const result = strategy.calculateDiscount(items, catalog);
      totalDiscount += result.discountAmount;
      if (result.discountAmount > 0) {
        descriptions.push(result.description);
      }
    }

    return {
      discountAmount: totalDiscount,
      description: descriptions.join('; ') || 'No offers applied'
    };
  }
}