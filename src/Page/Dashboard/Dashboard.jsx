import React from "react";
import "./Dashboard.css";
import EmployeeTable from "../../Components/EmployeeTable";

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

        {/* Content */}
        <main className="content">
          <EmployeeTable />
        </main>

      </div>
    </div>
  );
};

export default Dashboard;