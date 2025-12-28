import { BrowserRouter, Routes, Route } from "react-router-dom"
import EmployeeDetail from "./pages/EmployeeDetail"

import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import Employees from "./pages/Employees"
import AddEmployee from "./pages/AddEmployee"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employee/:id" element={<EmployeeDetail />} />

          <Route path="/employees" element={<Employees />} />
          <Route path="/add-employee" element={<AddEmployee />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
