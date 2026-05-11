const router = require("express").Router();
const Classification = require("../db/models/classification.model");
const Employee = require("../db/models/employee.model");
const sequelize = require("../db/config/sequelize.config");

//READ
router.route("/").get(async (req, res) => {
  await Classification.findAll({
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
      required: false,
      attributes: [],
    },
    group: ["col_id"],
  })
    .then((classification) => {
      console.log(classification);
      if (classification) {
        return res.status(200).json({ success: true, classification });
      } else {
        return res
          .status(404)
          .json({ success: false, message: "No Classifications Found" });
      }
    })
    .catch((err) => {
      console.error(err);
      return res
        .status(500)
        .json({ success: false, error: "Internal server error" });
    });
});

//view users:
router.route("/users/:id").get(async (req, res) => {
  const classId = req.params.id;

  await Classification.findOne({
    include: {
      model: Employee,
      as: "employees",
      required: true,
    },
    where: {
      col_id: classId,
    },
  })
    .then((result) => {
      // console.log(result.length);
      if (result) {
        res.status(200).json({ success: true, result });
      } else {
        res
          .status(404)
          .json({ success: false, message: "No results found..." });
      }
    })
    .catch((error) => {
      console.error(error);
      res.status(500).json({ error: "internal server error" });
    });
});

// ADD classification
router.route("/add").post(async (req, res) => {
  const { classification } = req.body;

  console.log(classification);

  if (!classification) {
    return res.status(400).json({ error: "Classification Name is required" });
  }

  await Classification.create({
    col_classificationName: classification,
  })
    .then((classification) => {
      return res.status(200).json({ success: true, classification });
    })
    .catch((err) => {
      console.error(err);
      return res
        .status(500)
        .json({ success: false, error: "Internal server error" });
    });
});

//Update classification
router.route("/update/:id").put(async (req, res) => {
  const classId = req.params.id;
  const { newClassificationName } = req.body;
  await Classification.update(
    {
      col_classificationName: newClassificationName,
    },
    {
      where: { col_id: classId },
      returning: true,
    }
  )
    .then(([updated, updatedCount]) => {
      console.log("updated: ", updated); //undefined
      if (updatedCount > 0) {
        return res.status(200).json({ success: true, affected: updatedCount });
      } else {
        return res
          .status(404)
          .json({ success: false, message: "Can't update" });
      }
    })
    .catch((err) => {
      console.error(err);
      return res
        .status(500)
        .json({ success: false, error: `Internal server error` });
    });
});

//Delete
router.route("/delete/:id").delete(async (req, res) => {
  const classId = req.params.id;
  await Classification.destroy({
    where: {
      col_id: classId,
    },
  })
    .then((result) => {
      if (result) {
        return res.status(200).json({ success: true, result });
      } else {
        return res
          .status(404)
          .json({ success: false, message: "Unable to delete" });
      }
    })
    .catch((err) => {
      console.error(err);
      return res
        .status(500)
        .json({ success: false, error: "Internal server error.." });
    });
});

module.exports = router;
