const http = require('http');
const fs = require('fs');

const PORT = 3000;

// Read application version from VERSION file
const version = fs.readFileSync('VERSION', 'utf8').trim();

const server = http.createServer((req, res) => {

    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(`Hello World! Application Version: ${version}`);
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 - Page not found');
    }

});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Application version: ${version}`);
});
