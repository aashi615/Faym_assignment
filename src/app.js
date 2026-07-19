require("dotenv").config();

const Database = require("./storage/Database");

const User = require("./models/User");
const Sale = require("./models/Sale");

const PayoutService = require("./services/PayoutService");
const WithdrawalService = require("./services/WithdrawalService");

const { STATUS } = require("./constants");

const Logger = require("./utils/logger");
// -------------------------------
// Create Database Instance
// -------------------------------

const database = new Database();

// -------------------------------
// Seed Users
// -------------------------------

database.addUser(new User(1, "Aashi"));
database.addUser(new User(2, "Rahul"));

// -------------------------------
// Seed Sales
// -------------------------------

database.addSale(
  new Sale(
    1,
    1,
    "Nike",
    100,
    STATUS.PENDING
  )
);

database.addSale(
  new Sale(
    2,
    1,
    "Puma",
    200,
    STATUS.PENDING
  )
);

database.addSale(
  new Sale(
    3,
    1,
    "Adidas",
    150,
    STATUS.PENDING
  )
);

database.addSale(
  new Sale(
    4,
    2,
    "Zara",
    300,
    STATUS.PENDING
  )
);

// -------------------------------
// Dependency Injection
// -------------------------------

const payoutService =
  new PayoutService(database);

const withdrawalService =
  new WithdrawalService(database);

// ======================================================
// QUESTION 1
// ======================================================

Logger.info("=================================");
Logger.info("QUESTION 1 : ADVANCE PAYOUT");
Logger.info("=================================");

const pending =
  payoutService.calculatePendingEarnings(1);

console.log(
  "\nPending Earnings : ₹",
  pending
);

const advance =
  payoutService.calculateAdvance(1);

console.log(
  "Advance Eligible : ₹",
  advance
);

payoutService.distributeAdvance(1);

console.log("\nSales After Advance:");

payoutService.printSales(1);

// -------------------------------
// Brand Review
// -------------------------------

Logger.info("\nUpdating Sale Status...");

payoutService.updateSaleStatus(
  1,
  STATUS.APPROVED
);

payoutService.updateSaleStatus(
  2,
  STATUS.REJECTED
);

payoutService.updateSaleStatus(
  3,
  STATUS.APPROVED
);

// -------------------------------
// Reconciliation
// -------------------------------

Logger.info("\nReconciling Sales...");

payoutService.reconcileSales(1);

console.log("\nSales After Reconciliation");

payoutService.printSales(1);

// -------------------------------
// Final Wallet Credit
// -------------------------------

const credited =
  payoutService.creditWallet(1);

console.log(
  "\nWallet Credited : ₹",
  credited
);

const user =
  database.getUserById(1);

console.log(
  "Current Wallet Balance : ₹",
  user.getBalance()
);

// ======================================================
// QUESTION 2
// ======================================================

Logger.info("\n=================================");
Logger.info("QUESTION 2 : WITHDRAWAL");
Logger.info("=================================");

// -------------------------------
// Create Withdrawal
// -------------------------------

const withdrawal =
  withdrawalService.createWithdrawal(
    1,
    100
  );

console.log(
  "\nWallet After Withdrawal : ₹",
  user.getBalance()
);

withdrawalService.printWithdrawals(1);

// -------------------------------
// Fail Withdrawal
// -------------------------------

Logger.info("\nWithdrawal Failed");

withdrawalService.failWithdrawal(
  withdrawal.id
);

console.log(
  "\nWallet After Refund : ₹",
  user.getBalance()
);

withdrawalService.printWithdrawals(1);

// -------------------------------
// Retry Withdrawal
// -------------------------------

Logger.info("\nRetry Withdrawal");

withdrawalService.retryWithdrawal(
  withdrawal.id
);

withdrawalService.completeWithdrawal(
  withdrawal.id
);

console.log(
  "\nWallet After Success : ₹",
  user.getBalance()
);

withdrawalService.printWithdrawals(1);

// ======================================================
// FINAL DATABASE
// ======================================================

Logger.info("\n=================================");
Logger.info("FINAL DATABASE STATE");
Logger.info("=================================");

console.log("\nUsers");

console.table(database.users);

console.log("\nSales");

console.table(database.sales);

console.log("\nWithdrawals");

console.table(database.withdrawals);