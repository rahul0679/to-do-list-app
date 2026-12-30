const mongoose = require("mongoose");
const { randomUUID } = require("crypto");

const taskSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: randomUUID,
      unique: true
    },
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
