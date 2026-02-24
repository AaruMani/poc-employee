import React from "react";
import "./Dashboard.css";
import EmployeeTable from "../../Components/EmployeeTable";
import EmployeeCharts from "../../Components/EmployeeCharts";

const Dashboard = () => {
  return (
    <div className="dashboard-container">

      <div className="main-section">
        <header className="navbar">
          <h2 className="logo">EmpData</h2>
          <div className="profile">
            <span>Welcome, Admin</span>
            <div className="avatar">A</div>
          </div>
        </header>

        <main className="content">
          <EmployeeCharts />
          <EmployeeTable />
        </main>

      </div>
    </div>
  );
};

export default Dashboard;