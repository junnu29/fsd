const http = require("http");

let nextId = 3;
const items = [
  { id: 1, title: "Node.js HTTP Module", completed: true },
  { id: 2, title: "REST Routing without Express", completed: false }
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      if (!body.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;
  const method = req.method;

  try {
    if (method === "GET" && pathname === "/") {
      return sendJson(res, 200, {
        message: "Experiment 5: Node.js HTTP Routes (GET, POST, PUT, DELETE)",
        endpoints: [
          "GET /items",
          "GET /items/:id",
          "POST /items",
          "PUT /items/:id",
          "DELETE /items/:id"
        ]
      });
    }

    if (method === "GET" && pathname === "/items") {
      return sendJson(res, 200, { success: true, data: items });
    }

    const itemMatch = pathname.match(/^\/items\/(\d+)$/);
    if (itemMatch) {
      const id = Number(itemMatch[1]);
      const index = items.findIndex((item) => item.id === id);

      if (method === "GET") {
        if (index === -1) {
          return sendJson(res, 404, { success: false, message: "Item not found" });
        }
        return sendJson(res, 200, { success: true, data: items[index] });
      }

      if (method === "PUT") {
        if (index === -1) {
          return sendJson(res, 404, { success: false, message: "Item not found" });
        }
        const body = await readRequestBody(req);
        if (body.title !== undefined) items[index].title = String(body.title).trim();
        if (body.completed !== undefined) items[index].completed = Boolean(body.completed);
        return sendJson(res, 200, {
          success: true,
          message: "Item updated",
          data: items[index]
        });
      }

      if (method === "DELETE") {
        if (index === -1) {
          return sendJson(res, 404, { success: false, message: "Item not found" });
        }
        const [deleted] = items.splice(index, 1);
        return sendJson(res, 200, {
          success: true,
          message: "Item deleted",
          data: deleted
        });
      }
    }

    if (method === "POST" && pathname === "/items") {
      const body = await readRequestBody(req);
      if (!body.title || typeof body.title !== "string") {
        return sendJson(res, 400, {
          success: false,
          message: "Field 'title' (string) is required"
        });
      }
      const created = {
        id: nextId++,
        title: body.title.trim(),
        completed: Boolean(body.completed)
      };
      items.push(created);
      return sendJson(res, 201, {
        success: true,
        message: "Item created",
        data: created
      });
    }

    return sendJson(res, 404, {
      success: false,
      message: `Route ${method} ${pathname} not found`
    });
  } catch (err) {
    const status = err.message === "Invalid JSON body" ? 400 : 500;
    return sendJson(res, status, { success: false, message: err.message });
  }
});

const PORT = Number(process.env.PORT) || 3005;

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Experiment 5 HTTP routing server running at http://localhost:${PORT}`);
  });
}

module.exports = server;
