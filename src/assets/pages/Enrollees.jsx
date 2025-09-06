import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Enrollees = () => {
  const [enrollees, setEnrollees] = useState([])

  useEffect(() => {
    getEnrollees()
  }, [])

  const getEnrollees = async () => {
    const courseDetails = await axios.get(
      'http://localhost:8080/courses/enrolled'
    )
    const result = courseDetails.data
    // console.log(result)
    setEnrollees(result)
  }
  return (
    <div className="container">
      <div className="py-4">
        <table className="table border shadow">
          <thead>
            <tr>
              <th scope="col"> ID</th>
              <th scope="col"> Name</th>
              <th scope="col">Email</th>
              <th scope="col">Course Name</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {enrollees.map((enroll, index) => {
              const { id, name, emailId, courseName } = enroll
              return (
                <tr key={index}>
                  <th scope="row">{id}</th>
                  <td>{name}</td>
                  <td>{emailId}</td>
                  <td>{courseName}</td>
                  <td>
                    <button
                      className="btn btn-danger mx-2"
                      onClick={() => deleteUser(id)}
                    >
                      Delete
                    </button>
                  </td>

                  {/* <td>
                      <Link className="btn btn-primary mx-2" to={'/viewuser'}>
                        View
                      </Link>
                      <Link
                        className="btn btn-outline-primary mx-2"
                        to={`/edituser/${user.id}`}
                      >
                        Edit
                      </Link>
                      <button
                        className="btn btn-danger mx-2"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </td> */}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <Link className="btn btn-primary mx-2" to={'/'}>
        Main Menu
      </Link>
    </div>
  )
}

export default Enrollees
