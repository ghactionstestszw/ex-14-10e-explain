const { createServer } = require('./app');
createServer().listen(process.env.PORT || 3000);
