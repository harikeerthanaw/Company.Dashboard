import React, { use, useState } from 'react'
import '../assets/Style/style.scss'
import { useNavigate } from 'react-router-dom'

const AdminHeader = () => {

    let navigate = useNavigate()

    
    let NaviLog = () => {
        navigate('/')
    }

   let homeNav =()=>{
    navigate('/adminlandingpage')
   }

   let about =()=>{
    navigate('/about')
   }

    return (
        <div className='adminheader-part'>
            <div className="container">

                <div className="logo" onClick={homeNav}>
                    <img src="/Images/logo1.png" />
                </div>
                <div className="log">
                    <li className='home' onClick={homeNav}>Home</li>

                    <li className='about' onClick={about}>About</li>
                    
                    <li className='admin-logout' onClick={NaviLog}>Logout</li>
                </div>

            </div>
        </div>
    )
}

export default AdminHeader