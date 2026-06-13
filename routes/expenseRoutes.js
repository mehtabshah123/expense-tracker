const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const Expense = require("../models/Expense");

// Dashboard
router.get("/dashboard", auth, (req, res) => {
    res.render("dashboard");
});

// Add Expense Page
router.get("/add-expense", auth, (req, res) => {
    res.render("addExpense");
});

// Save Expense
router.post("/add-expense", auth, async (req, res) => {

    await Expense.create({
        title: req.body.title,
        amount: req.body.amount,
        date: req.body.date,
        description: req.body.description,
        userId: req.session.user._id
    });

    res.redirect("/expenses");
});

// Expense List
router.get("/expenses", auth, async (req, res) => {

    const expenses = await Expense.find({
        userId: req.session.user._id
    });

    res.render("expenseList", { expenses });
});
// Edit Page
router.get("/edit/:id", auth, async (req, res) => {

    const expense = await Expense.findById(req.params.id);

    res.render("editExpense", { expense });

});

// Update Expense
router.post("/edit/:id", auth, async (req, res) => {

    await Expense.findByIdAndUpdate(
        req.params.id,
        {
            title: req.body.title,
            amount: req.body.amount,
            date: req.body.date,
            description: req.body.description
        }
    );

    res.redirect("/expenses");

});

// Delete Expense
router.get("/delete/:id", auth, async (req, res) => {

    await Expense.findByIdAndDelete(
        req.params.id
    );

    res.redirect("/expenses");

});
module.exports = router;