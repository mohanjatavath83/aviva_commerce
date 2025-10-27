'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
    }
  }
  User.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    email: DataTypes.STRING,
    mobileNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, 
      defaultValue: '1234567890', // ✅ used for new records (optional)
      validate: {
        len: [10, 15],
        isNumeric: true
      }
    }
  }, {
    sequelize,
    schema: 'commerce',
    modelName: 'User',
    tableName: 'users'
  });
  return User;
};