class SaleNotFoundError extends Error {
  constructor(saleId) {
    super(`Sale with ID ${saleId} not found.`);
    this.name = "SaleNotFoundError";
  }
}

module.exports = SaleNotFoundError;