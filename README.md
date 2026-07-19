# 🚀 Advance Payout System

<p align="center">

![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?logo=node.js&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![Jest](https://img.shields.io/badge/Tested%20With-Jest-C21325?logo=jest&logoColor=white)
![Backend](https://img.shields.io/badge/Backend-Assignment-blue)
![Status](https://img.shields.io/badge/Status-Completed-success)

</p>

A modular **Node.js backend application** that enables users to request **advance payouts** against completed sales while ensuring payout eligibility, balance validation, transaction tracking, and robust error handling.

Developed as part of the **Faym Backend Engineering Assignment**, the project demonstrates clean architecture, modular design, validation, and unit testing.

---

# 📖 Overview

The Advance Payout System simulates a backend service where sellers can withdraw funds based on completed sales.

The application validates payout eligibility, calculates available balance, stores withdrawal transactions, and throws descriptive exceptions whenever business rules are violated.

---

# ✨ Features

- ✅ User Management
- ✅ Sales Management
- ✅ Advance Payout Processing
- ✅ Withdrawal Tracking
- ✅ Available Balance Calculation
- ✅ Modular Service Layer
- ✅ Centralized Validation
- ✅ Custom Error Handling
- ✅ Unit Testing using Jest

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| JavaScript (ES6) | Business Logic |
| Jest | Unit Testing |
| UUID | Unique ID Generation |

---

# 📂 Project Structure

```text
advance_payout/
│
├── src/
│   ├── app.js
│   ├── constants.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Sale.js
│   │   └── Withdrawal.js
│   │
│   ├── services/
│   │   ├── payoutService.js
│   │   └── withdrawalService.js
│   │
│   ├── storage/
│   │   └── Database.js
│   │
│   ├── utils/
│   │   ├── validator.js
│   │   └── logger.js
│   │
│   └── errors/
│       ├── ValidationError.js
│       ├── UserNotFoundError.js
│       ├── SaleNotFoundError.js
│       ├── WithdrawalNotFoundError.js
│       └── InsufficientBalanceError.js
│
├── tests/
│   └── payout.test.js
│
├── package.json
├── package-lock.json
└── README.md
```

---

# 🏛 Low-Level Design (LLD)

The project follows a **layered architecture**, where each layer has a clearly defined responsibility.

| Layer | Responsibility |
|--------|----------------|
| Application | Coordinates requests |
| Service Layer | Business logic |
| Models | Domain entities |
| Validation | Input & business rule validation |
| Storage | In-memory persistence |
| Errors | Custom exception handling |

This separation of concerns makes the application maintainable, scalable, and easy to test.

---

# 🏗 System Architecture

```mermaid
flowchart LR

Client --> App

App --> PayoutService
App --> WithdrawalService

PayoutService --> Validator
WithdrawalService --> Validator

PayoutService --> Database
WithdrawalService --> Database

Validator --> Errors
```

---

# 🔄 Payout Workflow

```mermaid
flowchart TD

A[Withdrawal Request]

A --> B{User Exists?}

B -- No --> C[Validation Error]

B -- Yes --> D[Calculate Available Balance]

D --> E{Enough Balance?}

E -- No --> F[Insufficient Balance Error]

E -- Yes --> G[Create Withdrawal]

G --> H[Persist Transaction]

H --> I[Return Success]
```

---

# 📐 UML Diagrams

## 📌 Class Diagram

Illustrates the relationship between the domain models and services.

<p align="center">
<img src="https://github.com/user-attachments/assets/08e9af1d-7348-4fb2-8235-01795cf97f90" width="650">
</p>

---

## 📌 Activity Diagram

Represents the complete advance payout workflow.

<p align="center">
<img src="https://github.com/user-attachments/assets/3dbafab7-107d-45b1-a415-f89cb7fee286" width="450">
</p>

---

## 📌 Sequence Diagram

Shows the interaction between different application components during payout processing.

<p align="center">
<img src="https://github.com/user-attachments/assets/599e70d8-8d7d-43ce-8117-f81a7389cab8" width="650">
</p>

---

# 🧩 Component Responsibilities

## Application

- Receives requests
- Coordinates workflow
- Invokes service layer

---

## Payout Service

Responsible for:

- Calculating available balance
- Validating payout eligibility
- Creating advance payouts

---

## Withdrawal Service

Responsible for:

- Recording withdrawals
- Retrieving withdrawal history

---

## Validator

Centralized validation of:

- Users
- Sales
- Withdrawal Amount
- Business Rules

---

## Database

Acts as an **in-memory storage layer** containing:

- Users
- Sales
- Withdrawals

---

## Error Layer

Provides custom exceptions for:

- ValidationError
- UserNotFoundError
- SaleNotFoundError
- WithdrawalNotFoundError
- InsufficientBalanceError

---

# ⚙ Installation

Clone the repository

```bash
git clone https://github.com/<your-username>/Faym_assignment.git
```

Navigate to the project

```bash
cd Faym_assignment
```

Install dependencies

```bash
npm install
```

---

# ▶ Running the Project

If `package.json` contains a start script:

```bash
npm start
```

Otherwise:

```bash
node src/app.js
```

---

# 🧪 Running Tests

```bash
npm test
```

---

# 📌 Business Rules

- Users must exist before requesting payouts.
- Withdrawal amount cannot exceed available balance.
- Only eligible sales contribute towards payout.
- Every withdrawal is validated before processing.
- Invalid operations throw descriptive exceptions.

---

# ⚠ Error Handling

| Exception | Description |
|-----------|-------------|
| ValidationError | Invalid request |
| UserNotFoundError | User does not exist |
| SaleNotFoundError | Sale record missing |
| WithdrawalNotFoundError | Withdrawal record missing |
| InsufficientBalanceError | Balance is insufficient |

---

# 📈 Example Flow

```text
Create User
      │
      ▼
Record Sales
      │
      ▼
Calculate Balance
      │
      ▼
Request Withdrawal
      │
      ▼
Validate Request
      │
      ▼
Store Withdrawal
      │
      ▼
Return Success
```

---

# 💡 Design Principles

- Layered Architecture
- Separation of Concerns
- Single Responsibility Principle
- Modular Service Layer
- Reusable Validation Utilities
- Custom Exception Handling
- Easily Extendable Architecture
- Maintainable Code Structure

---

# 🔮 Future Enhancements

- REST APIs using Express.js
- PostgreSQL / MongoDB Integration
- JWT Authentication
- Docker Support
- Swagger API Documentation
- Role-Based Access Control (RBAC)
- Transaction History APIs
- Audit Logging
- CI/CD Pipeline
- Persistent Database Storage

---

# 👤 Author

**Aashi Garg**

Backend Engineering Assignment for **Faym**

---

<p align="center">
⭐ If you found this project helpful, consider giving it a star.
</p>
