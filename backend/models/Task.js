const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    inputText: { type: String, required: true },
    operation: {
      type: String,
      required: true,
      enum: ["uppercase", "lowercase", "reverse", "wordcount"],
    },
    status: {
      type: String,
      required: true,
      enum: ["pending", "running", "success", "failed"],
      default: "pending",
    },
    result: { type: String },
    logs: [{ type: String }],
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Task", taskSchema);
