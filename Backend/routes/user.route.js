const router = require("express").Router();
const session = require("express-session");
const { where } = require("sequelize");

require("dotenv").config()

//User Model
const User = require("../db/models/user.model");
const Auth = require("../middleware/auth.middleware");
const { isAuth } = require("../middleware/route-protect");

// const jwt = require("jsonwebtoken")

//Change Password
router.route("/updatePass").put(async (req, res) => {
  const { newPass, email } = req.body;

  // const userId =
  //   req.session.userId === undefined ? req.body.userId : req.session.userId;
  // console.log("Session Id (updatePass): " + userId);

  if (email !== undefined || email !== null) {
    await User.update(
      {
        password: newPass,
      },
      {
        where: {
          // id: req.body.userId
          email: email,
        },
      }
    )
      .then((result) => {
        console.log(Number(result));
        if (Number(result) === 1) {
          res.status(200).json({ succeed: true }); //if succeed
        } else {
          res.status(200).json({ succeed: false }); //if failed
        }
      })
      .catch((err) => {
        console.error(err);
        res.status(401).json({ errorMessage: err });
      });
  } else {
    res.status(401).json({
      message: "undefined email",
      succeed: false,
    });
  }
});

//READ:
// router.route("/login").post(async (req, res) => {
//   console.log(req.sessionID)
//  // undefined/empty
//   const { username, password } = req.body;
//   console.log("body: ", req.body)
//   // res.json(username)

//   await User.findOne({
//     attributes: ["username", "password", "id"],
//     where: {
//       username: username,
//       password: password,
//     },
//   })
//     .then((user) => {
//       console.log("user: " , user);
//       if (user) {
//         // req.session.id = user.id
//         // req.session.user = user.username
//         // const token = await jwt.sign({user: user}, )
//         res.status(200).json({ success: true, data: user, sessionId : req.session.id });
//       } else {
//         res.status(400).json({ success: false });
//       }
//     })
//     .catch((error) => {
//       console.error(error);
//       res.status(500).json({ success: false, error: "Internal server error" });
//     });
// });

router.route("/login").post(async (req, res) => {
    const { username, password } = req.body;

    try{
      const user = await User.findOne({
        where : {
          username : username,
          // password : await bcrypt(password, 10)
          password: password
        }
      });

      if (user) {
        const token = await jwt.sign({username : username}, "secret")
        return res.status(200).json({token})
      }else{
        return res.status(404).json({message: 'incorrect credentials'})
      }
    }catch (e) {
      console.error(e)
      return res.status(500).json({ error : "Internal server error"})
    }
})

//authenticate user:
router.route("/auth").get(async (req, res) => {
  const { username, password } = req.body;
    await User.findOne({
      where: {
        username: username,
        password: password
      }
    }).then((user) => {
      // console.log(user);
      req.session.user = user;
      console.log("session created: ", req.session.user);
      user_session = req.session.user;
      return res.status(200).json({user_session});
    }).catch((err) => {
      console.error('Error', err)
      return res.status(500);
    });
  });

//logout:
router.route("/logout", Auth).post(async (req, res) => {
  req.session.destroy((e) => {
    if (e) {
      console.error(e);
      res.status(500).send("Logout error");
    } else {
      res.status(200).send("Logout success");
    }
  });
});


router.route("/checkUser", Auth).get(async (req, res) => {
  try{
    if(req.session && req.session.user){
      const user = req.session.user;
      console.log(user);
      return res.json({
        isAuth : true,
        user: req.session.user,
      });
    }
    else{
      return res.json({isAuth: false});
    }
  }
  catch{
    return res.status(500).json(null);
  }
});

module.exports = router;
