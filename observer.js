export class User {
  constructor(name) {
    this.name = name;
  }

  /**
   * The update method called by the Subject (the Cart)
   */
  update(message) {
    console.log(`[NOTIFICATION] To ${this.name}: ${message}`);
  }
}