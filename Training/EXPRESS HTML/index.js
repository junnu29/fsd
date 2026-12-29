import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3006;

function sendHtmlPage(res, fileName) {
  const filePath = path.join(__dirname, "Pages", fileName);
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error(`Failed to read ${fileName}:`, err);
      res.status(500).type("text/plain").send("Error reading HTML file");
      return;
    }
    res.status(200).type("html").send(data);
  });
}

app.get("/", (req, res) => {
  sendHtmlPage(res, "Home.html");
});

app.get("/about", (req, res) => {
  sendHtmlPage(res, "About.html");
});

app.get("/contact", (req, res) => {
  sendHtmlPage(res, "Contact.html");
});

app.use((req, res) => {
  res.status(404).type("html").send("<h1>404 - Page Not Found</h1><p><a href='/'>Return Home</a></p>");
});

const entryUrl = process.argv[1] ? new URL(`file:///${process.argv[1].replace(/\\/g, "/")}`).href : "";
if (import.meta.url === entryUrl) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

export default app;
