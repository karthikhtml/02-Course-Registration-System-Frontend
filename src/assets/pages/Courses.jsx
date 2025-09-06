import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Courses = () => {
  const [courses, setCourses] = useState([])

  useEffect(() => {
    getCourses()
  }, [])

  const getCourses = async () => {
    const courseDetails = await axios.get('http://localhost:8080/courses')
    const result = courseDetails.data
    //  console.log(result)
    setCourses(result)
  }

  return (
    <div className="container">
      <div className="py-4">
        <table className="table border shadow">
          <thead>
            <tr>
              <th scope="col">Course ID</th>
              <th scope="col">Course Name</th>
              <th scope="col">Trainer</th>
              <th scope="col">Duration</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => {
              const { courseId, courseName, trainer, durationInWeeks } = course
              return (
                <tr key={index}>
                  <th scope="row">{courseId}</th>
                  <td>{courseName}</td>
                  <td>{trainer}</td>
                  <td>{durationInWeeks}</td>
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

export default Courses
