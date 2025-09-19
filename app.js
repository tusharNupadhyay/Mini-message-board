const express = require('express');
const app = express();
const port = 3000;
const path = require("node:path");

const indexRouter = require('./routes/indexRouter');
const newRouter = require('./routes/newRouter');

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use('/',indexRouter);
app.use('/new',newRouter);




const server = app.listen(port, () =>
    console.log(`mini message board listening at PORT ${port}`)
);
server.on('error', (err) => {
  console.error('Server failed to start:', err.message);
  process.exit(1); 
});