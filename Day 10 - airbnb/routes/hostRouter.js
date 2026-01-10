//core module
const path = require('path')

//external module
const express = require('express');
const hostRouter = express.Router();
const bodyParser = require('body-parser');

//local module
const rootDir = require('../Utils/pathUtils')

hostRouter.get("/add-home",(req,res,next)=>{
  res.sendFile(path.join(rootDir, 'views', 'addHome.html'));
});
//It is also a middleware
hostRouter.use(bodyParser.urlencoded());

hostRouter.post("/add-home",(req,res,next)=>{
  console.log(req.body);
  res.sendFile(path.join(rootDir, 'views','homeAdded.html'));
});

module.exports = hostRouter;