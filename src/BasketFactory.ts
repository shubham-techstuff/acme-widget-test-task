import { Basket } from './Basket';
import { DefaultProductCatalog, ACME_PRODUCTS } from './models/Product';
import { TieredDeliveryStrategy, ACME_DELIVERY_TIERS } from './strategies/DeliveryStrategy';
import { RedWidgetBuyOneGetHalfPriceStrategy, CompositeOfferStrategy } from './strategies/OfferStrategy';

export class AcmeBasketFactory {
  static createBasket(): Basket {
    const catalog = new DefaultProductCatalog(ACME_PRODUCTS);
    const deliveryStrategy = new TieredDeliveryStrategy(ACME_DELIVERY_TIERS);
    const redWidgetOffer = new RedWidgetBuyOneGetHalfPriceStrategy();
    const offerStrategy = new CompositeOfferStrategy([redWidgetOffer]);

    return new Basket(catalog, deliveryStrategy, offerStrategy);
  }

  static createBasketWithProducts(productCodes: string[]): Basket {
    const basket = this.createBasket();
    productCodes.forEach(code => basket.add(code));
    return basket;
  }
}

export function createAcmeBasket(): Basket {
  return AcmeBasketFactory.createBasket();
}