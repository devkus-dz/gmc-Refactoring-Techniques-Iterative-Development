// cart.js
import { NoDiscount } from './strategy.js';

export class Cart {
  #items = [];
  #observers = [];
  #discountStrategy;

  constructor(discountStrategy = new NoDiscount()) {
    this.#discountStrategy = discountStrategy;
  }

  // --- Observer Management ---
  addObserver(observer) {
    this.#observers.push(observer);
  }

  notifyObservers(message) {
    this.#observers.forEach(observer => observer.update(message));
  }

  // --- Cart Logic ---
  setDiscountStrategy(strategy) {
    console.log("System: Updating discount strategy...");
    this.#discountStrategy = strategy;
  }

  addToCart(product, quantity) {
    const rawTotal = product.price * quantity;
    const finalCost = this.#discountStrategy.apply(rawTotal);
    
    this.#items.push({ product, quantity, finalCost });
    console.log(`Added: ${product.name} (Qty: ${quantity}) - Final Cost: $${finalCost.toFixed(2)}`);

    // Logic for triggering notifications
    if (finalCost < 50) {
      this.notifyObservers(`Deal Alert! You got a great price on ${product.name}!`);
    }
  }

  getTotalPrice() {
    return this.#items.reduce((sum, item) => sum + item.finalCost, 0);
  }
}