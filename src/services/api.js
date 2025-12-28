const BASE_URL = "http://localhost:5000"

export const getEmployees = async () => {
  const response = await fetch(`${BASE_URL}/employees`)
  return response.json()
}
