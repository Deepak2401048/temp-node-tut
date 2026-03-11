const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        // Adding 'return' ensures the function stops here
        return res.end("Welcome to our home page again");
    }
    
    if (req.url === '/about') {
        return res.end("Here We go I will tell you secretely later through this web page");
    }

    // This only runs if none of the above 'if' conditions were met
    res.end(`
        <h1>Oops!</h1>
        <p>We can't seem to find the page you are looking for </p>
        <a href="/">Back to Home</a>
    `);
});

server.listen(5001); 
console.log("Server is running on port 5000...");