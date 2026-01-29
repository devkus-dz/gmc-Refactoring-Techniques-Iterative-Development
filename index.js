// index.js
import { ProductBuilder } from './builder.js';
import { PercentageDiscount } from './strategy.js';
import { User } from './observer.js';
import { Cart } from './cart.js';
import { LegacyCart } from './badCode.js';

console.log("=== HEAD-TO-HEAD COMPARISON: LEGACY vs. REFACTORED ===\n");

// --- TEST DATA ---
const itemName = "Mechanical Keyboard";
const itemPrice = 45; // Low price to trigger notification
const itemQty = 1;

// ==========================================
// RUNNING LEGACY CODE (badCode.js)
// ==========================================
console.log("--- 1. Testing Legacy System ---");
const legacyCart = new LegacyCart();
try {
  legacyCart.process(itemName, itemPrice, itemQty, "PERCENT");
  console.log(`Legacy Result Total: $${legacyCart.total.toFixed(2)}`);
  console.log("Notice: No notification was sent, logic is hardcoded.");
} catch (e) {
  console.log("Legacy Error:", e.message);
}

console.log("\n" + "-".repeat(40) + "\n");

// ==========================================
// RUNNING REFACTORED CODE (The New Way)
// ==========================================
console.log("--- 2. Testing Refactored System ---");
const Jane = new User("Jane");
const cleanCart = new Cart(new PercentageDiscount());
cleanCart.addObserver(Jane); // Decoupled notification

try {
  // Use Builder for safe product creation
  const keyboard = new ProductBuilder()
    .setName(itemName)
    .setPrice(itemPrice)
    .build();

  cleanCart.addToCart(keyboard, itemQty);
  console.log(`Clean Result Total: $${cleanCart.getTotalPrice().toFixed(2)}`);
} catch (e) {
  console.error(`Clean System Error: ${e.message}`);
}

// ==========================================
// Error Handling
// ==========================================
console.log("\n--- 3. Error Handling Comparison (Invalid Data) ---");
const badPrice = -100;

console.log("Legacy behavior with -100 price:");
legacyCart.process("Broken Item", badPrice, 1, "PERCENT");
console.log(`Legacy Total after error: $${legacyCart.total} (System accepted negative money!)`);

console.log("\nRefactored behavior with -100 price:");
try {
  new ProductBuilder().setName("Broken Item").setPrice(badPrice).build();
} catch (e) {
  console.log(`Success: Clean system blocked the error: "${e.message}"`);
}