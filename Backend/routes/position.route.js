const router = require("express").Router();
const Position = require("../db/models/position.model"); // Import the Position model
const Employee = require("../db/models/employee.model");
const sequelize = require("../db/config/sequelize.config");

// READ
router.route("/").get(async (req, res) => {
  // console.log("Auth: ", req.get('Authorization'))
  try {
    const position = await Position.findAll({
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
        attributes: [],
      },
      group: ["col_id"],
    });
    if (position && position.length > 0) {
      res.status(200).json({ success: true, position });
    } else {
      res.status(404).json({ success: false, message: "No positions found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// CREATE
router.route("/add").post(async (req, res) => {
  const { positionName } = req.body;

  if (!positionName) {
    return res.status(400).json({ error: "Position name is required" });
  }

  try {
    const position = await Position.create({ col_positionName: positionName });
    return res.status(200).json({ success: true, position });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
});

// UPDATE
router.route("/update/:id").put(async (req, res) => {
  const positionId = req.params.id;
  try {
    const [updatedCount, updatedPositions] = await Position.update(
      { col_positionName: req.body.positionName },
      { where: { col_id: positionId }, returning: true }
    );

    console.log(updatedPositions)
    if (updatedPositions > 0) {
      return res
        .status(200)
        .json({ success: true, position: updatedPositions[0] });
    } else {
      return res
        .status(404)
        .json({ success: false, message: "Position not found" });
    }
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
});

// DELETE
router.route("/delete/:id").delete(async (req, res) => {
  const positionId = req.params.id;
  try {
    const deletedCount = await Position.destroy({
      where: { col_id: positionId },
    });
    if (deletedCount > 0) {
      return res
        .status(200)
        .json({ success: true, message: "Position deleted successfully" });
    } else {
      return res
        .status(404)
        .json({ success: false, message: "Position not found" });
    }
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
});

// View Employees by position:
router.route('/view/:id').get(async (req, res) => {
    const pos_id = req.params.id
    await Position.findOne({
        where : { col_id : pos_id},
        include : {
          model : Employee,
          as : 'employees'
        }
    })
          .then((position) => {
            console.log("data: ",position)
              if(position){
                return res.status(200).json({success : true, position})
              }else{
                return res.status(404).json({success : false, message : 'no employees found'})
              }
          }).catch((err) => {
            console.error(err)
            return res.status(500).json({success : false, error: "Internal server error"})
          });
})

module.exports = router;
