import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const Users = () => {

  let { id } = useParams()

  let [apidata, setApiData] = useState({})
  let fetchApi = async () => {
    let response = await axios.get(` https://company-dashboard-bo2l.onrender.com/details/${id}`)
    setApiData(response.data)
  }

  useEffect(() => {
    fetchApi()
  }, [id])

  let Nav = useNavigate()
  let svdUser = () => {

  }

  let saved = async (id) => {
    let conf = window.confirm(`Do you want to Save the User`)
    if (conf === true) {
      let Api = await axios.post(` https://company-dashboard-bo2l.onrender.com/saved-users`, apidata)
      toast.success('Successfully Saved', { autoClose: 1500 })
    }
    else {
      toast.error('User didnt saved', { autoClose: 1500 })
    }
  }

  let backNav=useNavigate()
 



  return (
    <div className="users">
      <div className="container">
        <div className="cards">
          <li className="comp-name">Comapny : {apidata.company?.name}</li>
          <li className="username">Username :  {apidata.username} </li>
          <li className="name">Name : {apidata.name}</li>
          <li className="email">Email :  {apidata.email} </li>
          <li className="phone">Ph.no : {apidata.phone} </li>
          <li className="website">Website : <a href={`http://${apidata.website}`} target="_blank" rel="noopener noreferrer"> {apidata.website}</a> </li>
          <li className="address">Address : {apidata.address?.suite} , {apidata.address?.street} , {apidata.address?.city} - {apidata.address?.zipcode} </li>
          <div className="btns">
            <div className="save-user">
              <button onClick={() => { saved(id) }} ><i className="fa-solid fa-bookmark" title='Save'></i> </button>
            </div>
            <div className="edit-user">
              <button title="Back" onClick={()=>backNav('/home')}>
                <i className="fa-solid fa-chevron-left"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Users


//{bool ? <i className="fa-regular fa-bookmark"></i> : <i className="fa-solid fa-bookmark"></i>}