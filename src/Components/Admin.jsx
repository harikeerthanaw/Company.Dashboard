import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Admin =() => {

    let navigate=useNavigate()

    let [initial , setUpdated] =useState([])

   let handelLogin=async()=>{
    let response=await axios.get(` https://company-dashboard-bo2l.onrender.com/loginDetails`)
    setUpdated(response.data)
}
useEffect(()=>{
    handelLogin()
},[])


 

 
  return (
    <div className='login'>

        <div className="container">
            <h1>User Login Details</h1>
           <div className="box">
             <table>
                <thead>
                    <tr>
                        <th>Name </th>
                        <th>Email  </th>
                        <th>Password  </th>
                    </tr>
                </thead>
                <tbody>
                    {initial.map((elem , index)=>{
                let {UserName , Email , Password} = elem
                return(
                    <tr key={index}>
                        <td>{UserName}</td>
                        <td>{Email}</td>
                        <td>{Password}</td>
                    </tr>
                )
            })}
                </tbody>
            </table>
           </div>
        </div>
        
    </div>
  )
}

export default Admin