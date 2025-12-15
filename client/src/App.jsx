import React from 'react'
import 'antd/dist/reset.css';
import {Routes, Route} from 'react-router-dom'
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import EmailVerify from "./pages/EmailVerify/EmailVerify";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import {ToastContainer} from 'react-toastify';

const App = () => {
  return (
    <>
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/email-verify' element={<EmailVerify/>}/>
        <Route path='/reset-password' element={<ResetPassword/>}/>
        {/* <Route path='/testtailwindcss' element={<TestTailwindCSS/>}/> */}
      </Routes>
    </>
    
  )
}

export default App
