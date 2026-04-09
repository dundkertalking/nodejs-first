const express = require('express')
const app = express();
const route = require('./routes/index')
const path = require('path')

port = 3000



app.use(express.urlencoded({ extended : true}))
app.use(express.static(path.join(__dirname, 'public')))

app.set('view engine', 'ejs');
const expressLayout = require('express-ejs-layouts')

app.use(expressLayout);
app.set('layout', 'layouts/main')

app.use('/', route)





app.listen(port, ()=> {
    console.log('server run');
})