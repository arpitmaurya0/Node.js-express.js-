const path = require('path');
const express = require('express');

const rootDir = require('./Utils/pathUtils');
const homeRouter = require('./routes/homeRouter');
const contactRouter = require('./routes/contactRouter');

const app = express();

app.use(express.urlencoded());
app.use(homeRouter);
app.use(contactRouter);

app.use((req,res,next)=>{
  res.sendFile(path.join(rootDir,'views','404.html'));
})


const PORT = 3000;
app.listen(PORT,()=>{
  console.log(`Server is running on http://localhost:${PORT}`);
});

