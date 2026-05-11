const express = require("express");

//auth middleware
Auth = (req, res, next) => {
  if(req.session.user){
     return next();
  }
  else{
    res.status(403).send('not authenticated');
  }
};

module.exports = Auth;
