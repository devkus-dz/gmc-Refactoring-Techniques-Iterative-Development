// badCode.js
export class LegacyCart {
  constructor() {
    this.items = [];
    this.total = 0;
  }

  // The messy "do-everything" method
  process(n, p, qty, discType) {
    let item = { name: n, price: p, quantity: qty };
    this.items.push(item);
    
    let currentTotal = p * qty;
    if (discType === "PERCENT") {
      currentTotal = currentTotal * 0.9;
    } else if (discType === "FLAT") {
      currentTotal = currentTotal - 10;
    }
    this.total += currentTotal;
    // Hardcoded side effect (No Observer pattern)
    console.log("Legacy Added " + n);
  }
}