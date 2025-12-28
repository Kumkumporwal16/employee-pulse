import { useState } from "react"
import { useNavigate } from "react-router-dom"

const AddEmployee = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    role: "",
    experience: "",
    status: "Active"
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    await fetch("http://localhost:5000/employees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        experience: Number(form.experience)
      })
    })

    alert("Employee added successfully")
    navigate("/employees")
  }

  return (
    <>
      <h2 className="mb-4">Add Employee</h2>

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <input
          className="form-control mb-3"
          placeholder="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          placeholder="Department"
          name="department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          placeholder="Role"
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Experience (years)"
          name="experience"
          value={form.experience}
          onChange={handleChange}
          required
        />

        <select
          className="form-control mb-3"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option>Active</option>
          <option>On Leave</option>
        </select>

        <button className="btn btn-primary">Add Employee</button>
      </form>
    </>
  )
}

export default AddEmployee
