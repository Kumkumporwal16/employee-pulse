import { useEffect, useState } from "react"
import { getEmployees } from "../services/api"
import { Link } from "react-router-dom"


const statusColor = (status) => {
    if (status === "Active") return "bg-success"
    if (status === "On Leave") return "bg-warning"
    return "bg-secondary"
}

const Employees = () => {
    const [employees, setEmployees] = useState([])
    const [view, setView] = useState("card")

    useEffect(() => {
        getEmployees().then(data => setEmployees(data))
    }, [])

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Employees</h2>

                <button
                    className="btn btn-outline-primary"
                    onClick={() => setView(view === "card" ? "table" : "card")}
                >
                    Switch to {view === "card" ? "Table" : "Card"} View
                </button>
            </div>

            {view === "card" ? (
                <div className="row">
                    {employees.map(emp => (
                        <div className="col-md-4 mb-3" key={emp.id}>
                            <div className="card shadow-sm h-100">
                                <div className="card-body">
                                    <Link to={`/employee/${emp.id}`} className="text-decoration-none">
                                        <h5>{emp.name}</h5>
                                    </Link>

                                    <p className="mb-1 text-muted">{emp.role}</p>
                                    <p className="mb-2">{emp.department}</p>
                                    <span className={`badge ${statusColor(emp.status)}`}>
                                        {emp.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <table className="table table-bordered table-hover">
                    <thead className="table-light">
                        <tr>
                            <th>Name</th>
                            <th>Role</th>
                            <th>Department</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => (
                            <tr key={emp.id}>
                                <td>
  <Link to={`/employee/${emp.id}`}>
    {emp.name}
  </Link>
</td>

                                <td>{emp.role}</td>
                                <td>{emp.department}</td>
                                <td>
                                    <span className={`badge ${statusColor(emp.status)}`}>
                                        {emp.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    )
}

export default Employees
