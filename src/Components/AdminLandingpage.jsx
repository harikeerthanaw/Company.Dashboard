import React from 'react'
import { useNavigate } from 'react-router-dom'

const AdminLandingpage = () => {

  let navigation=useNavigate()


  let userlogin=()=>{
    navigation('/admin')
  }

  let addUser=()=>{
    navigation('/adduser')
  }

  return (
    <div className="admin-container">
        <div className="box">
            <i className="fa-solid fa-users"></i>
            <h3> Logins</h3>
            <p>View registered user login details</p>
            <button className='user-login' onClick={userlogin}>View Logins</button>
        </div>
       
        <div className="box">
            <i className="fa-solid fa-user-plus"></i>
            <h3>Add User</h3>
            <p>Add new users to the dashboard</p>
            <button className='user-login' onClick={addUser}>Add User</button>
        </div>
    </div>
  )
}

export default AdminLandingpage