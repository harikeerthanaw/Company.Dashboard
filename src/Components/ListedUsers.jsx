import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const ListedUsers = () => {

  // todo : Get users

  let params=useParams()
  let savedId=params.id

   let [apidata , setApiData] =useState([])

  let fetchApi=async()=>{
     let response=await axios.get(` https://company-dashboard-bo2l.onrender.com/saved-users`)
     setApiData(response.data)
  }
  
  useEffect(()=>{
    fetchApi()
  },[])

  // todo : Delete user

   let deleteUser=useNavigate()
   let handelDel=async(id)=>{
   let conf= window.confirm(`Do want to remove the user from Saved`)
   if(conf===true){
    await axios.delete(` https://company-dashboard-bo2l.onrender.com/saved-users/${id}`)
    toast.success('Removed from Saved',{autoClose:1500})
   }
   else{
    toast.error('Failed to remove from saved',{autoClose:1500})
   }

   }

   


  return (
    <div className="saved-users">
      <div className="container">
            <div className="box">
              <table>
                <thead>
                <tr >
                    <th>ID</th>
                    <th>Username</th>
                    <th>Ph.No</th>
                    <th>Company</th>
                </tr>
            
                 </thead>
                 <tbody>
                    
                {apidata.map((elem , index)=>{
                     let {id,username,phone} =elem
                     let{name}=elem.company
                     return(
                          <tr key={index}>
                        <td>{id}</td>
                        <td>{username}</td>
                        <td>{phone}</td>
                        <td>{name}</td>
                        <td><button onClick={()=>{handelDel(id)}}> Delete</button></td>
                    </tr>
                    
                     )
                  })}
                 </tbody>
                    
              </table>


                    
            </div>
                   
      </div>
    </div>
  )}

export default ListedUsers