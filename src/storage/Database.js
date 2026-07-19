class Database {
  constructor() {
    this.users = [];
    this.sales = [];
    this.withdrawals = [];
  }

  // ---------- User Methods ----------

  addUser(user) {
    this.users.push(user);
  }

  getUserById(userId) {
    return this.users.find((user) => user.id === userId);
  }

  getAllUsers() {
    return this.users;
  }

  // ---------- Sale Methods ----------

  addSale(sale) {
    this.sales.push(sale);
  }

  getSaleById(saleId) {
    return this.sales.find((sale) => sale.id === saleId);
  }

  getSalesByUser(userId) {
    return this.sales.filter((sale) => sale.userId === userId);
  }

  getPendingSales(userId) {
    return this.sales.filter(
      (sale) =>
        sale.userId === userId &&
        sale.status === "PENDING"
    );
  }

  getApprovedSales(userId) {
    return this.sales.filter(
      (sale) =>
        sale.userId === userId &&
        sale.status === "APPROVED"
    );
  }

  getRejectedSales(userId) {
    return this.sales.filter(
      (sale) =>
        sale.userId === userId &&
        sale.status === "REJECTED"
    );
  }

  // ---------- Withdrawal Methods ----------

  addWithdrawal(withdrawal) {
    this.withdrawals.push(withdrawal);
  }

  getWithdrawalById(id) {
    return this.withdrawals.find(
      (withdrawal) => withdrawal.id === id
    );
  }

  getWithdrawalsByUser(userId) {
    return this.withdrawals.filter(
      (withdrawal) => withdrawal.userId === userId
    );
  }
}

module.exports = Database;