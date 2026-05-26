const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.end('GIT API works!');
});

server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
