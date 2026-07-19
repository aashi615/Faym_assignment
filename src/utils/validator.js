const ValidationError = require("../errors/ValidationError");
const { STATUS, WITHDRAWAL_STATUS } = require("../constants");

class Validator {
  static validateUser(user) {
    if (!user) {
      throw new ValidationError("User does not exist.");
    }
  }

  static validateSale(sale) {
    if (!sale) {
      throw new ValidationError("Sale does not exist.");
    }
  }

  static validateAmount(amount) {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      throw new ValidationError(
        "Amount must be a positive number."
      );
    }
  }

  static validateSaleStatus(status) {
    if (!Object.values(STATUS).includes(status)) {
      throw new ValidationError(
        `Invalid sale status: ${status}`
      );
    }
  }

  static validateWithdrawalStatus(status) {
    if (!Object.values(WITHDRAWAL_STATUS).includes(status)) {
      throw new ValidationError(
        `Invalid withdrawal status: ${status}`
      );
    }
  }

  static validateString(value, fieldName) {
    if (
      typeof value !== "string" ||
      value.trim().length === 0
    ) {
      throw new ValidationError(
        `${fieldName} cannot be empty.`
      );
    }
  }
}

module.exports = Validator;