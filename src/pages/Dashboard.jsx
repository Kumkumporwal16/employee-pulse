import { useEffect, useState } from "react"
import { getEmployees } from "../services/api"
import { motion } from "framer-motion"

const Dashboard = () => {
  const [employees, setEmployees] = useState([])

  useEffect(() => {
    getEmployees().then(data => setEmployees(data))
  }, [])

  const total = employees.length
  const active = employees.filter(e => e.status === "Active").length
  const onLeave = employees.filter(e => e.status === "On Leave").length

  return (
    <>
      <h2 className="mb-4">Dashboard</h2>

      <div className="row">
        <div className="col-md-4">
          <motion.div
            className="card shadow-sm"
            whileHover={{ scale: 1.05 }}
          >
            <div className="card-body text-center">
              <h5>Total Employees</h5>
              <h2>{total}</h2>
            </div>
          </motion.div>
        </div>

        <div className="col-md-4">
          <motion.div
            className="card shadow-sm"
            whileHover={{ scale: 1.05 }}
          >
            <div className="card-body text-center">
              <h5>Active</h5>
              <h2 className="text-success">{active}</h2>
            </div>
          </motion.div>
        </div>

        <div className="col-md-4">
          <motion.div
            className="card shadow-sm"
            whileHover={{ scale: 1.05 }}
          >
            <div className="card-body text-center">
              <h5>On Leave</h5>
              <h2 className="text-warning">{onLeave}</h2>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default Dashboard
