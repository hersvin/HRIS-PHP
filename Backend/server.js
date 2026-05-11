const express = require("express");
const cors = require("cors");
const mysql = require("mysql");
const app = express();

const port = 8081;

// const random = require('./middleware/random')

//session for login
const session = require("express-session");

app.use(
  session({
    secret: "secret",
    resave: true,
    saveUninitialized: true,
    cookie: {
      maxAge: 60000,
    },
  })
);

app.use(cors());
app.use(express.json()); // Add this line to parse incoming JSON data

//Routes:
const userRoute = require("./routes/user.route");
const branchRoute = require("./routes/branch.route");
const departmentRoute = require("./routes/department.route");
const positionsRoute = require("./routes/position.route");
const mailHandlerRoute = require("./routes/mailsender.route");
const classificationRoute = require("./routes/classification.route");
const companyCodeRoute = require("./routes/company-code.route");

//middleware
const Auth = require("./middleware/auth.middleware");

// module.exports = Auth

app.use("/user", userRoute);
app.use("/branch", Auth, branchRoute);
app.use("/department", Auth, departmentRoute);
app.use("/position", positionsRoute);
app.use("/mail", mailHandlerRoute);
app.use("/classification", classificationRoute);
app.use("/companycodes", companyCodeRoute);

app.listen(port, () => {
  console.log(`listening to port ${port}`);
});
