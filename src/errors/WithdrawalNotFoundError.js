class WithdrawalNotFoundError extends Error {
  constructor(withdrawalId) {
    super(`Withdrawal with ID ${withdrawalId} not found.`);
    this.name = "WithdrawalNotFoundError";
  }
}

module.exports = WithdrawalNotFoundError;