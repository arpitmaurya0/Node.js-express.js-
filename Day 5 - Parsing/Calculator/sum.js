const sunRequestHandler = (req, res)=>{
  console.log("In Sum request handler", req.url);
  const body =[];
  req.on('data', (chunk)=>{
    body.push(chunk);
  });
  req.on('end',()=>{
    const bodyStr = Buffer.concat(body).toString();
    const params =  new URLSearchParams(bodyStr);
    const bodyObj = Object.fromEntries(params);
    const result = parseInt(bodyObj.first) + parseInt(bodyObj.second);
    console.log(result);
    res.setHeader('Content-Type','text/html');
  res.write(`
    <html>
      <head>
        <title>Practice Set</title>
      </head>
        <body>
          <h1>Your result is: ${result}</h1>
        </body>
    </html>
    `);
  });
  
}
module.exports = sunRequestHandler;