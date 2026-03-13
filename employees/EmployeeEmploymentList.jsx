import React, { useState } from "react";
import { Link } from "react-router-dom";
import BreadCrumb from "../../components/BreadCrumb";

const EmployeeEmploymentList = () => {

  const [employees] = useState([
    {
      employeeCode: "EMP001",
      department: "IT",
      designation: "React Developer",
      employmentType: "Full-time",
      joiningDate: "2025-01-10",
      confirmationDate: "2025-04-10",
      workLocation: "Hyderabad",
      reportingManager: "Ravi Kumar",
      employeeStatus: "Active",
    },
    {
      employeeCode: "EMP002",
      department: "HR",
      designation: "HR Manager",
      employmentType: "Contract",
      joiningDate: "2024-05-12",
      confirmationDate: "2024-08-12",
      workLocation: "Bangalore",
      reportingManager: "Suresh",
      employeeStatus: "Probation",
    },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const rowsPerPage = 5;

  const handleSort = (field) => {
    setSortField(field);
  };

  const sortedData = [...employees].sort((a, b) => {
    if (!sortField) return 0;
    return a[sortField].localeCompare(b[sortField]);
  });

  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentEmployees = sortedData.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(employees.length / rowsPerPage);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <BreadCrumb subLabel="Employees" pageTitle="Employment Information" />
      </div>

      <div className="card shadow-sm">
        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-hover">

              <thead>
                <tr>
                  <th>SI No</th>
                  <th onClick={() => handleSort("employeeCode")}>Employee Code</th>
                  <th onClick={() => handleSort("department")}>Department</th>
                  <th onClick={() => handleSort("designation")}>Designation</th>
                  <th>Employment Type</th>
                  <th>Joining Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {currentEmployees.map((emp, index) => (
                  <tr key={index}>
                    <td>{indexOfFirst + index + 1}</td>
                    <td>{emp.employeeCode}</td>
                    <td>{emp.department}</td>
                    <td>{emp.designation}</td>
                    <td>{emp.employmentType}</td>
                    <td>{emp.joiningDate}</td>
                    <td>{emp.employeeStatus}</td>

                    <td>
                      <Link
                        to="/employee-employment-details"
                        state={emp}
                        className="btn btn-sm btn-outline-primary"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          {/* Pagination */}

          <div className="d-flex justify-content-end mt-3">

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`btn btn-sm mx-1 ${
                  currentPage === i + 1
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

          </div>

        </div>
      </div>
    </>
  );
};

export default EmployeeEmploymentList;