import React, { useMemo, useState, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";
import {
  ModuleRegistry,
  AllCommunityModule
} from "ag-grid-community";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import "./EmployeeTable.css";

ModuleRegistry.registerModules([AllCommunityModule]);

const EmployeeTable = () => {
  const [searchText, setSearchText] = useState("");
  const [rowData, setRowData] = useState([]);

  useEffect(() => {
    fetch("./employees.json")
      .then((response) => response.json())
      .then((data) => setRowData(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const columnDefs = useMemo(() => [
    { headerName: "Employee Name", field: "name", flex: 1, minWidth: 150, sortable: true, sort: "asc" },
    { headerName: "Email Address", field: "email", flex: 1.5, minWidth: 220, sortable: true,  },
    { headerName: "Experience (Years)", field: "experience", flex: 1, minWidth: 150, sortable: true },
    {
      headerName: "Technical Skills",
      field: "skills",
      flex: 2,
      minWidth: 250,
      sortable: true,
      valueFormatter: (params) => params.value.join(", "),
      getQuickFilterText: (params) => params.value.join(" ")
    },
    { headerName: "Work Location", field: "location", flex: 1, minWidth: 150, sortable: true }
  ], []);

  return (
    <div className="page-container">
      
      <div className="table-header">
        <h2>Employee Directory</h2>

        <input
          type="text"
          placeholder="Search by skills..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Grid */}
      <div className="ag-theme-quartz custom-grid">
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          quickFilterText={searchText}
          pagination={true}
          paginationPageSize={20}
          animateRows={true}
        />
      </div>
    </div>
  );
};

export default EmployeeTable;