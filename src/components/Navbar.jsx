import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">Employee Pulse</Link>

        <div className="navbar-nav">
          <Link className="nav-link" to="/">Dashboard</Link>
          <Link className="nav-link" to="/employees">Employees</Link>
          <Link className="nav-link" to="/add-employee">Add Employee</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
