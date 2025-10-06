import { AcmeBasketFactory } from '../BasketFactory';

interface TestCase {
  name: string;
  products: string[];
  expectedTotal: number;
}

const TEST_CASES: TestCase[] = [
  {
    name: 'B01, G01',
    products: ['B01', 'G01'],
    expectedTotal: 37.85
  },
  {
    name: 'R01, R01 (with half-price offer)',
    products: ['R01', 'R01'],
    expectedTotal: 54.37
  },
  {
    name: 'R01, G01',
    products: ['R01', 'G01'],
    expectedTotal: 60.85
  },
  {
    name: 'B01, B01, R01, R01, R01',
    products: ['B01', 'B01', 'R01', 'R01', 'R01'],
    expectedTotal: 98.27
  }
];

class TestRunner {
  private passedTests = 0;
  private totalTests = 0;

  runTests(): void {
    console.log('🧪 Running Acme Widget Co Basket Tests\n');

    this.testProductCatalog();
    this.testDeliveryCharges();
    this.testRedWidgetOffer();
    this.testBasketInterface();
    this.runTestCases();

    console.log('\n' + '='.repeat(50));
    console.log(`Tests completed: ${this.passedTests}/${this.totalTests}`);
    
    if (this.passedTests === this.totalTests) {
      console.log('✅ All tests passed!');
    } else {
      console.log(`❌ ${this.totalTests - this.passedTests} test(s) failed`);
    }
  }

  private testProductCatalog(): void {
    console.log('📦 Testing Product Catalog...');
    const basket = AcmeBasketFactory.createBasket();
    
    this.assert('Should accept valid product codes', () => {
      basket.add('R01');
      basket.add('G01');
      basket.add('B01');
      return basket.getItems().length === 3;
    });

    this.assertThrows('Should reject invalid product codes', () => {
      basket.add('INVALID');
    });

    basket.clear();
  }

  private testDeliveryCharges(): void {
    console.log('🚚 Testing Delivery Charges...');
    
    this.assert('Delivery under $50 should cost $4.95', () => {
      const basket = AcmeBasketFactory.createBasketWithProducts(['B01']);
      const summary = basket.getSummary();
      return summary.deliveryCharge === 4.95;
    });

    this.assert('Delivery $50-$90 should cost $2.95', () => {
      const basket = AcmeBasketFactory.createBasketWithProducts(['R01', 'G01']);
      const summary = basket.getSummary();
      return summary.deliveryCharge === 2.95;
    });

    this.assert('Delivery over $90 should be free', () => {
      const basket = AcmeBasketFactory.createBasketWithProducts(['R01', 'R01', 'R01', 'R01']);
      const summary = basket.getSummary();
      return summary.deliveryCharge === 0;
    });
  }

  private testRedWidgetOffer(): void {
    console.log('🔴 Testing Red Widget Offer...');
    
    this.assert('Two red widgets should get half-price discount', () => {
      const basket = AcmeBasketFactory.createBasketWithProducts(['R01', 'R01']);
      const summary = basket.getSummary();
      const expectedDiscount = 32.95 * 0.5;
      return Math.abs(summary.discountAmount - expectedDiscount) < 0.01;
    });

    this.assert('Three red widgets should get one half-price discount', () => {
      const basket = AcmeBasketFactory.createBasketWithProducts(['R01', 'R01', 'R01']);
      const summary = basket.getSummary();
      const expectedDiscount = 32.95 * 0.5;
      return Math.abs(summary.discountAmount - expectedDiscount) < 0.01;
    });

    this.assert('Four red widgets should get two half-price discounts', () => {
      const basket = AcmeBasketFactory.createBasketWithProducts(['R01', 'R01', 'R01', 'R01']);
      const summary = basket.getSummary();
      const expectedDiscount = 32.95 * 0.5 * 2;
      return Math.abs(summary.discountAmount - expectedDiscount) < 0.01;
    });
  }

  private testBasketInterface(): void {
    console.log('🛒 Testing Basket Interface...');
    
    const basket = AcmeBasketFactory.createBasket();
    
    this.assert('Should have add method', () => {
      return typeof basket.add === 'function';
    });

    this.assert('Should have total method', () => {
      return typeof basket.total === 'function';
    });

    this.assert('Should return number from total', () => {
      basket.add('B01');
      return typeof basket.total() === 'number';
    });
  }

  private runTestCases(): void {
    console.log('🎯 Testing Required Test Cases...');
    
    TEST_CASES.forEach(testCase => {
      this.assert(`${testCase.name} should total $${testCase.expectedTotal}`, () => {
        const basket = AcmeBasketFactory.createBasketWithProducts(testCase.products);
        const actualTotal = basket.total();
        const difference = Math.abs(actualTotal - testCase.expectedTotal);
        
        if (difference > 0.01) {
          console.log(`   Expected: $${testCase.expectedTotal}, Got: $${actualTotal}`);
          const summary = basket.getSummary();
          console.log(`   Breakdown:`, summary);
        }
        
        return difference <= 0.01;
      });
    });
  }

  private assert(description: string, test: () => boolean): void {
    this.totalTests++;
    try {
      if (test()) {
        console.log(`  ✅ ${description}`);
        this.passedTests++;
      } else {
        console.log(`  ❌ ${description}`);
      }
    } catch (error) {
      console.log(`  ❌ ${description} - Error: ${error}`);
    }
  }

  private assertThrows(description: string, test: () => void): void {
    this.totalTests++;
    try {
      test();
      console.log(`  ❌ ${description} - Expected error but none was thrown`);
    } catch (error) {
      console.log(`  ✅ ${description}`);
      this.passedTests++;
    }
  }
}

export function runTests(): void {
  const testRunner = new TestRunner();
  testRunner.runTests();
}