# Experiment 6: Express.js Server with HTML Pages

Create an Express.js server that uses Node.js' `fs` module to read and serve separate HTML files.

## Routes

| Route | HTML file |
|---|---|
| `/` | `pages/index.html` |
| `/about` | `pages/about.html` |
| `/contact` | `pages/contact.html` |

## Run

```bash
npm install
npm start
```

Open http://localhost:3006 in your browser. The server uses `fs.readFile()` to load each page.
