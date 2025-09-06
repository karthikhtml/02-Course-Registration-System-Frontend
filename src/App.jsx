import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from './assets/layout/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Courses from './assets/pages/Courses'
import Register from './assets/pages/Register'
import Enrollees from './assets/pages/Enrollees'

function App() {
  return (
    <div className="container">
      <Router>
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/register" element={<Register />} />
          <Route exact path="/courses" element={<Courses />} />
          <Route exact path="/enrollees" element={<Enrollees />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
