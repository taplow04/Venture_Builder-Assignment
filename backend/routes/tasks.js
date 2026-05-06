const express = require("express");
const { body, validationResult } = require("express-validator");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();

// Process task function
const processTask = async (task) => {
  try {
    // Update status to running
    await Task.findByIdAndUpdate(task._id, {
      status: "running",
      $push: { logs: "Task started" },
    });

    let result = "";
    const logs = ["Processing completed"];

    switch (task.operation) {
      case "uppercase":
        result = task.inputText.toUpperCase();
        break;
      case "lowercase":
        result = task.inputText.toLowerCase();
        break;
      case "reverse":
        result = task.inputText.split("").reverse().join("");
        break;
      case "wordcount":
        result = task.inputText
          .split(/\s+/)
          .filter((word) => word.length > 0)
          .length.toString();
        break;
      default:
        throw new Error("Invalid operation");
    }

    // Update to success
    await Task.findByIdAndUpdate(task._id, {
      status: "success",
      result,
      $push: { logs: { $each: logs } },
    });
  } catch (error) {
    // Update to failed
    await Task.findByIdAndUpdate(task._id, {
      status: "failed",
      $push: { logs: `Error: ${error.message}` },
    });
  }
};

// Create task
router.post(
  "/",
  auth,
  [
    body("title").isLength({ min: 1 }),
    body("inputText").isLength({ min: 1 }),
    body("operation").isIn(["uppercase", "lowercase", "reverse", "wordcount"]),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { title, inputText, operation } = req.body;
      const task = new Task({
        title,
        inputText,
        operation,
        userId: req.user._id,
      });
      await task.save();

      // Process task asynchronously
      setImmediate(() => processTask(task));

      res.status(201).send(task);
    } catch (e) {
      res.status(400).send({ error: e.message });
    }
  },
);

// Get user's tasks
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    res.send(tasks);
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
});

// Get task by id
router.get("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!task) return res.status(404).send({ error: "Task not found" });
    res.send(task);
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
});

module.exports = router;
