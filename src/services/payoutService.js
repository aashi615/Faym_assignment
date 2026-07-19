const { STATUS, ADVANCE_PERCENTAGE } = require("../constants");

const Validator = require("../utils/validator");
const Logger = require("../utils/logger");

const UserNotFoundError = require("../errors/UserNotFoundError");
const SaleNotFoundError = require("../errors/SaleNotFoundError");

class PayoutService {
  constructor(database) {
    this.database = database;
  }

  calculatePendingEarnings(userId) {
    const user = this.database.getUserById(userId);

    if (!user) {
      throw new UserNotFoundError(userId);
    }

    const pendingSales = this.database.getPendingSales(userId);

    return pendingSales.reduce((total, sale) => total + sale.earning, 0);
  }

  calculateAdvance(userId) {
    const pendingAmount = this.calculatePendingEarnings(userId);

    return Number((pendingAmount * ADVANCE_PERCENTAGE).toFixed(2));
  }

  distributeAdvance(userId) {
    const pendingSales = this.database.getPendingSales(userId);

    if (pendingSales.length === 0) {
      Logger.warning("No pending sales found.");
      return;
    }

    pendingSales.forEach((sale) => {
      const advance = Number(
        (sale.earning * ADVANCE_PERCENTAGE).toFixed(2)
      );

      sale.setAdvance(advance);
    });

    Logger.success("Advance distributed successfully.");
  }

  updateSaleStatus(saleId, status) {
    Validator.validateSaleStatus(status);

    const sale = this.database.getSaleById(saleId);

    if (!sale) {
      throw new SaleNotFoundError(saleId);
    }

    sale.setStatus(status);

    Logger.info(`Sale ${saleId} updated to ${status}`);
  }

  reconcileSales(userId) {
    const sales = this.database.getSalesByUser(userId);

    sales.forEach((sale) => {
      switch (sale.status) {
        case STATUS.APPROVED:
          sale.setFinalAdjustment(
            Number((sale.earning - sale.advancePaid).toFixed(2))
          );
          break;

        case STATUS.REJECTED:
          sale.setFinalAdjustment(
            Number((-sale.advancePaid).toFixed(2))
          );
          break;

        default:
          sale.setFinalAdjustment(0);
      }
    });

    Logger.success("Sales reconciled successfully.");
  }

  calculateFinalPayout(userId) {
    const sales = this.database.getSalesByUser(userId);

    return Number(
      sales
        .reduce((total, sale) => total + sale.finalAdjustment, 0)
        .toFixed(2)
    );
  }

  creditWallet(userId) {
    const user = this.database.getUserById(userId);

    if (!user) {
      throw new UserNotFoundError(userId);
    }

    const payout = this.calculateFinalPayout(userId);

    if (payout > 0) {
      user.credit(payout);
    }

    Logger.success(`₹${payout} credited to ${user.name}`);

    return payout;
  }

  process(userId) {
    Logger.info("Starting Advance Payout Process...");

    const pending = this.calculatePendingEarnings(userId);
    Logger.info(`Pending Earnings : ₹${pending}`);

    const advance = this.calculateAdvance(userId);
    Logger.info(`Advance Eligible : ₹${advance}`);

    this.distributeAdvance(userId);

    Logger.success("Advance payout process completed.");
  }

  printSales(userId) {
    const sales = this.database.getSalesByUser(userId);

    console.table(
      sales.map((sale) => ({
        ID: sale.id,
        Brand: sale.brand,
        Status: sale.status,
        Earning: sale.earning,
        Advance: sale.advancePaid,
        Adjustment: sale.finalAdjustment,
      }))
    );
  }
}

module.exports = PayoutService;