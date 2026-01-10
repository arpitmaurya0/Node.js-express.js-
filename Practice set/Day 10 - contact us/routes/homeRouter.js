// external module
const express = require('express');

//core module
const path = require('path');

//local module
const rootDir = require('../Utils/pathUtils');

const homeRouter = express.Router();

homeRouter.get("/",(req,res,next)=>{
  res.sendFile(path.join(rootDir,'views','home.html'));
});

module.exports = homeRouter;

