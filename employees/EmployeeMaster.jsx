import BreadCrumb from "../../components/BreadCrumb";
import toast from "react-hot-toast";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const EmployeeMaster = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ search: "" });
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });

  const handleSort = (key) => {
    let direction = "asc";

    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    setSortConfig({ key, direction });
  };

  const renderSortIcons = (key) => (
    <span className="ms-1">
      <span
        style={{
          cursor: "pointer",
          color:
            sortConfig.key === key && sortConfig.direction === "asc"
              ? "#000"
              : "#ccc",
        }}
        onClick={() => setSortConfig({ key, direction: "asc" })}
      >
        ↑
      </span>
      <span
        style={{
          cursor: "pointer",
          color:
            sortConfig.key === key && sortConfig.direction === "desc"
              ? "#000"
              : "#ccc",
          marginLeft: "2px",
        }}
        onClick={() => setSortConfig({ key, direction: "desc" })}
      >
        ↓
      </span>
    </span>
  );

  const [employees, setEmployees] = useState([
    {
      id: "E-101",
      name: "Rajesh Kumar",
      role: "Plant Manager",
      dept: "Operations",
      salary: "₹ 120000",
      status: "Active",
    },
    {
      id: "E-102",
      name: "Suresh Patil",
      role: "Production Super",
      dept: "Production",
      salary: "₹ 65000",
      status: "Active",
    },
    {
      id: "E-103",
      name: "Anita Desai",
      role: "QC Chemist",
      dept: "Quality",
      salary: "₹ 45000",
      status: "On Leave",
    },
    {
      id: "E-104",
      name: "John Smith",
      role: "Store Keeper",
      dept: "Inventory",
      salary: "₹ 35000",
      status: "Active",
    },
  ]);

  const filteredEmployees = employees.filter((emp) => {
    const q = filters.search.toLowerCase();
    return (
      emp.id.toLowerCase().includes(q) ||
      emp.name.toLowerCase().includes(q) ||
      emp.role.toLowerCase().includes(q) ||
      emp.dept.toLowerCase().includes(q)
    );
  });

  const sortedEmployees = [...filteredEmployees];

  if (sortConfig.key) {
    sortedEmployees.sort((a, b) => {
      let aValue = a[sortConfig.key] || "";
      let bValue = b[sortConfig.key] || "";

      if (sortConfig.key === "salary") {
        aValue = parseInt(aValue.replace(/[^\d]/g, ""));
        bValue = parseInt(bValue.replace(/[^\d]/g, ""));
      }

      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }

  const handleEdit = (emp) => {
    toast.success(`Edit Employee ${emp.name}`);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <BreadCrumb subLabel="HR Management" pageTitle="Employee Master" />

        <button
          className="btn btn-primary"
          onClick={() => navigate("/hrmanagement/addemployee")}
        >
          <i className="ti ti-plus me-1"></i> Add Employee
        </button>
      </div>

      <div className="card">
        <div className="card-body">
          <div style={{ maxWidth: "200px" }} className="mb-3">
            <input
              type="search"
              className="form-control"
              placeholder="Search Employee"
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
            />
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="bg-light">
                <tr>
                  <th
                    onClick={() => handleSort("id")}
                    style={{ cursor: "pointer" }}
                  >
                    ID {renderSortIcons("id")}
                  </th>

                  <th
                    onClick={() => handleSort("name")}
                    style={{ cursor: "pointer" }}
                  >
                    Name {renderSortIcons("name")}
                  </th>

                  <th
                    onClick={() => handleSort("role")}
                    style={{ cursor: "pointer" }}
                  >
                    Role {renderSortIcons("role")}
                  </th>

                  <th
                    onClick={() => handleSort("dept")}
                    style={{ cursor: "pointer" }}
                  >
                    Dept {renderSortIcons("dept")}
                  </th>

                  <th
                    onClick={() => handleSort("salary")}
                    style={{ cursor: "pointer" }}
                  >
                    Salary {renderSortIcons("salary")}
                  </th>

                  <th
                    onClick={() => handleSort("status")}
                    style={{ cursor: "pointer" }}
                  >
                    Status {renderSortIcons("status")}
                  </th>

                  <th className="">Action</th>
                </tr>
              </thead>

              <tbody>
                {sortedEmployees.map((emp, index) => (
                  <tr key={index}>
                    <td>{emp.id}</td>
                    <td className="fw-bold">{emp.name}</td>
                    <td>{emp.role}</td>
                    <td>{emp.dept}</td>
                    <td>{emp.salary}</td>

                    <td>
                      <span
                        className={`badge ${emp.status === "Active"
                          ? "bg-light-success"
                          : "bg-light-warning"
                          }`}
                      >
                        {emp.status}
                      </span>
                    </td>

                    <td className="">
                      <div className="d-inline-flex align-items-center gap-0">
                        <spand
                          className="avtar avtar-s action-view"
                          onClick={() =>
                            navigate(
                              `/hrmanagement/details/${emp.id}`,
                              {
                                state: emp,
                              },
                            )
                          }
                          style={{ cursor: "pointer" }}
                        >
                          <i className="ti ti-eye f-18"></i>
                        </spand>

                        <span
                          className="avtar avtar-s action-edit"
                          onClick={() =>
                            navigate(`/hrmanagement/editemployee/${emp.id}`, {
                              state: emp,
                            })
                          }
                          style={{ cursor: "pointer" }}
                        >
                          <i className="ti ti-pencil f-18"></i>
                        </span>

                        <span
                          className="avtar avtar-s action-delete"
                          onClick={() => handleDelete(emp.id)}
                          style={{ cursor: "pointer" }}
                        >
                          <i className="ti ti-trash f-18"></i>
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredEmployees.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center text-muted">
                      No employees found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="datatable-bottom">
            <div className="datatable-info">Showing 1 to 5 of 6 entries</div>
            <nav className="datatable-pagination">
              <ul className="datatable-pagination-list">
                <li className="datatable-pagination-list-item datatable-hidden datatable-disabled">
                  <button
                    data-page={1}
                    className="datatable-pagination-list-item-link"
                    aria-label="Page 1"
                  >
                    ‹
                  </button>
                </li>
                <li className="datatable-pagination-list-item datatable-active">
                  <button
                    data-page={1}
                    className="datatable-pagination-list-item-link"
                    aria-label="Page 1"
                  >
                    1
                  </button>
                </li>
                <li className="datatable-pagination-list-item">
                  <button
                    data-page={2}
                    className="datatable-pagination-list-item-link"
                    aria-label="Page 2"
                  >
                    2
                  </button>
                </li>
                <li className="datatable-pagination-list-item">
                  <button
                    data-page={2}
                    className="datatable-pagination-list-item-link"
                    aria-label="Page 2"
                  >
                    ›
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeMaster;
