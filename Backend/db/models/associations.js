const Department = require("./department.model");
const Employee = require("./employee.model");
const Branch = require("./branch.model");
const Position = require("./position.model");
const Classification = require("./classification.model");
const CompanyCode = require("./company-code.model");
// 1: Department -> m: Employee
Department.hasMany(Employee, { foreignKey : "col_dept", onDelete : "RESTRICT"});
Employee.belongsTo(Department, { foreignKey: "col_dept", onDelete : "RESTRICT"});

// 1: Branch -> m: Employee
Branch.hasMany(Employee, { foreignKey : "col_branch", onDelete : "RESTRICT"});
Employee.belongsTo(Branch, { foreignKey: "col_branch", onDelete : "RESTRICT"});

// 1: Position -> m: Employee
Position.hasMany(Employee, { foreignKey : "col_position", onDelete : "RESTRICT"}) ;
Employee.belongsTo(Position, { foreignKey: "col_position", onDelete : "RESTRICT"});

// 1 : Classification -> m : Employee
Classification.hasMany(Employee, { foreignKey : "col_classification", onDelete : "RESTRICT"});
Employee.belongsTo(Classification, { foreignKey : "col_classification", onDelete : "RESTRICT"})

CompanyCode.hasMany(Employee, { foreignKey : "col_code", onDelete : "RESTRICT"});
Employee.belongsTo(CompanyCode, { foreignKey : "col_code" , onDelete : "RESTRICT"});

// 1 branch, many department
// Branch.hasMany(Department, { foreignKey : "col_branch", onDelete : "RESTRICT"})
// Department.belongsTo(Branch, { foreignKey : "col_branch", onDelete : "RESTRICT"})

//1 branch, many position
// Branch.hasMany(Position, { foreignKey: "col_branch", onDelete : "RESTRICT"})
// Position.belongsTo(Branch, { foreignKey : "col_branch", onDelete : "RESTRICT"})

// 1 department, many position
// Department.hasMany(Position, {foreignKey : "col_dept", onDelete : "RESTRICT"})
// Position.belongsTo(Department, { foreignKey : "col_dept", onDelete : "RESTRICT"})

module.exports = {
  Employee,
  Branch,
  Department,
  Position,
  Classification,
  CompanyCode,
};
