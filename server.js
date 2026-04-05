const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();

/* Middleware */
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

/* View Engine */
app.set("view engine", "ejs");

/* MongoDB Connection */
mongoose.connect("mongodb://127.0.0.1:27017/taskDB");

/* Routes */
const taskRoutes = require("./routes/taskRoutes");
app.use("/", taskRoutes);

/* Server */
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});