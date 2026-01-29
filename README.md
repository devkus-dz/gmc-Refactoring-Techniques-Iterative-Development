# 🛒 Modular Shopping Cart System (Refactored)

A professional-grade, modern JavaScript shopping cart implementation. This project demonstrates the transition from "spaghetti code" to a clean, modular architecture using **ES6 Modules**, **Design Patterns**, and **Solid Principles**.

---

## 🏗️ Project Architecture

The system is built on the principle of **Loose Coupling**. By separating the creation of products, the calculation of discounts, and the notification of users into distinct modules, the code becomes highly maintainable and testable.

---

## 📂 File Structure & Evolution

This project follows an Iterative Refactoring approach. We moved from a monolithic, "spaghetti" structure to a decoupled, pattern-based system.

| File        |     Role/Pattern     | Description                                                                                                                                                   |
| :---------- | :------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| badCode.js  | Legacy (The Problem) | Contains the original "messy" implementation. It features Long Methods, Hardcoded Logic, and Mixed Responsibilities, making it fragile and difficult to test. |
| builder.js  |   Builder Pattern    | Handles complex object creation for Product entities, ensuring data validation before instantiation.                                                          |
| strategy.js |   Strategy Pattern   | Encapsulates interchangeable discount algorithms, allowing the Cart to switch pricing logic at runtime.                                                       |
| observer.js |   Observer Pattern   | Manages the "Observer" (User) who receives updates. It decouples the notification logic from the business logic.                                              |
| cart.js     |     Core Service     | The central manager. It coordinates between the Strategy and Observer modules using Dependency Injection.                                                     |
| index.js    |     Entry Point      | The orchestrator that initializes the clean architecture and runs the simulation.                                                                             |

## 🛠️ Key Clean Code Principles

- **DRY (Don't Repeat Yourself):** Logic for calculations and notifications is centralized.
- **Single Responsibility Principle (SRP):** Each file has one job (e.g., `strategy.js` only handles math; `observer.js` only handles communication).
- **Encapsulation:** Private class fields (`#items`) protect the cart's data from being manipulated directly from outside.
- **Error Handling:** Robust validation ensures the system handles negative prices or missing data gracefully.

---

## 🚦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Version 14.x or higher recommended)

### Running the App

Execute the following command in your terminal:

```bash
npm start
```
