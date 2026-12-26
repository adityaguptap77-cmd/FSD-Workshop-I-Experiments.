# Experiment 03: Basic HTTP Server (`http.createServer()`)

## Aim
Create a basic HTTP server using `http.createServer()`, respond with `"Hello World"`, and return appropriate response headers and status codes.

## Steps to Run
```powershell
cd Experiment-03-HTTP-Server

# Start server manually
npm start
# Visit http://127.0.0.1:3000/

# Run automated verification script (prints status, headers, body)
npm test
```

## Endpoints
- `GET /` → `200 OK`, `text/plain; charset=utf-8`, body `"Hello World"`
- `GET /status` → `200 OK`, `application/json; charset=utf-8`, status payload
- Any other route → `404 Not Found`

## Result
The HTTP server listens on the configured port, responds with `"Hello World"` and explicit headers (`Content-Type`, `Content-Length`, `X-Powered-By`, `Cache-Control`, `X-Content-Type-Options`), and returns `404` for unknown routes.  
Output evidence: [`../output/Experiment-03.png`](../output/Experiment-03.png).
