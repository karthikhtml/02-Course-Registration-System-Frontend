import React from 'react'
import Button from 'react-bootstrap/Button'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="container">
      <h2 className="mt-3">Course registration system</h2>
      <Button variant="primary" className="me-2">
        <Link to={'/register'} className="text-white text-decoration-none">
          Register a course
        </Link>
      </Button>
      <Button variant="primary" className="me-2">
        <Link to={'/courses'} className="text-white text-decoration-none">
          Available courses
        </Link>
      </Button>
      <Button variant="primary">
        <Link to={'/enrollees'} className="text-white text-decoration-none">
          Enrolled courses
        </Link>
      </Button>
    </div>
  )
}

export default Home
