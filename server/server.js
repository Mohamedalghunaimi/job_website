const bodyParser = require("body-parser");
const express = require("express");
const { main } = require("./models/user.model");
const { authRouter } = require("./routes/auth.route");
const app = express();
require("dotenv").config()
app.use(require("cors")({
    origin:['http://localhost:3000'],
    credentials:true
}))
app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())
var session = require('express-session');
const { localPassport } = require("./passports/local");
const passport = require("passport");
const { googlePassport } = require("./passports/google");
const { companyRouter } = require("./routes/company.route");
const { jobRouter } = require("./routes/job.route");
const { logout } = require("./controllers/auth.controller");
var MongoDBStore = require('connect-mongodb-session')(session);

var store = new MongoDBStore({
    uri: process.env.db_url,
    collection: 'mySessions'
});

// Catch errors
store.on('error', function(error) {
    console.log(error);
});

app.use(require('express-session')({
    secret: 'This is a secret',
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7 // 1 week
    },
    store: store,
    resave: true,
    saveUninitialized: false
}));

main()

app.use(passport.initialize());
app.use(passport.session());
localPassport(passport)
googlePassport(passport)
app.use("/api/auth",authRouter)
app.use("/api/company",companyRouter)
app.use("/api/job",jobRouter)

app.listen(process.env.PORT||5000,()=> {
    console.log(`welcome from port ${process.env.PORT}`)
})
