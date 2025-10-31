// server.js
const http = require("http");
const { handleRequest } = require("./router");

const PORT = 8000;

const server = http.createServer((req, res) => {
  // optional: simple logger
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  handleRequest(req, res);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
