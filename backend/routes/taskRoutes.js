
const express = require("express");
const jwt = require("jsonwebtoken");
const Task = require("../models/task");

const router = express.Router();

// AUTHENTICATION MIDDLEWARE
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Access denied"
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;
        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid token"
        });
    }
};

// CREATE TASK
router.post("/", verifyToken, async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            user: req.user.id
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Task creation failed"
        });
    }
});

// GET ALL TASKS
router.get("/", verifyToken, async (req, res) => {
    try {
        const filter = {
            user: req.user.id
        };

        if (req.query.status) {
            filter.status = req.query.status;
        }

        const tasks = await Task.find(filter);

        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tasks"
        });
    }
});

// UPDATE TASK
router.put("/:id", verifyToken, async (req, res) => {
    try {
        const { title, description, status } = req.body;

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            { title, description, status },
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Task update failed"
        });
    }
});

// DELETE TASK
router.delete("/:id", verifyToken, async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Task deletion failed"
        });
    }
});

module.exports = router;
