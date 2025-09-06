import React from "react";
import "../Home/home.scss";
import Sidebar from "../Components/Sidebar/Sidebar";
import Navbar from "../Components/Navbar/Navbar";
import Widgets from "../widgets/widget";
const Home = () => {
  return (
    <div className="home">
      <Sidebar></Sidebar>
      <div className="home_container">
        <Navbar></Navbar>
        <div className="widgets">
          <Widgets></Widgets>
          <Widgets></Widgets>
          <Widgets></Widgets>
          <Widgets></Widgets>
        </div>
      </div>
    </div>
  );
};

export default Home;
 