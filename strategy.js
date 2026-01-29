// Interface-like base class
class DiscountStrategy {
  apply(amount) {
    throw new Error("Method 'apply()' must be implemented.");
  }
}

export class PercentageDiscount extends DiscountStrategy {
  apply(amount) {
    return amount * 0.9; // 10% off
  }
}

export class FlatDiscount extends DiscountStrategy {
  apply(amount) {
    // Ensure we don't result in a negative price
    return Math.max(0, amount - 10); 
  }
}

export class NoDiscount extends DiscountStrategy {
  apply(amount) {
    return amount;
  }
}