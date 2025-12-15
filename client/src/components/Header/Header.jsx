import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import styles from './Header.module.scss'
import { AppContext } from '../../context/AppContext'

const Header = () => {
  const {userData} = useContext(AppContext)
  return (
    <>
      
        <div className={styles.header}>
          
            <img className={styles.robot} src={assets.robot} alt="" />
            <h1 className={styles.heyDev}>Hey {userData ? userData.name : "Developer"} 
                <img className={styles.handWave} src={assets.hand_wave} alt="" /></h1>
            <h2 className={styles.wellcome}>Wellcome to our app</h2>
        </div>
    </>
  )
}

export default Header
