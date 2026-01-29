
class Product {
  constructor(builder) {
    this.name = builder.name;
    this.price = builder.price;
    this.category = builder.category;
  }
}

export class ProductBuilder {
  constructor() {
    this.name = "";
    this.price = 0;
    this.category = "General";
  }

  setName(name) {
    if (!name) throw new Error("Product name cannot be empty.");
    this.name = name;
    return this;
  }

  setPrice(price) {
    if (price < 0) throw new Error("Price cannot be negative.");
    this.price = price;
    return this;
  }

  setCategory(category) {
    this.category = category;
    return this;
  }

  build() {
    if (!this.name || this.price === 0) {
      throw new Error("Cannot build product: Missing name or price.");
    }
    return new Product(this);
  }
}