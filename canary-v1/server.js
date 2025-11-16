const http = require('http');

const VERSION = "v1";
const ROLE = "stable"; // versión estable en producción

const server = http.createServer((req, res) => {
  const now = new Date().toISOString();

  // Logging a stdout
  console.log(
    `[${now}] ${req.method} ${req.url} | 200 | version=${VERSION}, role=${ROLE}`
  );

  const body = {
    message: `Hello from STABLE (${VERSION})`,
    version: VERSION,
    role: ROLE,
    time: now,
  };

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
});

server.listen(3000, () => {
  console.log(`STABLE (canary v1) listening on port 3000`);
});
