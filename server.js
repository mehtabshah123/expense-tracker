const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
require("dotenv").config();

const app = express();

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// EJS Setup
app.set("view engine", "ejs");

// Session Setup
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI
    })
}));

// User available in all EJS pages
app.use((req, res, next) => {
    res.locals.user = req.session?.user || null;
    next();
});

// Routes
app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/expenseRoutes"));

// Server Start
const PORT = process.env.PORT || 5004;

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});