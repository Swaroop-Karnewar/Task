const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

/* READ */
router.get("/", async (req, res) => {
    const tasks = await Task.find();
    res.render("index", { tasks });
});

/* CREATE */
router.post("/add", async (req, res) => {
    await Task.create({ name: req.body.task });
    res.redirect("/");
});

/* DELETE */
router.get("/delete/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

/* UPDATE */
router.post("/update/:id", async (req, res) => {
    await Task.findByIdAndUpdate(req.params.id, {
        name: req.body.updatedTask
    });
    res.redirect("/");
});

module.exports = router;