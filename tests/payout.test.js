const assert = require("assert");

const Database = require("../src/storage/Database");

const User = require("../src/models/User");
const Sale = require("../src/models/Sale");

const PayoutService = require("../src/services/PayoutService");
const WithdrawalService = require("../src/services/WithdrawalService");

const {
  STATUS,
  WITHDRAWAL_STATUS,
  ADVANCE_PERCENTAGE,
} = require("../src/constants");

console.log("\n==============================");
console.log("Running Advance Payout Tests");
console.log("==============================\n");

// -------------------------------
// Setup
// -------------------------------

const database = new Database();

database.addUser(new User(1, "Test User"));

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

const payoutService = new PayoutService(database);
const withdrawalService = new WithdrawalService(database);

// =====================================================
// Test 1
// =====================================================

const pending =
  payoutService.calculatePendingEarnings(1);

assert.strictEqual(
  pending,
  300,
  "Pending earnings should be 300"
);

console.log("✔ Pending Earnings Test Passed");

// =====================================================
// Test 2
// =====================================================

const advance =
  payoutService.calculateAdvance(1);

assert.strictEqual(
  advance,
  Number((300 * ADVANCE_PERCENTAGE).toFixed(2))
);

console.log("✔ Advance Calculation Passed");

// =====================================================
// Test 3
// =====================================================

payoutService.distributeAdvance(1);

const sale =
  database.getSaleById(1);

assert.strictEqual(
  sale.advancePaid,
  Number((100 * ADVANCE_PERCENTAGE).toFixed(2))
);

console.log("✔ Advance Distribution Passed");

// =====================================================
// Test 4
// =====================================================

payoutService.updateSaleStatus(
  1,
  STATUS.APPROVED
);

assert.strictEqual(
  sale.status,
  STATUS.APPROVED
);

console.log("✔ Sale Status Update Passed");

// =====================================================
// Test 5
// =====================================================

payoutService.reconcileSales(1);

assert.strictEqual(
  sale.finalAdjustment,
  Number(
    (
      100 -
      100 * ADVANCE_PERCENTAGE
    ).toFixed(2)
  )
);

console.log("✔ Reconciliation Passed");

// =====================================================
// Test 6
// =====================================================

const credited =
  payoutService.creditWallet(1);

assert.ok(
  credited > 0,
  "Wallet should receive payout"
);

console.log("✔ Wallet Credit Passed");

// =====================================================
// Test 7
// =====================================================

const withdrawal =
  withdrawalService.createWithdrawal(
    1,
    20
  );

assert.strictEqual(
  withdrawal.status,
  WITHDRAWAL_STATUS.PROCESSING
);

console.log("✔ Withdrawal Creation Passed");

// =====================================================
// Test 8
// =====================================================

withdrawalService.failWithdrawal(
  withdrawal.id
);

assert.strictEqual(
  withdrawal.status,
  WITHDRAWAL_STATUS.FAILED
);

console.log("✔ Failed Withdrawal Passed");

// =====================================================
// Test 9
// =====================================================

withdrawalService.retryWithdrawal(
  withdrawal.id
);

assert.strictEqual(
  withdrawal.status,
  WITHDRAWAL_STATUS.PROCESSING
);

console.log("✔ Retry Withdrawal Passed");

// =====================================================
// Test 10
// =====================================================

withdrawalService.completeWithdrawal(
  withdrawal.id
);

assert.strictEqual(
  withdrawal.status,
  WITHDRAWAL_STATUS.SUCCESS
);

console.log("✔ Successful Withdrawal Passed");

// =====================================================
// Final
// =====================================================

console.log("\n==============================");
console.log("ALL TESTS PASSED");
console.log("==============================\n");