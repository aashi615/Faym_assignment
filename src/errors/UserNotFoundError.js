class UserNotFoundError extends Error {
  constructor(userId) {
    super(`User with ID ${userId} not found.`);
    this.name = "UserNotFoundError";
  }
}

module.exports = UserNotFoundError;