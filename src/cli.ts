import { AcmeBasketFactory } from './BasketFactory';
import { runTests } from './tests/basket.tests';

function displayWelcome(): void {
  console.log('🛒 Acme Widget Co - Basket System');
  console.log('================================\n');
  console.log('Available products:');
  console.log('  R01 - Red Widget   - $32.95');
  console.log('  G01 - Green Widget - $24.95');
  console.log('  B01 - Blue Widget  - $7.95\n');
  console.log('Delivery charges:');
  console.log('  Orders under $50: $4.95');
  console.log('  Orders under $90: $2.95');
  console.log('  Orders $90+: FREE\n');
  console.log('Special offers:');
  console.log('  🔴 Buy one Red Widget, get the second half price!\n');
  console.log('=' .repeat(50));
}

function demonstrateTestCases(): void {
  console.log('\n📋 Demonstrating Required Test Cases:\n');

  const testCases = [
    { name: 'B01, G01', products: ['B01', 'G01'], expected: 37.85 },
    { name: 'R01, R01', products: ['R01', 'R01'], expected: 54.37 },
    { name: 'R01, G01', products: ['R01', 'G01'], expected: 60.85 },
    { name: 'B01, B01, R01, R01, R01', products: ['B01', 'B01', 'R01', 'R01', 'R01'], expected: 98.27 }
  ];

  testCases.forEach((testCase, index) => {
    console.log(`${index + 1}. Testing: ${testCase.name}`);
    const basket = AcmeBasketFactory.createBasketWithProducts(testCase.products);
    const summary = basket.getSummary();
    
    console.log(`   Products: ${testCase.products.join(', ')}`);
    console.log(`   Subtotal: $${summary.subtotal.toFixed(2)}`);
    if (summary.discountAmount > 0) {
      console.log(`   Discount: -$${summary.discountAmount.toFixed(2)} (${summary.discountDescription})`);
    }
    console.log(`   Delivery: $${summary.deliveryCharge.toFixed(2)}`);
    console.log(`   Total: $${summary.total.toFixed(2)} (Expected: $${testCase.expected.toFixed(2)})`);
    
    const matches = Math.abs(summary.total - testCase.expected) <= 0.01;
    console.log(`   ${matches ? '✅ PASS' : '❌ FAIL'}\n`);
  });
}

function interactiveDemo(): void {
  console.log('🎮 Interactive Demo:');
  console.log('Creating a basket and adding products step by step...\n');

  const basket = AcmeBasketFactory.createBasket();
  
  const steps = [
    { action: 'Adding Blue Widget (B01)', product: 'B01' },
    { action: 'Adding Green Widget (G01)', product: 'G01' },
    { action: 'Adding Red Widget (R01)', product: 'R01' },
    { action: 'Adding another Red Widget (R01) - should trigger half-price offer!', product: 'R01' }
  ];

  steps.forEach((step, index) => {
    console.log(`Step ${index + 1}: ${step.action}`);
    basket.add(step.product);
    
    const summary = basket.getSummary();
    console.log(`Current basket total: $${summary.total.toFixed(2)}`);
    
    if (summary.discountAmount > 0) {
      console.log(`💰 Discount applied: $${summary.discountAmount.toFixed(2)} - ${summary.discountDescription}`);
    }
    console.log('');
  });

  console.log('Final basket summary:');
  const finalSummary = basket.getSummary();
  console.log('Items in basket:');
  finalSummary.items.forEach(item => {
    console.log(`  ${item.productCode} x${item.quantity} @ $${item.unitPrice} = $${item.subtotal}`);
  });
  console.log(`\nSubtotal: $${finalSummary.subtotal}`);
  if (finalSummary.discountAmount > 0) {
    console.log(`Discount: -$${finalSummary.discountAmount} (${finalSummary.discountDescription})`);
  }
  console.log(`Delivery: $${finalSummary.deliveryCharge}`);
  console.log(`TOTAL: $${finalSummary.total}`);
}

function displayUsageHelp(): void {
  console.log('\n📖 Usage:');
  console.log('node dist/cli.js [command]');
  console.log('\nCommands:');
  console.log('  test     - Run unit tests');
  console.log('  demo     - Run interactive demonstration');
  console.log('  examples - Show required test cases');
  console.log('  help     - Show this help message');
  console.log('\nNo command runs all demonstrations and tests.');
}

function main(): void {
  const command = process.argv[2]?.toLowerCase();

  switch (command) {
    case 'test':
      runTests();
      break;
    
    case 'demo':
      displayWelcome();
      interactiveDemo();
      break;
    
    case 'examples':
      displayWelcome();
      demonstrateTestCases();
      break;
    
    case 'help':
      displayUsageHelp();
      break;
    
    default:
      displayWelcome();
      runTests();
      demonstrateTestCases();
      interactiveDemo();
      displayUsageHelp();
      break;
  }
}

if (require.main === module) {
  main();
}

export { main };