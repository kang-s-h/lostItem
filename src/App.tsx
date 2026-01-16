import { BrowserRouter, Route, Routes } from "react-router-dom"
import LoginPage from "./page/login"
import SignUpPage from "./page/signUp"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/a" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<SignUpPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
