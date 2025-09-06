import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
const Register = () => {
  const [register, setRegister] = useState({
    name: '',
    emailId: '',
    courseName: '',
  })

  const navigate = useNavigate()

  const onInputChange = (e) => {
    setRegister({ ...register, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:8080/courses/register', null, {
        params: {
          name: register.name,
          emailId: register.emailId, // must match @RequestParam("emailId")
          courseName: register.courseName,
        },
      })
      // console.log('Response:', response.data)
    } catch (error) {
      console.error('There was an error!', error)
      alert('Error while registering!')
    }

    navigate('/')
  }

  return (
    <div className="container h-100">
      <div className="row ">
        <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow w-100 mx-auto h-50">
          <h2 className="text-center m-4">Register Course</h2>
          <form onSubmit={(e) => handleSubmit(e)}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input
                type="text"
                className="form-control"
                id="exampleInputEmail1"
                placeholder="Enter your name"
                name="name"
                value={register.name}
                onChange={(e) => onInputChange(e)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="emailId" className="form-label">
                Email
              </label>
              <input
                type="text"
                className="form-control"
                id="exampleInputEmail1"
                placeholder="Enter your email"
                name="emailId"
                value={register.emailId}
                onChange={(e) => onInputChange(e)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="courseName" className="form-label">
                Course Name
              </label>
              <input
                type="text"
                className="form-control"
                id="exampleInputEmail1"
                placeholder="Enter your course name"
                name="courseName"
                value={register.courseName}
                onChange={(e) => onInputChange(e)}
              />
            </div>
            <button type="submit" className="btn btn-primary mr-4">
              Submit
            </button>
            <Link className="btn btn-danger mx-2" to={'/'}>
              Main Menu
            </Link>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register
