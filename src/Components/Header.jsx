import React, { useState } from 'react'
import '../assets/Style/style.scss'
import { useNavigate } from 'react-router-dom'

const Header = () => {

  let navigate = useNavigate()

  let [search, setSearch] = useState('')

  let searchCompany = () => {
    window.dispatchEvent(
      new CustomEvent('companySearch', { detail: search })
    )
  }

  let homeNav = () => {
    setSearch('')
    window.dispatchEvent(
      new CustomEvent('companySearch', { detail: '' })
    )
    navigate('/home')
  }

  let savedUsers = () => {
    navigate('/listedusers')
  }   

  let NaviLog = () => {
    navigate('/')
  }

  return (
    <div className='header-part'>
      <div className="container">

        <div className="logo" onClick={homeNav}>
          <img src="/Images/logo1.png" />
        </div>

        <div className="search">
          <input
            type="text"
            placeholder='Search Company Names'
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              window.dispatchEvent(
                new CustomEvent('companySearch', {
                  detail: e.target.value
                })
              )
            }}
          />

          <button onClick={searchCompany}>
            <i className='fa-solid fa-magnifying-glass'></i>
          </button>
        </div>

        <div className="log">
          <li className='home' onClick={homeNav}>Home</li>
          <li className='svd-users' onClick={savedUsers}>Saved Users</li>
          <li className='logout' onClick={NaviLog}>Logout</li>
        </div>

      </div>
    </div>
  )
}

export default Header