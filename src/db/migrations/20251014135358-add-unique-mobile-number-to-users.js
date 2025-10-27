'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // 1️⃣ Add the new column
    await queryInterface.addColumn(
      { tableName: 'users', schema: 'commerce' },
      'mobileNumber',
      {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        defaultValue: '1234567890',
      }
    );

    // 2️⃣ Update existing rows to have default mobile number if needed
    await queryInterface.sequelize.query(`
      UPDATE "commerce"."users"
      SET "mobileNumber" = '1234567890'
      WHERE "mobileNumber" IS NULL;
    `);

    // 3️⃣ Add a unique constraint (for safety)
    await queryInterface.addConstraint(
      { tableName: 'users', schema: 'commerce' },
      {
        fields: ['mobileNumber'],
        type: 'unique',
        name: 'users_mobileNumber_unique'
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      { tableName: 'users', schema: 'commerce' },
      'users_mobileNumber_unique'
    );
    await queryInterface.removeColumn(
      { tableName: 'users', schema: 'commerce' },
      'mobileNumber'
    );
  }
};
