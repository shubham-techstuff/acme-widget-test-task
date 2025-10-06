export interface DeliveryStrategy {
  calculateDeliveryCharge(subtotal: number): number;
}

export class TieredDeliveryStrategy implements DeliveryStrategy {
  private tiers: { threshold: number; charge: number }[];

  constructor(tiers: { threshold: number; charge: number }[]) {
    this.tiers = tiers.sort((a, b) => b.threshold - a.threshold);
  }

  calculateDeliveryCharge(subtotal: number): number {
    for (const tier of this.tiers) {
      if (subtotal >= tier.threshold) {
        return tier.charge;
      }
    }
    return this.tiers[this.tiers.length - 1]?.charge || 0;
  }
}

export const ACME_DELIVERY_TIERS = [
  { threshold: 90, charge: 0 },
  { threshold: 50, charge: 2.95 },
  { threshold: 0, charge: 4.95 }
];