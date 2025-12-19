import { useState } from "react"
import { useQuery, useMutation } from "@apollo/client"
import { EMPLOYEES_QUERY, CREATE_EMPLOYEE, UPDATE_EMPLOYEE, DELETE_EMPLOYEE } from "../api/employees"
import HorizontalMenu from "../components/HorizontalMenu"
import EmployeeGrid from "../components/EmployeeGrid"
import EmployeeGridView from "../components/EmployeeGridView"
import EmployeeDetail from "../components/EmployeeDetail"
import Modal from "../components/Modal"
import EmployeeForm from "../components/EmployeeForm"
import ConfirmDialog from "../components/ConfirmDialog"
import { toast } from "react-toastify"

function Dashboard() {
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [filterClass, setFilterClass] = useState("All")
  const [search, setSearch] = useState("")
  const [formMode, setFormMode] = useState(null)
  const [formEmployee, setFormEmployee] = useState(null)
  const [confirmEmployee, setConfirmEmployee] = useState(null)
  const [viewMode, setViewMode] = useState("tile")
  const [page, setPage] = useState(1)
  const [sortField, setSortField] = useState("name")
  const [sortOrder, setSortOrder] = useState("ASC")
  const pageSize = 20

  const user = JSON.parse(localStorage.getItem("user") || "null")
  const isAdmin = user?.role === "ADMIN"

  const [createEmployee] = useMutation(CREATE_EMPLOYEE)
  const [updateEmployee] = useMutation(UPDATE_EMPLOYEE)
  const [deleteEmployee] = useMutation(DELETE_EMPLOYEE)

  const { data, loading, refetch } = useQuery(EMPLOYEES_QUERY, {
    variables: {
      filter: {
        className: filterClass === "All" ? null : filterClass,
        text: search || null
      },
      pagination: {
        page,
        pageSize
      },
      sort: {
        field: sortField,
        order: sortOrder
      }
    }
  })

  const employees = data?.employees?.employees || []
  const totalPages = data?.employees?.totalPages || 1
  const totalCount = data?.employees?.totalCount || 0

  function handleOpenDetail(employee) {
    setSelectedEmployee(employee)
  }

  function handleCloseDetail() {
    setSelectedEmployee(null)
  }

  function handleOpenCreate() {
    if (!isAdmin) {
      toast.error("Only admins can create employees")
      return
    }
    setFormMode("create")
    setFormEmployee(null)
  }

  function handleOpenEdit(employee) {
    setFormMode("edit")
    setFormEmployee(employee)
    setSelectedEmployee(null)
  }

  function handleCloseForm() {
    setFormMode(null)
    setFormEmployee(null)
  }

  function handleToggleFlag(employee) {
    const nextFlag = !employee.flagged
    updateEmployee({
      variables: {
        id: employee.id,
        input: {
          name: employee.name,
          age: employee.age,
          className: employee.className,
          subjects: employee.subjects,
          attendance: employee.attendance,
          flagged: nextFlag
        }
      }
    })
      .then(() => {
        refetch()
        if (nextFlag) {
          toast.info(`${employee.name} has been flagged for review`)
        } else {
          toast.info(`${employee.name} unflagged`)
        }
      })
      .catch(err => {
        toast.error(err.message || "Failed to update employee")
      })
  }

  async function handleSubmitForm(payload) {
    try {
      if (formMode === "create") {
        await createEmployee({
          variables: { input: { ...payload, flagged: false } }
        })
        toast.success("Employee added successfully")
      } else if (formMode === "edit" && formEmployee) {
        await updateEmployee({
          variables: { id: formEmployee.id, input: payload }
        })
        toast.success("Employee updated successfully")
      }
      await refetch()
      handleCloseForm()
    } catch (err) {
      toast.error(err.message || "Operation failed")
    }
  }

  async function handleConfirmDelete() {
    if (!confirmEmployee) return
    try {
      await deleteEmployee({
        variables: { id: confirmEmployee.id }
      })
      await refetch()
      setConfirmEmployee(null)
      setSelectedEmployee(null)
      toast.success("Employee deleted successfully")
    } catch (err) {
      toast.error(err.message || "Failed to delete employee")
    }
  }

  return (
    <div>
      <HorizontalMenu
        options={["All", "Engineering", "Design", "QA", "Product"]}
        value={filterClass}
        onChange={setFilterClass}
      />
      <div className="main-toolbar">
        <div className="toolbar-left">
          <div className="view-toggle">
            <button
              className={`view-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              title="Grid View"
            >
              ⚏ Grid
            </button>
            <button
              className={`view-toggle-btn ${viewMode === "tile" ? "active" : ""}`}
              onClick={() => setViewMode("tile")}
              title="Tile View"
            >
              ⚎ Tile
            </button>
          </div>
          <div className="sort-controls">
            <select
              className="sort-select"
              value={sortField}
              onChange={e => setSortField(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="age">Sort by Age</option>
              <option value="className">Sort by Class</option>
              <option value="attendance">Sort by Attendance</option>
            </select>
            <button
              className="sort-order-btn"
              onClick={() => setSortOrder(sortOrder === "ASC" ? "DESC" : "ASC")}
              title="Toggle sort order"
            >
              {sortOrder === "ASC" ? "↑" : "↓"}
            </button>
          </div>
        </div>
        <div className="toolbar-right">
          {isAdmin && (
            <button className="add-employee-button" onClick={handleOpenCreate}>
              + Add Employee
            </button>
          )}
        </div>
      </div>
      {viewMode === "grid" ? (
        <EmployeeGridView
          loading={loading}
          employees={employees}
          onView={handleOpenDetail}
          onEdit={handleOpenEdit}
          onFlag={handleToggleFlag}
          onDelete={employee => {
            if (!isAdmin) {
              toast.error("Only admins can delete employees")
              return
            }
            setConfirmEmployee(employee)
            setSelectedEmployee(null)
          }}
        />
      ) : (
        <EmployeeGrid
          loading={loading}
          employees={employees}
          onView={handleOpenDetail}
          onEdit={handleOpenEdit}
          onFlag={handleToggleFlag}
          onDelete={employee => {
            if (!isAdmin) {
              toast.error("Only admins can delete employees")
              return
            }
            setConfirmEmployee(employee)
            setSelectedEmployee(null)
          }}
        />
      )}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            ← Previous
          </button>
          <span className="pagination-info">
            Page {page} of {totalPages} ({totalCount} total)
          </span>
          <button
            className="pagination-btn"
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next →
          </button>
        </div>
      )}
      {selectedEmployee && (
        <Modal onClose={handleCloseDetail}>
          <EmployeeDetail
            employee={selectedEmployee}
            onEdit={() => handleOpenEdit(selectedEmployee)}
            onFlag={() => handleToggleFlag(selectedEmployee)}
            onDelete={() => {
              if (!isAdmin) {
                toast.error("Only admins can delete employees")
                return
              }
              setConfirmEmployee(selectedEmployee)
              setSelectedEmployee(null)
            }}
            isAdmin={isAdmin}
          />
        </Modal>
      )}
      {formMode && (
        <Modal onClose={handleCloseForm}>
          <EmployeeForm
            mode={formMode}
            initialValue={formEmployee}
            onSubmit={handleSubmitForm}
            onCancel={handleCloseForm}
            onError={toast.error}
          />
        </Modal>
      )}
      {confirmEmployee && (
        <ConfirmDialog
          title="Delete employee?"
          description={`This will remove ${confirmEmployee.name} from the list.`}
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmEmployee(null)}
        />
      )}
    </div>
  )
}

export default Dashboard

