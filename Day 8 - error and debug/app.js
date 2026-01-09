const http = require('http');
const testingSyantax = require('./syantax');

const server = http.createServer((req,res)=>{
  console.log(req.url, req.methood);
  testingSyantax();
});

const PORT = 3002;
server.listen(PORT,()=>{
  console.log(`server is running at http://localhost:${PORT}`);
})