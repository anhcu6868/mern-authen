import React, { useContext } from 'react'
import {assets} from '../../assets/assets'
import {Button} from 'antd'
import styles from './Navbar.module.scss'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const TEXT = {
  LOGIN: "Login"
};


const Navbar = () => {
  const navigate = useNavigate()
  const {userData, backendUrl, setUserData, setIsLoggedin} 
  = useContext(AppContext)
  const sendVerificationOtp = async ()=> {
    try {
      axios.defaults.withCredentials = true
      const {data} = await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if(data.success) {
        navigate('/email-verify')
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
      
    }
  }

  const logout = async ()=> {
    try {
      axios.defaults.withCredentials = true
      const {data} = await axios.post(backendUrl + '/api/auth/logout')
      data.success && setIsLoggedin(false)
      data.success && setUserData(false)
      navigate('/')
    } catch (error) {
      toast.error(error.message)

      
    }
  }
  return (
    <div className={styles.headerNavbar}>
      
      <img src={assets.logo} alt="" />
      {
        userData 
        ? <div className='w-8 h-8 flex justify-center items-center 
        rounded-full bg-black text-white relative group'>
          {userData.name[0].toUpperCase()}
            <div className='absolute hidden group-hover:block top-0 right-0
            z-10 text-black rounded pt-10'>
              <ul className='list-none m-0 p-2 bg-gray-100 text-sm'>
                {!userData.isAccountVerified && 
                <li onClick={sendVerificationOtp} className='py-1 px-2 hover:bg-gray-200
                cursor-pointer'>Verify email</li>}
                
                <li onClick={logout} className='py-1 px-2 hover:bg-gray-200
                cursor-pointer pr-10'>Logout</li>
              </ul>

            </div>
          </div> 
        : <Button onClick={() => navigate('/login')} className={styles.NavBtnLogin} size='large' >{TEXT.LOGIN} 
        <img className={styles.arrowLogin} src={assets.arrow_icon} alt="" /></Button>
      }
      

     
    </div>
  )
}

export default Navbar
