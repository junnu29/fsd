const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3006;
const pagesDirectory = path.join(__dirname, "pages");

// Read an HTML file using fs and send it as the response.
function serveHtml(fileName, res) {
  const filePath = path.join(pagesDirectory, fileName);

  fs.readFile(filePath, "utf8", (error, html) => {
    if (error) {
      console.error("Unable to read HTML file:", error);
      return res.status(500).send("Unable to load the page.");
    }

    res.type("html").send(html);
  });
}

app.get("/", (req, res) => serveHtml("index.html", res));
app.get("/about", (req, res) => serveHtml("about.html", res));
app.get("/contact", (req, res) => serveHtml("contact.html", res));

app.use((req, res) => {
  res.status(404).send("<h1>404 - Page Not Found</h1>");
});

app.listen(PORT, () => {
  console.log(`Experiment 6 server running at http://localhost:${PORT}`);
});
