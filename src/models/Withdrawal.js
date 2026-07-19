class Withdrawal {
  constructor(id, userId, amount, status) {
    this.id = id;
    this.userId = userId;
    this.amount = amount;
    this.status = status;
  }

  updateStatus(status) {
    this.status = status;
  }
}

module.exports = Withdrawal;