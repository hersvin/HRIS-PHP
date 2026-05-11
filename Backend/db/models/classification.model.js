const sequelize = require("../config/sequelize.config");
const { DataTypes } = require("sequelize");

const Classification = sequelize.define("classifications", {
  col_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  col_classificationName: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: "classification_name",
  },
});

module.exports = Classification;
