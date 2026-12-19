require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const http = require('http');
const cookierParser = require('cookie-parser');
const Logger = require('./src/shared/utils/Logger');
const mainRouter = require('./src/index.routes');
const { initSocket } = require('./src/shared/config/socketManager');

const app = express();

app.get('/', (req, res) => {
  res.send('Hello from the API!');
});

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://nexthwd.pcz.com.mx:8080',
  credentials: true
}));

app.use(cookierParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

app.use(mainRouter);
app.set('trust proxy', 1);

app.use((err, req, res, next) => {
  Logger.error(`Unhandled Error: ${err.message} ${err.stack}`, err.stack);

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
  });
});

const API_PORT = process.env.PORT || 4000;
const httpServer = http.createServer(app);
initSocket(httpServer);

httpServer.listen(API_PORT, () => {
  console.log(`API server with Sockets listening on port ${API_PORT}`);
});

module.exports = app;
