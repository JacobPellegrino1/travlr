require('./app_server/models/db');
require('./app_server/models/trips');

const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();
const port = 3000;

// Existing route
const indexRouter = require('./app_server/routes/index');

// API route
const apiRouter = require('./app_api/routes/index');

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

app.use(express.static(path.join(__dirname, 'public')));

// Website route
app.use('/', indexRouter);

// API route 
app.use('/api', apiRouter);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});