const http = require('http');

const VERSION = "v2";
const ROLE = "canary"; // nueva versión

const server = http.createServer((req, res) => {
  const now = new Date().toISOString();

  console.log(
    `[${now}] ${req.method} ${req.url} | 200 | version=${VERSION}, role=${ROLE}`
  );

  const body = {
    message: `Hello from CANARY (${VERSION})`,
    version: VERSION,
    role: ROLE,
    time: now,
  };

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
});

server.listen(3000, () => {
  console.log(`CANARY (v2) listening on port 3000`);
});
