const sequelize = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");
const User = require("./user.model");

const Branch = sequelize.define("branch", {
  branchId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  branch_name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "branch_name",
  },
  branch_address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  zip_code: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [3, 4],
      isInt: true,
    },
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isEmail: true,
    },
  },
  telephone_no: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

module.exports = Branch;
