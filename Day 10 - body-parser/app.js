const express = require('express');
const app = express();
const bodyParser = require('body-parser');

app.use((req,res,next)=>{
  console.log("Came in first middleware",req.url, req.method);
  next();
});

app.use((req,res,next)=>{
  console.log("came in second middleware",req.url, req.method);
  next();
});

// app.use((req,res,next)=>{
//   console.log("came in third middleware",req.url, req.method);
//   res.send("<h1>Welcome to Express js</h1>");
// });

app.get("/",(req,res,next)=>{
  console.log("handling for / GET",req.url, req.method);
  res.send("<h1>Welcome to Express js</h1>");
});

app.get("/contact-us",(req,res,next)=>{
  console.log("handling for /contact-us GET",req.url, req.method);
  res.send(`
    <h1>Please give your info</h1>
    <form action ="/contact-us", method = "POST">
    <input type = "text" placeholder = "Enter your name" name ="name" />
    <input type = "email", name = "email", placeholder = "Enter your email" />
    <input type = "submit" />
    </form>
    `);
});

app.use(bodyParser.urlencoded());

app.post("/contact-us",(req,res,next)=>{
  console.log("handling /contact-us for post",req.url, req.method, req.body);
  res.send("<h1>We will constact you shortly</h1>")
}); 


const PORT = 3000;
app.listen(PORT,()=>{
  console.log(`Server is running on http://localhost:${PORT}`);
});

