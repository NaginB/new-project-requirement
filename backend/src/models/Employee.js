const mongoose = require("mongoose")

const EmployeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  className: { type: String, required: true },
  subjects: [{ type: String }],
  attendance: { type: Number, default: 0 },
  flagged: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
})

// Performance optimizations: Add indexes for commonly queried fields
EmployeeSchema.index({ name: 1 })
EmployeeSchema.index({ className: 1 })
EmployeeSchema.index({ age: 1 })
EmployeeSchema.index({ attendance: -1 })
EmployeeSchema.index({ createdAt: -1 })
EmployeeSchema.index({ name: "text", className: "text" }) // Text search index

module.exports = mongoose.model("Employee", EmployeeSchema)


