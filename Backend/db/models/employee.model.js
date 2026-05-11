const sequelize = require('../config/sequelize.config');
const { DataTypes } = require('sequelize');

const Employee = sequelize.define('employee', {
  col_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  col_Fname: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: 'emp_fname',
  },
  col_Mname: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: 'emp_mname',
  },
  col_Lname: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: 'emp_lname',
  },
  col_dept: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: 'emp_dept',
  },
  col_branch: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: 'emp_branch',
  }
});

module.exports = Employee;
