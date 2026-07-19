class InsufficientBalanceError extends Error {
  constructor() {
    super("Insufficient balance for withdrawal.");
    this.name = "InsufficientBalanceError";
  }
}

module.exports = InsufficientBalanceError;