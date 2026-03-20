import React, { useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import "./dashboard.css";

const Dashboard = () => {
  const gridRef = useRef();
  const [searchText, setSearchText] = useState("");
  const [selectedRow, setSelectedRow] = useState(null);
  const [rowData] = useState([
    {
      id: 1,
      firstName: "John",
      lastName: "Smith",
      department: "Engineering",
      position: "Senior Developer",
      salary: 95000,
      performanceRating: 4.2,
      projectsCompleted: 12,
      isActive: true,
      location: "New York",
    },
    {
      id: 2,
      firstName: "Emily",
      lastName: "Davis",
      department: "Marketing",
      position: "Marketing Manager",
      salary: 78000,
      performanceRating: 4.5,
      projectsCompleted: 8,
      isActive: true,
      location: "Los Angeles",
    },
    {
      id: 3,
      firstName: "Michael",
      lastName: "Brown",
      department: "Marketing",
      position: "VP Marketing",
      salary: 125000,
      performanceRating: 4.7,
      projectsCompleted: 15,
      isActive: true,
      location: "Los Angeles",
    },
    {
      id: 4,
      firstName: "Sarah",
      lastName: "Johnson",
      department: "Engineering",
      position: "Engineering Manager",
      salary: 115000,
      performanceRating: 4.6,
      projectsCompleted: 18,
      isActive: true,
      location: "New York",
    },
    {
      id: 5,
      firstName: "David",
      lastName: "Wilson",
      department: "Engineering",
      position: "CTO",
      salary: 180000,
      performanceRating: 4.8,
      projectsCompleted: 25,
      isActive: true,
      location: "New York",
    },
    {
      id: 6,
      firstName: "Lisa",
      lastName: "Garcia",
      department: "Sales",
      position: "Sales Representative",
      salary: 65000,
      performanceRating: 3.9,
      projectsCompleted: 6,
      isActive: true,
      location: "Chicago",
    },
    {
      id: 7,
      firstName: "Robert",
      lastName: "Martinez",
      department: "Sales",
      position: "Sales Manager",
      salary: 92000,
      performanceRating: 4.3,
      projectsCompleted: 11,
      isActive: true,
      location: "Chicago",
    },
    {
      id: 8,
      firstName: "Jennifer",
      lastName: "Lee",
      department: "Sales",
      position: "VP Sales",
      salary: 135000,
      performanceRating: 4.6,
      projectsCompleted: 16,
      isActive: true,
      location: "Chicago",
    },
    {
      id: 9,
      firstName: "James",
      lastName: "Anderson",
      department: "HR",
      position: "HR Specialist",
      salary: 58000,
      performanceRating: 4.0,
      projectsCompleted: 7,
      isActive: true,
      location: "Austin",
    },
    {
      id: 10,
      firstName: "Karen",
      lastName: "White",
      department: "HR",
      position: "HR Manager",
      salary: 85000,
      performanceRating: 4.4,
      projectsCompleted: 13,
      isActive: true,
      location: "Austin",
    },
    {
      id: 11,
      firstName: "Alex",
      lastName: "Thompson",
      department: "Engineering",
      position: "Junior Developer",
      salary: 72000,
      performanceRating: 3.8,
      projectsCompleted: 4,
      isActive: true,
      location: "New York",
    },
    {
      id: 12,
      firstName: "Maria",
      lastName: "Rodriguez",
      department: "Finance",
      position: "Financial Analyst",
      salary: 68000,
      performanceRating: 4.1,
      projectsCompleted: 9,
      isActive: true,
      location: "Miami",
    },
    {
      id: 13,
      firstName: "Thomas",
      lastName: "Clark",
      department: "Finance",
      position: "Finance Manager",
      salary: 98000,
      performanceRating: 4.5,
      projectsCompleted: 14,
      isActive: true,
      location: "Miami",
    },
    {
      id: 14,
      firstName: "Amanda",
      lastName: "Taylor",
      department: "Marketing",
      position: "Content Specialist",
      salary: 55000,
      performanceRating: 3.7,
      projectsCompleted: 5,
      isActive: true,
      location: "Los Angeles",
    },
    {
      id: 15,
      firstName: "Ryan",
      lastName: "Miller",
      department: "Engineering",
      position: "DevOps Engineer",
      salary: 88000,
      performanceRating: 4.3,
      projectsCompleted: 10,
      isActive: true,
      location: "Seattle",
    },
    {
      id: 16,
      firstName: "Jessica",
      lastName: "Moore",
      department: "Sales",
      position: "Account Executive",
      salary: 75000,
      performanceRating: 4.0,
      projectsCompleted: 8,
      isActive: false,
      location: "Denver",
    },
    {
      id: 17,
      firstName: "Daniel",
      lastName: "Harris",
      department: "Finance",
      position: "Senior Accountant",
      salary: 73000,
      performanceRating: 4.2,
      projectsCompleted: 12,
      isActive: true,
      location: "Miami",
    },
    {
      id: 18,
      firstName: "Nicole",
      lastName: "Jackson",
      department: "HR",
      position: "Recruiter",
      salary: 62000,
      performanceRating: 3.9,
      projectsCompleted: 6,
      isActive: true,
      location: "Austin",
    },
    {
      id: 19,
      firstName: "Kevin",
      lastName: "Wright",
      department: "Engineering",
      position: "QA Engineer",
      salary: 76000,
      performanceRating: 4.1,
      projectsCompleted: 11,
      isActive: true,
      location: "Seattle",
    },
    {
      id: 20,
      firstName: "Stephanie",
      lastName: "Lopez",
      department: "Marketing",
      position: "Digital Marketing Specialist",
      salary: 64000,
      performanceRating: 3.8,
      projectsCompleted: 7,
      isActive: true,
      location: "Phoenix",
    }
  ]);

  const totalEmployees = rowData.length;
  const activeEmployees = rowData.filter(e => e.isActive).length;
  const avgRating = (
    rowData.reduce((a, b) => a + b.performanceRating, 0) / rowData.length
  ).toFixed(1);

   const columnDefs = useMemo(() => [
    {
      headerName: "Employee",
      children: [
        { field: "firstName"},
    { field: "lastName"}
      ]
    },
    {
      headerName: "Work Info",
      children: [
        { field: "department" },
        { field: "position" },
        { field: "location" }
      ]
    },
    {
      headerName: "Performance",
      children: [
        {
          field: "performanceRating",
          cellStyle: p => ({
            color: p.value > 4.5 ? "#16a34a" : "#111827",
            fontWeight: p.value > 4.5 ? "bold" : "normal"
          })
        },
        { field: "projectsCompleted" }
      ]
    },
    {
      headerName: "Salary",
      field: "salary",
      valueFormatter: p => `$${p.value.toLocaleString()}`
    },
    {
      headerName: "Status",
      field: "isActive",
      cellRenderer: p => (
        <span className={p.value ? "status active" : "status inactive"}>
          {p.value ? "Active" : "Inactive"}
        </span>
      )
    },
  ], []);

  return (
    <div className="dashboard">
      <div className="header">
        <span>Employee Dashboard</span>
      </div>

      <div className="cards">
        <div className="card">Total: {totalEmployees}</div>
        <div className="card">Active: {activeEmployees}</div>
        <div className="card">Avg Rating: {avgRating}</div>
      </div>

      <div className="top-section">
  <div className="chart-card" style={{width: "60%"}}>
    <span>Department Distribution Data</span>
  
  </div>

  <div className="controls-card" style={{display: "flex", alignItems: "center", gap: "20px"}}>
    <input
      className="search"
      placeholder="Search employees..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      style={{padding: "10px 12px", width: "70%", borderRadius: "6px", border: "1px solid #666666"}}
    />

    <button
      className="export-btn"
      onClick={() => gridRef.current.api.exportDataAsCsv()}
    >
      Export CSV
    </button>
  </div>
</div>

      <div className="grid-card">
        <div className="ag-theme-quartz grid">
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            quickFilterText={searchText}
            pagination
            paginationPageSize={8}
            onRowClicked={(e) => setSelectedRow(e.data)}
          />
        </div>
      </div>

      {selectedRow && (
        <div className="modal">
          <div className="modal-content">
            <h3>{selectedRow.firstName} {selectedRow.lastName}</h3>
            <p>Department: {selectedRow.department}</p>
            <p>Position: {selectedRow.position}</p>
            <button onClick={() => setSelectedRow(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;