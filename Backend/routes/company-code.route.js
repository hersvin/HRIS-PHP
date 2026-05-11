const router = require("express").Router();
const CompanyCode = require("../db/models/company-code.model"); // Assuming you have a company code model
// const Employee = require("../db/models/employee.model");
const { Employee, Classification } = require("../db/models/associations");
const sequelize = require("../db/config/sequelize.config");

// READ all company codes
router.route("/").get(async (req, res) => {
  try {
    const companycode = await CompanyCode.findAll({
      attributes: {
        include: [
          [
            sequelize.fn("COUNT", sequelize.col("employees.col_id")),
            "designation",
          ],
        ],
      },
      include: {
        model: Employee,
        as: "employees",
        attributes: [
          [sequelize.literal('col_id'), 'emp_id'],
          [sequelize.literal('col_code'), 'company_code'],
          [
            sequelize.fn("CONCAT",
            sequelize.col('col_Fname'), " ",
            sequelize.col('col_Mname'), " ",
            sequelize.col('col_Lname')
            ),
            'fullname'
          ],
      ],
      },
      group: ["col_id", "companycode_name"],
    });
    // console.log(companycode);
    if (companycode && companycode.length > 0) {
      res.status(200).json({ success: true, companycode });
    } else {
      res
        .status(404)
        .json({ success: false, message: "No Company Code found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// ADD a new company code
router.route("/add").post(async (req, res) => {
  const { companyCodeName } = req.body;

  if (!companyCodeName) {
    return res.status(400).json({ error: "Company Code name is required" });
  }

  // try {
  //   const companycode = await CompanyCode.create({
  //     companycode_name: companyCodeName,
  //   });
  //   return res.status(200).json({ success: true, companycode });
  // } catch (err) {
  //   console.error(err);
  //   return res
  //     .status(500)
  //     .json({ success: false, error: "Internal server error" });
  // }
      await CompanyCode.create({
        companycode_name : companyCodeName
      }).then((result) => {
        console.log(result);
        if(result) {
          return res.status(200).json({success: true, result});
        }else{
          return res.status(400).json({success : false})
        }
      }).catch((e) => {
        console.error(e);
        return res.status(500).json({success : false, errorMessage : 'internal server error'});
      });

});

// UPDATE a company code
router.route("/update/:codeName").put(async (req, res) => {
  const companyCode = req.params.codeName;
  const { newCompanyCodeName } = req.body;

  await CompanyCode.update(
    {
      companycode_name : newCompanyCodeName,
    },
    {
      where : { companycode_name : companyCode }
    }
  ).then((result) => {
    if(result) {
      return res.status(200).json({success: true, result});
    }else{
      return res.status(404).json({success: false});
    }
  }).catch((e) => {
    // console.error("errorNo: ", e.errno);
    // if(e.errno === 1451){
    //   return res.status(400).send('You cannot delete a branch with employees');
    // }

    return res.status(500).json({success: false, errorMessage : 'Internal server error', error: e});
  });
});


//   try {
//     const [updatedCount] = await CompanyCode.update(
//       {
//         companycode_name: newCompanyCodeName,
//       },
//       {
//         where: { companycode_name: companyCode },
//       }
//     );

//     if (updatedCount > 0) {
//       return res.status(200).json({ success: true, affected: updatedCount });
//     } else {
//       return res.status(404).json({ success: false, message: "Can't update" });
//     }
//   } catch (error) {
//     console.error(error);
//     return res
//       .status(500)
//       .json({ success: false, error: "Internal server error" });
//   }
// });

// DELETE a company code
router.route("/delete/:id").delete(async (req, res) => {
  const companyId = req.params.id;

  try {
    const result = await CompanyCode.destroy({
      where: {
        companycode_id: companyId,
      },
    });

    if (result) {
      return res.status(200).json({ success: true, result });
    } else {
      return res
        .status(404)
        .json({ success: false, message: "Unable to delete" });
    }
  } catch (error) {
    console.error("error no: ", error.original.errno);

    if(error.original.errno && error.original.errno === 1451){
      return res.status(500).send("Can't delete a company code with an employee");
    }

    return res
      .status(501)
      .json({ success: false, errorMessage: "Internal server error", error: error});
  }
});

module.exports = router;
