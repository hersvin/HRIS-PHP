const express = require("express");

//auth middleware
Auth = (req, res, next) => {
  if (req.session.views) {
    res.write(req.session.cookie.MaxAge / 1000);
    return next();
  } else {
    res.status(404).json({ error: "You are not authenticated" });
  }
};

module.exports = Auth;
