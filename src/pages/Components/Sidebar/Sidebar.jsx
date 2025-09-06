import React from "react";
import "./Sidebar.scss";
import {
  CalendarMonthOutlined,
  CreditCardOffOutlined,
  Dashboard,
  Delete,
  DiamondOutlined,
  DnsOutlined,
  ExitToAppOutlined,
  InsertChartOutlinedOutlined,
  LocalGroceryStore,
  LocalGroceryStoreOutlined,
  ManageAccountsOutlined,
  NotificationsActiveOutlined,
  Person3Outlined,
  SettingsOutlined,
} from "@mui/icons-material";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="top">
        <span className="logo">DesignMediax</span>
      </div>
      <hr></hr>
      <div className="bottom">
        <ul>
          <p className="title">Main</p>
          <li>
            <Dashboard className="icon"></Dashboard>
            <span>Dashboard</span>
          </li>
          <p className="title">List</p>
          <li>
            <Person3Outlined className="icon"></Person3Outlined>
            <span>Users</span>
          </li>
          <li>
            <LocalGroceryStoreOutlined className="icon"></LocalGroceryStoreOutlined>
            <span>Products</span>
          </li>
          <li>
            <CreditCardOffOutlined className="icon"></CreditCardOffOutlined>
            <span>Orders</span>
          </li>

          <p className="title">Charts</p>
          <li>
            <InsertChartOutlinedOutlined className="icon"></InsertChartOutlinedOutlined>
            <span>Starts</span>
          </li>
          <li>
            <NotificationsActiveOutlined className="icon"></NotificationsActiveOutlined>
            <span>Notification</span>
          </li>
          <p className="title">Services</p>
          <li>
            <DnsOutlined className="icon"></DnsOutlined>
            <span>System Health</span>
          </li>
          <li>
            <SettingsOutlined className="icon"></SettingsOutlined>
            <span>Settings</span>
          </li>
          <li>
            <DnsOutlined className="icon"></DnsOutlined>
            <span>System Health</span>
          </li>
          <p className="title">User Interface</p>
          <li>
            <ManageAccountsOutlined className="icon"></ManageAccountsOutlined>
            <span>Profile</span>
          </li>
          <li>
            <CalendarMonthOutlined className="icon"></CalendarMonthOutlined>
            <span>Calender</span>
          </li>
          <li>
            <DiamondOutlined className="icon"></DiamondOutlined>

            <span>Helper</span>
          </li>
          <li>
            <ExitToAppOutlined className="icon"></ExitToAppOutlined>
            <span>Log Out</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
