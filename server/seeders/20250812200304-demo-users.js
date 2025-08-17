'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('users', [
      { name: 'John Doe', username: 'johndoe', email: 'john@example.com', password: 'password123', confirmPassword: 'password123' },
      { name: 'Jane Smith', username: 'janesmith', email: 'jane@example.com', password: 'password123', confirmPassword: 'password123' },
      { name: 'Alice Brown', username: 'aliceb', email: 'alice@example.com', password: 'password123', confirmPassword: 'password123' },
      { name: 'Bob White', username: 'bobw', email: 'bob@example.com', password: 'password123', confirmPassword: 'password123' },
      { name: 'Charlie Black', username: 'charlieb', email: 'charlie@example.com', password: 'password123', confirmPassword: 'password123' },
      { name: 'David Green', username: 'davidg', email: 'david@example.com', password: 'password123', confirmPassword: 'password123' },
      { name: 'Eve Adams', username: 'evea', email: 'eve@example.com', password: 'password123', confirmPassword: 'password123' },
      { name: 'Frank Harris', username: 'frankh', email: 'frank@example.com', password: 'password123', confirmPassword: 'password123' },
      { name: 'Grace Kelly', username: 'gracek', email: 'grace@example.com', password: 'password123', confirmPassword: 'password123' },
      { name: 'Henry Ford', username: 'henryf', email: 'henry@example.com', password: 'password123', confirmPassword: 'password123' }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
