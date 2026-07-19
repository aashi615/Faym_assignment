# 🚀 Advance Payout System

A modular **Node.js backend application** that enables users to request advance payouts against completed sales while ensuring balance validation, transaction tracking, and robust error handling. This project was developed as part of the **Faym Backend Engineering Assignment**.

---

## 📖 Overview

The Advance Payout System simulates a backend service where sellers can withdraw funds based on their completed sales. It validates payout eligibility, tracks withdrawals, and maintains user balances using a clean service-oriented architecture.

---

## ✨ Features

- ✅ User Management
- ✅ Sales Tracking
- ✅ Advance Payout Processing
- ✅ Withdrawal History
- ✅ Available Balance Calculation
- ✅ Custom Error Handling
- ✅ Modular Codebase
- ✅ Unit Testing with Jest

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| JavaScript (ES6+) | Application Logic |
| Jest | Unit Testing |
| UUID | Unique Identifier Generation |

---

# 📂 Project Structure

```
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

# 🏗 Architecture

```mermaid
flowchart LR

A[Client] --> B[Application]

B --> C[Payout Service]
B --> D[Withdrawal Service]

C --> E[Validator]
D --> E

C --> F[(Database)]
D --> F

E --> G[Custom Errors]
```

---

# 🔄 Payout Workflow

```mermaid
flowchart TD

A[Withdrawal Request]

A --> B{User Exists?}

B -->|No| C[Throw Validation Error]

B -->|Yes| D[Calculate Available Balance]

D --> E{Sufficient Balance?}

E -->|No| F[Throw Insufficient Balance Error]

E -->|Yes| G[Create Withdrawal]

G --> H[Update Database]

H --> I[Return Success]
```

---

# 📊 Data Model

```mermaid
classDiagram

class User{
+id
+name
+availableBalance
}

class Sale{
+id
+userId
+amount
+status
}

class Withdrawal{
+id
+userId
+amount
+status
}

User "1" --> "*" Sale
User "1" --> "*" Withdrawal
```

---

# 🔁 Request Flow

```mermaid
sequenceDiagram

participant Client
participant App
participant PayoutService
participant Validator
participant Database

Client->>App: Request Advance Payout

App->>PayoutService: Process Request

PayoutService->>Validator: Validate User & Balance

Validator-->>PayoutService: Validation Successful

PayoutService->>Database: Save Withdrawal

Database-->>PayoutService: Withdrawal Created

PayoutService-->>App: Success

App-->>Client: Withdrawal Approved
```

---

# ⚙ Installation

Clone the repository:

```bash
git clone https://github.com/<your-username>/Faym_assignment.git
```

Navigate into the project:

```bash
cd Faym_assignment
```

Install dependencies:

```bash
npm install
```

---

# ▶ Running the Project

```bash
npm start
```

---

# 🧪 Running Tests

```bash
npm test
```

---

# 📌 Business Rules

- Users must exist before requesting a payout.
- Withdrawal amount cannot exceed the available balance.
- Only completed/eligible sales contribute to the payout balance.
- Every withdrawal request is validated before processing.
- All invalid operations throw descriptive custom errors.

---

# ⚠ Error Handling

The application includes dedicated custom exceptions for common failure scenarios.

| Error | Description |
|--------|-------------|
| ValidationError | Invalid request or input |
| UserNotFoundError | User does not exist |
| SaleNotFoundError | Sale record not found |
| WithdrawalNotFoundError | Withdrawal record not found |
| InsufficientBalanceError | Requested payout exceeds available balance |

---

# 📈 Example Workflow

1. Register or create a user.
2. Record completed sales.
3. Calculate available payout balance.
4. Submit a withdrawal request.
5. Validate payout eligibility.
6. Store withdrawal details.
7. Return success response.

---

# 💡 Design Principles

- Clean and modular architecture
- Separation of concerns
- Service-based business logic
- Reusable validation layer
- Centralized constants
- Custom exception handling
- Easily extensible for REST APIs and databases

---

# 🔮 Future Enhancements

- REST API using Express.js
- PostgreSQL or MongoDB integration
- JWT Authentication
- Docker support
- Swagger/OpenAPI documentation
- Role-Based Access Control (RBAC)
- Transaction history APIs
- CI/CD pipeline
- Persistent database storage
- Logging & Monitoring

---

# 👤 Author

**Aashi Garg**

Backend Engineering Assignment for **Faym**
<img width="489" height="896" alt="activity uml" src="https://github.com/user-attachments/assets/3dbafab7-107d-45b1-a415-f89cb7fee286" />
<img width="545" height="648" alt="sequence_uml" src="https://github.com/user-attachments/assets/599e70d8-8d7d-43ce-8117-f81a7389cab8" />
<img width="453" height="896" alt="uml diagram" src="https://github.com/user-attachments/assets/08e9af1d-7348-4fb2-8235-01795cf97f90" />

