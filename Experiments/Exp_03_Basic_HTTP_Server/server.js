const http = require("http");

const PORT = Number(process.env.PORT) || 3003;

const server = http.createServer((req, res) => {
  res.setHeader("X-Powered-By", "Node.js HTTP Module");
  res.setHeader("X-Experiment", "Experiment-3");

  if (req.url === "/json") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8"
    });
    res.end(
      JSON.stringify({
        status: 200,
        message: "Hello World",
        method: req.method,
        url: req.url
      })
    );
    return;
  }

  if (req.url === "/" || req.url === "/hello") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8"
    });
    res.end("Hello World");
    return;
  }

  res.writeHead(404, {
    "Content-Type": "text/plain; charset=utf-8"
  });
  res.end("404 Not Found");
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Experiment 3 HTTP server running at http://localhost:${PORT}`);
  });
}

module.exports = server;
