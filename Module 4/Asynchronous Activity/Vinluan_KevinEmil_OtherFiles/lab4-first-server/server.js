const http = require("http");
// http module

const server = http.createServer((req, res) => {
    res.writeHead(req.url === "/" || req.url === "/profile" || req.url === "/courses" ? 200 : 404, {
        "Content-Type": "text/html"
    });

    if (req.url === "/") {
        res.end("<h1>Home Page</h1><p>Hello from my Node.js server!</p>");
    } else if (req.url === "/profile") {
        res.end(`
            <h1>My Profile</h1>
            <p>Full Name: Kevin Emil B. Vinluan</p>
            <p>Year/Section: BSIT-II</p>
            <p>Favorite Programming Language: JAVA</p>
        `);
    } else if (req.url === "/courses") {
        res.end(`
            <h1>My IT Courses</h1>
            <ul>
                <li>App Dev</li>
                <li>Networking 1</li>
                <li>Event-Driven Programming</li>
            </ul>
        `);
    } else {
        res.end("<h1>404 - Page Not Found</h1><p>That path does not exist.</p>");
    }
});

server.listen(3000, () => {
    // port 3000
    console.log("Server is running at http://localhost:3000");
});