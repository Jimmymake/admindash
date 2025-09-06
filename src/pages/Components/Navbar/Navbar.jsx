import React from "react";
import "./Navbar.scss";
import {
  FullscreenOutlined,
  LanguageOutlined,
  ListOutlined,
  MessageOutlined,
  NotificationAddOutlined,
  SearchOutlined,
} from "@mui/icons-material";
import { Switch } from "@mui/material";

function Navbar() {
  return (
    <div className="navbar">
      <div className="navbarcontainer">
        <div className="search">
          <input type="text" placeholder="search" />{" "}
          <SearchOutlined></SearchOutlined>
        </div>
      </div>

      <div className="items">
        <div className="item">
          <LanguageOutlined className="icon"></LanguageOutlined>

          <span>English </span>
        </div>
        <div className="item">
          <Switch defaultChecked className="icon"></Switch>
        </div>

        <div className="item">
          <FullscreenOutlined className="icon"></FullscreenOutlined>
        </div>

        <div className="item">
          <NotificationAddOutlined className="icons"></NotificationAddOutlined>
          <div className="counter">3</div>
        </div>
        <div className="item">
          <MessageOutlined className="icons"></MessageOutlined>
          <span className="counter">4</span>
        </div>
        <div className="item">
          <ListOutlined className="icons"></ListOutlined>
        </div>
        <div className="item">
          <img className="imgprofile" src="/assets/person/person3.jpg" alt="image" />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
