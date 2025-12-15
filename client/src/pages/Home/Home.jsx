import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Header from "../../components/Header/Header";
import styles from './Home.module.scss';
const Home = () => {
  return (
    <div className={styles.home}>
      <Navbar/>
      <Header/>
    </div>
  );
};

export default Home;
