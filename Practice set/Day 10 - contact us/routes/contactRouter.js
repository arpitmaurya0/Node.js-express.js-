//external module
const express = require('express');

//core module
const path = require('path');

const rootDir = require('../Utils/pathUtils');

const contactRouter = express.Router();

contactRouter.get("/contact-us",(req,res,next)=>{
  res.sendFile(path.join(rootDir,'views','contact-us.html'));
});

contactRouter.post("/contact-us",(req,res,next)=>{
  res.sendFile(path.join(rootDir,'views','contact-success.html'));
});


module.exports = contactRouter;