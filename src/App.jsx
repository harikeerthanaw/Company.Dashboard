import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Index from './Components/Index'
import Users from './Components/Users'
import Footer from './Components/Footer'
import ListedUsers from './Components/ListedUsers'
import Logout from './Components/Logout'
import Admin from './Components/Admin'
import AdminHeader from './Components/AdminHeader'
import AdminLandingpage from './Components/AdminLandingpage'
import AdminFooter from './AdminFooter'
import AdminAbout from './Components/AdminAbout'
import AddUser from './Components/AddUser'

function App() {

  let location=useLocation()

  if (location.pathname === '/')
    return(
  <Routes>
    <Route element={<Logout/>} path='/'/>
  </Routes>
    )
     return (
    <>
    {location.pathname === '/adminlandingpage' || location.pathname === '/admin'  || location.pathname === '/about' || location.pathname === '/adduser' ? <AdminHeader/>:
    location.pathname !== '/' && <Header/>}
    <Routes>
      
      <Route element={<Index/>} path='/home'/>
      <Route element={<Users/>} path='/users/:id'/>
      <Route element={<ListedUsers/>} path='/listedusers/'/>
      <Route element={<Admin />} path='/admin' />
      <Route element={<AdminLandingpage/>} path='/adminlandingpage' />
      <Route element={<AdminFooter/>} path='/adminfooter' />
      <Route element={<AdminAbout />} path='/about' />
      <Route element={<AddUser />} path='/adduser' />

    </Routes>
    {location.pathname === '/adminlandingpage' || location.pathname === '/admin' || location.pathname === '/about' || location.pathname === '/adduser'? <AdminFooter/> :
    location.pathname !== '/' &&  <Footer/>
  }
    </>
  )
  

 
}

export default App
