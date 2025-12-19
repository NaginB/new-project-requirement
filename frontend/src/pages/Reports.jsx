import { useState } from "react"
import { useQuery } from "@apollo/client"
import { useParams } from "react-router-dom"
import { EMPLOYEES_QUERY } from "../api/employees"

function Reports() {
  const { type } = useParams() // "attendance" or "performance"
  const { data, loading } = useQuery(EMPLOYEES_QUERY, {
    variables: {
      filter: null,
      pagination: { page: 1, pageSize: 100 },
      sort: { field: "attendance", order: "DESC" }
    }
  })

  const employees = data?.employees?.employees || []

  // Calculate statistics
  const stats = {
    total: employees.length,
    averageAttendance: employees.length
      ? (employees.reduce((sum, emp) => sum + emp.attendance, 0) / employees.length).toFixed(2)
      : 0,
    flagged: employees.filter(emp => emp.flagged).length,
    byDepartment: employees.reduce((acc, emp) => {
      acc[emp.className] = (acc[emp.className] || 0) + 1
      return acc
    }, {})
  }

  if (loading) {
    return <div className="grid-placeholder">Loading reports...</div>
  }

  return (
    <div>
      <div className="reports-header">
        <h2 className="page-title">
          {type === "attendance" ? "Attendance Report" : "Performance Report"}
        </h2>
      </div>

      <div className="reports-stats">
        <div className="stat-card">
          <div className="stat-label">Total Employees</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Average Attendance</div>
          <div className="stat-value">{stats.averageAttendance}%</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Flagged Employees</div>
          <div className="stat-value">{stats.flagged}</div>
        </div>
      </div>

      {type === "attendance" && (
        <div className="reports-section">
          <h3 className="section-title">Attendance by Department</h3>
          <div className="department-stats">
            {Object.entries(stats.byDepartment).map(([dept, count]) => {
              const deptEmployees = employees.filter(emp => emp.className === dept)
              const avgAttendance = deptEmployees.length
                ? (deptEmployees.reduce((sum, emp) => sum + emp.attendance, 0) / deptEmployees.length).toFixed(2)
                : 0
              return (
                <div key={dept} className="department-card">
                  <div className="department-name">{dept}</div>
                  <div className="department-count">{count} employees</div>
                  <div className="department-attendance">Avg: {avgAttendance}%</div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {type === "performance" && (
        <div className="reports-section">
          <h3 className="section-title">Top Performers</h3>
          <div className="performance-list">
            {[...employees]
              .sort((a, b) => b.attendance - a.attendance)
              .slice(0, 10)
              .map(employee => (
                <div key={employee.id} className="performance-item">
                  <div className="performance-name">{employee.name}</div>
                  <div className="performance-dept">{employee.className}</div>
                  <div className="performance-score">{employee.attendance}%</div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Reports

