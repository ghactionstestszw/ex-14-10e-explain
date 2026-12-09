const http = require('node:http');

const todos = [{ id: 1, title: 'Learn GitHub Actions', done: false }];

function createServer() {
  return http.createServer((req, res) => {
    const status = req.method === 'GET' && req.url === '/api/todos' ? 200 : 404;
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(status === 200 ? todos : { error: 'Not found' }));
  });
}

module.exports = { createServer };
