const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Personal Info Server</title>
</head>
<body>
  <h1>Kevin Emil B. Vinluan</h1>
  <h3>BSIT-II</h3>
  <p>Second-year BSIT student building web and backend systems and practicing core programming skills.</p>
  <hr />
  <ul>
    <li>JavaScript &amp; Node.js</li>
    <li>Python</li>
    <li>Java</li>
    <li>SQL &amp; Databases</li>
  </ul>
</body>
</html>`);
});

server.listen(4000, () => {
  console.log("Server running at http://localhost:4000/");
});