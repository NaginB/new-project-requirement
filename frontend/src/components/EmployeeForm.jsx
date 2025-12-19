import { useEffect } from "react"
import { useForm } from "react-hook-form"
import TextInput from "./base/TextInput"
import PrimaryButton from "./base/PrimaryButton"

function parseSubjects(value) {
  if (!value || typeof value !== "string") return []
  return value
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
}

function EmployeeForm({ mode, initialValue, onSubmit, onCancel, onError }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    mode: "onChange", // Validate on change for better UX
    defaultValues: {
      name: "",
      age: "",
      className: "Engineering",
      subjects: "",
      attendance: ""
    }
  })

  useEffect(() => {
    if (initialValue) {
      reset({
        name: initialValue.name || "",
        age: initialValue.age?.toString() || "",
        className: initialValue.className || "Engineering",
        subjects: (initialValue.subjects || []).join(", "),
        attendance: initialValue.attendance?.toString() || ""
      })
    } else {
      reset({
        name: "",
        age: "",
        className: "Engineering",
        subjects: "",
        attendance: ""
      })
    }
  }, [initialValue, reset])

  function submit(values) {
    const ageNumber = Number(values.age)
    const attendanceNumber = Number(values.attendance)
    const subjectsList = parseSubjects(values.subjects)
    
    const payload = {
      name: values.name.trim(),
      age: ageNumber,
      className: values.className,
      subjects: subjectsList,
      attendance: attendanceNumber
    }

    Promise.resolve(onSubmit(payload))
      .catch(err => {
        if (err && err.message) {
          onError(err.message)
        } else {
          onError("Something went wrong")
        }
      })
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit(submit)}>
      <div className="employee-detail-header">
        <div className="employee-detail-avatar">
          <span>?</span>
        </div>
        <div className="employee-detail-main">
          <div className="employee-detail-name">
            {mode === "create" ? "Add employee" : "Edit employee"}
          </div>
        </div>
      </div>
      <div className="employee-detail-section">
        <div className="employee-form-grid">
          <label className="field">
            <span className="field-label">Name *</span>
            <TextInput
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters"
                },
                maxLength: {
                  value: 100,
                  message: "Name must not exceed 100 characters"
                },
                pattern: {
                  value: /^[a-zA-Z\s'-]+$/,
                  message: "Name can only contain letters, spaces, hyphens, and apostrophes"
                },
                validate: value => {
                  const trimmed = value.trim()
                  if (trimmed.length < 2) {
                    return "Name must be at least 2 characters"
                  }
                  return true
                }
              })}
              placeholder="Full name"
              type="text"
            />
            {errors.name && (
              <span className="field-error">{errors.name.message}</span>
            )}
          </label>
          <label className="field">
            <span className="field-label">Age *</span>
            <TextInput
              {...register("age", {
                required: "Age is required",
                min: {
                  value: 18,
                  message: "Age must be at least 18"
                },
                max: {
                  value: 100,
                  message: "Age must not exceed 100"
                },
                validate: value => {
                  const num = Number(value)
                  if (isNaN(num) || !Number.isInteger(num)) {
                    return "Age must be a whole number"
                  }
                  if (num < 18) {
                    return "Age must be at least 18"
                  }
                  if (num > 100) {
                    return "Age must not exceed 100"
                  }
                  return true
                }
              })}
              placeholder="24"
              type="number"
              min="18"
              max="100"
            />
            {errors.age && (
              <span className="field-error">{errors.age.message}</span>
            )}
          </label>
        </div>
        <div className="employee-form-grid">
          <label className="field">
            <span className="field-label">Class *</span>
            <select
              className="select-input"
              {...register("className", {
                required: "Class is required",
                validate: value => {
                  const validClasses = ["Engineering", "Design", "QA", "Product"]
                  if (!validClasses.includes(value)) {
                    return "Please select a valid class"
                  }
                  return true
                }
              })}
            >
              <option value="">Select a class</option>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="QA">QA</option>
              <option value="Product">Product</option>
            </select>
            {errors.className && (
              <span className="field-error">{errors.className.message}</span>
            )}
          </label>
          <label className="field">
            <span className="field-label">Attendance (%) *</span>
            <TextInput
              {...register("attendance", {
                required: "Attendance is required",
                min: {
                  value: 0,
                  message: "Attendance cannot be negative"
                },
                max: {
                  value: 100,
                  message: "Attendance cannot exceed 100%"
                },
                validate: value => {
                  const num = Number(value)
                  if (isNaN(num) || !Number.isFinite(num)) {
                    return "Attendance must be a valid number"
                  }
                  if (num < 0) {
                    return "Attendance cannot be negative"
                  }
                  if (num > 100) {
                    return "Attendance cannot exceed 100%"
                  }
                  return true
                }
              })}
              placeholder="95.5"
              type="number"
              step="0.1"
              min="0"
              max="100"
            />
            {errors.attendance && (
              <span className="field-error">{errors.attendance.message}</span>
            )}
          </label>
        </div>
        <label className="field">
          <span className="field-label">Subjects *</span>
          <TextInput
            {...register("subjects", {
              required: "At least one subject is required",
              validate: value => {
                const subjects = parseSubjects(value)
                if (subjects.length === 0) {
                  return "At least one subject is required"
                }
                if (subjects.length > 10) {
                  return "Maximum 10 subjects allowed"
                }
                // Validate each subject
                for (const subject of subjects) {
                  if (subject.length < 2) {
                    return "Each subject must be at least 2 characters"
                  }
                  if (subject.length > 50) {
                    return "Each subject must not exceed 50 characters"
                  }
                }
                return true
              }
            })}
            placeholder="Node.js, React, GraphQL"
            type="text"
          />
          <span className="field-hint">Separate subjects with commas (max 10 subjects)</span>
          {errors.subjects && (
            <span className="field-error">{errors.subjects.message}</span>
          )}
        </label>
      </div>
      <div className="employee-detail-section">
        <div className="employee-detail-actions">
          <PrimaryButton
            label="Cancel"
            tone="neutral"
            onClick={e => {
              e.preventDefault()
              if (!isSubmitting) onCancel()
            }}
          />
          <PrimaryButton
            label={mode === "create" ? "Add" : "Save"}
            tone="primary"
            onClick={handleSubmit(submit)}
            disabled={isSubmitting}
          />
        </div>
      </div>
    </form>
  )
}

export default EmployeeForm


