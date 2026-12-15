const http = require("http");
const appServer = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("BSIT Server Online!");
});
appServer.listen(8080, () => console.log("Listening on port 8080..."));