const Withdrawal = require("../models/Withdrawal");

const { WITHDRAWAL_STATUS } = require("../constants");

const Validator = require("../utils/validator");
const Logger = require("../utils/logger");

const UserNotFoundError = require("../errors/UserNotFoundError");
const WithdrawalNotFoundError = require("../errors/WithdrawalNotFoundError");

class WithdrawalService {
  constructor(database) {
    this.database = database;
  }

  createWithdrawal(userId, amount) {
    Validator.validateAmount(amount);

    const user = this.database.getUserById(userId);

    if (!user) {
      throw new UserNotFoundError(userId);
    }

    user.debit(amount);

    const withdrawal = new Withdrawal(
      this.database.withdrawals.length + 1,
      userId,
      amount,
      WITHDRAWAL_STATUS.PROCESSING
    );

    this.database.addWithdrawal(withdrawal);

    Logger.success(
      `Withdrawal #${withdrawal.id} created for ₹${amount}`
    );

    return withdrawal;
  }

  completeWithdrawal(withdrawalId) {
    const withdrawal = this.database.getWithdrawalById(withdrawalId);

    if (!withdrawal) {
      throw new WithdrawalNotFoundError(withdrawalId);
    }

    withdrawal.updateStatus(WITHDRAWAL_STATUS.SUCCESS);

    Logger.success(
      `Withdrawal #${withdrawal.id} completed successfully.`
    );

    return withdrawal;
  }

  failWithdrawal(withdrawalId) {
    const withdrawal = this.database.getWithdrawalById(withdrawalId);

    if (!withdrawal) {
      throw new WithdrawalNotFoundError(withdrawalId);
    }

    const user = this.database.getUserById(withdrawal.userId);

    if (!user) {
      throw new UserNotFoundError(withdrawal.userId);
    }

    withdrawal.updateStatus(WITHDRAWAL_STATUS.FAILED);

    user.restore(withdrawal.amount);

    Logger.warning(
      `Withdrawal #${withdrawal.id} failed. ₹${withdrawal.amount} restored to wallet.`
    );

    return withdrawal;
  }

  retryWithdrawal(withdrawalId) {
    const withdrawal = this.database.getWithdrawalById(withdrawalId);

    if (!withdrawal) {
      throw new WithdrawalNotFoundError(withdrawalId);
    }

    const user = this.database.getUserById(withdrawal.userId);

    if (!user) {
      throw new UserNotFoundError(withdrawal.userId);
    }

    if (withdrawal.status !== WITHDRAWAL_STATUS.FAILED) {
      throw new Error(
        "Only failed withdrawals can be retried."
      );
    }

    user.debit(withdrawal.amount);

    withdrawal.updateStatus(WITHDRAWAL_STATUS.PROCESSING);

    Logger.info(
      `Retry initiated for Withdrawal #${withdrawal.id}`
    );

    return withdrawal;
  }

  cancelWithdrawal(withdrawalId) {
    const withdrawal = this.database.getWithdrawalById(withdrawalId);

    if (!withdrawal) {
      throw new WithdrawalNotFoundError(withdrawalId);
    }

    if (withdrawal.status !== WITHDRAWAL_STATUS.PROCESSING) {
      throw new Error(
        "Only processing withdrawals can be cancelled."
      );
    }

    const user = this.database.getUserById(withdrawal.userId);

    if (!user) {
      throw new UserNotFoundError(withdrawal.userId);
    }

    withdrawal.updateStatus(WITHDRAWAL_STATUS.CANCELLED);

    user.restore(withdrawal.amount);

    Logger.warning(
      `Withdrawal #${withdrawal.id} cancelled. ₹${withdrawal.amount} refunded.`
    );

    return withdrawal;
  }

  getWithdrawal(withdrawalId) {
    const withdrawal = this.database.getWithdrawalById(withdrawalId);

    if (!withdrawal) {
      throw new WithdrawalNotFoundError(withdrawalId);
    }

    return withdrawal;
  }

  printWithdrawals(userId) {
    console.table(
      this.database.getWithdrawalsByUser(userId).map((withdrawal) => ({
        ID: withdrawal.id,
        Amount: withdrawal.amount,
        Status: withdrawal.status,
      }))
    );
  }
}

module.exports = WithdrawalService;