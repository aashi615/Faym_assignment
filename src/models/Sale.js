class Sale {
  constructor(id, userId, brand, earning, status) {
    this.id = id;
    this.userId = userId;
    this.brand = brand;
    this.earning = earning;
    this.status = status;

    this.advancePaid = 0;
    this.finalAdjustment = 0;
  }

  setStatus(status) {
    this.status = status;
  }

  setAdvance(amount) {
    this.advancePaid = amount;
  }

  setFinalAdjustment(amount) {
    this.finalAdjustment = amount;
  }
}

module.exports = Sale;