const sequelize = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");
const bcrypt = require("bcrypt");
const Branch = require("./branch.model");

const User = sequelize.define("user", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "username",
    validate: {
      is: ["^[a-z]+$", "i"],
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "password",
    validate: {
      isNumeric: true,
      isInt: true,
    },
  },
  firstname: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastname: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  middlename: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

Branch.hasMany(User);
User.hasOne(Branch, { foreignKey: "branchId" });

module.exports = User;
