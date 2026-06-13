const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Login Page
router.get("/login", (req, res) => {
    res.render("login");
});

// Register Page
router.get("/register", (req, res) => {
    res.render("register");
});

// Register User
router.post("/register", async (req, res) => {

    const { username, email, password } = req.body;

    const hashPassword = await bcrypt.hash(password, 10);

    await User.create({
        username,
        email,
        password: hashPassword
    });

    res.redirect("/login");
});

// Login User
router.post("/login", async (req, res) => {

    const user = await User.findOne({
        email: req.body.email
    });

    if (!user) {
        return res.send("User Not Found");
    }

    const match = await bcrypt.compare(
        req.body.password,
        user.password
    );

    if (!match) {
        return res.send("Wrong Password");
    }

    req.session.user = user;

    res.redirect("/dashboard");
});

// Logout
router.get("/logout", (req, res) => {

    req.session.destroy(() => {
        res.redirect("/login");
    });

});

module.exports = router;