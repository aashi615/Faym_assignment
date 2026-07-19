require("dotenv").config();

const STATUS = Object.freeze({
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
});

const WITHDRAWAL_STATUS = Object.freeze({
  PROCESSING: "PROCESSING",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED",
  CANCELLED: "CANCELLED",
});

const ADVANCE_PERCENTAGE =
  parseFloat(process.env.ADVANCE_PERCENTAGE) || 0.3;

module.exports = {
  STATUS,
  WITHDRAWAL_STATUS,
  ADVANCE_PERCENTAGE,
};