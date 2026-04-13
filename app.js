require('./app_server/models/db');
require('./app_server/models/trips');

const express = require('express');
const path = require('path');
const hbs = require('hbs');
const cors = require('cors');

const app = express();
const port = 3000;

const indexRouter = require('./app_server/routes/index');
const apiRouter = require('./app_api/routes/index');

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);
app.use('/api', apiRouter);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});