//core odule
const path = require('path');
// external module
const express = require('express');

//local module
const {hostRouter} = require('./routes/hostRouter');
const userRouter = require('./routes/userRouter');
const rootDir = require('./Utils/pathUtils')

//call express
const app = express();

app.set('view engine','ejs');
app.set('views','views'); // first views name is folder name which contains .html files

app.use(express.urlencoded());
app.use(userRouter);
app.use("/host",hostRouter);

app.use(express.static(path.join(rootDir,'public')));

app.use((req,res,next)=>{
  res.status(404).render('404',{pageTitle: 'page Not found'});
})

const PORT = 3000;
app.listen(PORT, ()=>{
  console.log(`server is running on http://localhost:${PORT}`);
})