# Experiment 06: Express.js Server Serving HTML Files via `fs`

## Aim
Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the Node.js `fs` module.

## Steps to Run
```powershell
cd Experiment-06-Express-HTML-Pages
npm install

# Start server
npm start
# Open http://127.0.0.1:3006/ , /about , /contact

# Verify routes and status codes
npm test
```

## Result
Successfully served `pages/index.html`, `pages/about.html`, `pages/contact.html` (and `pages/404.html` for unknown routes) using `fs.promises.readFile()` inside Express route handlers.  
Output evidence: [`Home`](../output/Experiment-06-Home.png), [`About`](../output/Experiment-06-About.png), [`Contact`](../output/Experiment-06-Contact.png).
