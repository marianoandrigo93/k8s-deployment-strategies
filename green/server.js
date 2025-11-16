const http = require('http');

const VERSION = "v2";
const STRATEGY = "green";

const server = http.createServer((req, res) => {

  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.url} | 200 | version=${VERSION}, strategy=${STRATEGY}`
  );

  const body = {
    message: `Hello from GREEN (${VERSION})`,
    version: VERSION,
    strategy: STRATEGY,
    time: new Date().toISOString(),
  };

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
});

server.listen(3000, () => {
  console.log(`GREEN server running on port 3000 (version=${VERSION})`);
});
