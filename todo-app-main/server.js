const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Task = require("./models/task");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ==========================
// ✅ MongoDB Connection
// ==========================
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// ==========================
// ✅ Test Route
// ==========================
app.get("/", (req, res) => {
    res.send("Server is running");
});

// ==========================
// ✅ GET All Tasks
// ==========================
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ==========================
// ✅ ADD Task
// ==========================
app.post("/tasks", async (req, res) => {
    try {
        const newTask = new Task({
            title: req.body.title
        });

        await newTask.save();
        res.json(newTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ==========================
// ✅ UPDATE Task
// ==========================
app.put("/tasks/:id", async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { completed: req.body.completed },
            { new: true }
        );

        res.json(updatedTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ==========================
// ✅ DELETE Task
// ==========================
app.delete("/tasks/:id", async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Task deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ==========================
app.listen(5000, () => {
    console.log("Server started on port 5000");
});
