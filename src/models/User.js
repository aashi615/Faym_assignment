const InsufficientBalanceError = require("../errors/InsufficientBalanceError");

class User {
  constructor(id, name) {
    if (!id) {
      throw new Error("User ID is required.");
    }

    if (!name || typeof name !== "string") {
      throw new Error("Valid user name is required.");
    }

    this.id = id;
    this.name = name;
    this.withdrawableBalance = 0;
  }

  credit(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Credit amount must be greater than 0.");
    }

    this.withdrawableBalance += amount;
  }

  debit(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Debit amount must be greater than 0.");
    }

    if (amount > this.withdrawableBalance) {
      throw new InsufficientBalanceError();
    }

    this.withdrawableBalance -= amount;
  }

  restore(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Restore amount must be greater than 0.");
    }

    this.withdrawableBalance += amount;
  }

  getBalance() {
    return this.withdrawableBalance;
  }
}

module.exports = User;