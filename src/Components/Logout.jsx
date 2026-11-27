import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../assets/Style/style.scss'
import axios from 'axios'

const Logout = () => {

  let [initial, setUpdated] = useState({
    Role: "User",
    UserName: "",
    Email: "",
    Password: ""
  })

  let handelInput = (e) => {
    let key = e.target.name
    let val = e.target.value

    setUpdated({
      ...initial,
      [key]: val
    })
  }

  let navigate = useNavigate()

  let handelSubmit = async (e) => {
    e.preventDefault()

    // Check whether all fields are filled
    if (
      !initial.UserName.trim() ||
      !initial.Email.trim() ||
      !initial.Password.trim() ||
      !initial.Role
    ) {
      alert("Please fill in all the details")
      return
    }

    try {
      let response = await axios.post(
       `https://company-dashboard-bo2l.onrender.com/loginDetails`,
        initial
      )

      console.log(response.data)

      if (initial.Role === "User") {
        navigate('/home')
      }
      else if (initial.Role === "Admin") {
        navigate('/adminlandingpage')
      }
    }
    catch (error) {
      console.log(error)
      alert("Login failed. Please try again.")
    }
  }

  return (
    <div className='logout-page'>

      <div className="box">
        <h1>Company Dashboard</h1>

        <form onSubmit={handelSubmit}>

          <select
            className='role'
            name="Role"
            value={initial.Role}
            onChange={handelInput}
            required
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>

          <input
            type="text"
            placeholder='UserName'
            onChange={handelInput}
            value={initial.UserName}
            name='UserName'
            required
          />

          <input
            type="email"
            placeholder='Enter email'
            onChange={handelInput}
            value={initial.Email}
            name="Email"
            required
          />

          <input
            type="password"
            placeholder='Password'
            onChange={handelInput}
            value={initial.Password}
            name="Password"
            required
          />

          <button type="submit">Submit</button>

        </form>
      </div>

    </div>
  )
}

export default Logout