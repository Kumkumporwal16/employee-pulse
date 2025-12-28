import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"

const EmployeeDetail = () => {
  const { id } = useParams()
  const [employee, setEmployee] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:5000/employees/${id}`)
      .then(res => res.json())
      .then(data => setEmployee(data))
  }, [id])

  if (!employee) return <p>Loading...</p>

  return (
    <>
      <Link to="/employees" className="btn btn-link mb-3">
        ← Back to Employees
      </Link>

      <div className="card shadow-sm">
        <div className="card-body">
          <h3>{employee.name}</h3>
          <p className="text-muted">{employee.role}</p>

          <hr />

          <p><strong>Department:</strong> {employee.department}</p>
          <p><strong>Status:</strong> {employee.status}</p>
          <p><strong>Experience:</strong> {employee.experience} years</p>
          <p><strong>Email:</strong> {employee.email}</p>
        </div>
      </div>
    </>
  )
}

export default EmployeeDetail
