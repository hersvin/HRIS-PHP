const sequelize = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const CompanyCode = sequelize.define("companycodes", {
  companycode_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  companycode_name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "companycode_name",
  },
});

module.exports = CompanyCode;
