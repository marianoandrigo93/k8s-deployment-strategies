const http = require('http');

const VERSION = "v1";
const STRATEGY = "blue";

const server = http.createServer((req, res) => {

  // Logging a stdout
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.url} | 200 | version=${VERSION}, strategy=${STRATEGY}`
  );

  const body = {
    message: `Hello from BLUE (${VERSION})`,
    version: VERSION,
    strategy: STRATEGY,
    time: new Date().toISOString(),
  };

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
});

server.listen(3000, () => {
  console.log(`BLUE server running on port 3000 (version=${VERSION})`);
});
