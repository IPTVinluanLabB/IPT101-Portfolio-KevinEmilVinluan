const http = require("http");
const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end("<h1>Welcome to My Node.js Web Server</h1><p>Visit /about, /contact, or /api/status</p>");
    } else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html"});
        res.end("<h1>About This Server</h1><p>Built by a 2nd-Year BSIT Student. </p>");
    } else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html"});
        res.end("<h1>Contact</h1><p>Email: student@university.edu.ph</p>");
    } else if (req.url === "/api/status") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ server: "Node.js", module: 4, online: true }));
    } else {
        res.writeHead(404, { "Content-Type": "text/html "});
        res.end(`<h1>404 Page Not Found</h1><p>The path <strong>${req.url}</strong> does not exist.</p>`);
    }
});
server.listen(3000, () => console.log("Multi-route server running at http://localhost:3000"));