//core module
const path = require('path')

//external module
const express = require('express');
const hostRouter = express.Router();
// const bodyParser = require('body-parser');

//local module
const rootDir = require('../Utils/pathUtils')

hostRouter.get("/add-home",(req,res,next)=>{
  res.render('addHome',{pageTitle: 'Add home to airbnb'});
});
//It is also a middleware
// hostRouter.use(bodyParser.urlencoded());

const registeredHomes = [];

hostRouter.post("/add-home",(req,res,next)=>{
  console.log("registered home for",req.body);
  registeredHomes.push({houseName: req.body.houseName});
  res.render('homeAdded',{pageTitle: 'Home Added'});
});

exports.hostRouter = hostRouter;
exports.registeredHomes = registeredHomes;