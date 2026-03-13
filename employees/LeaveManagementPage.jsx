import BreadCrumb from "../../components/BreadCrumb";
import toast from "react-hot-toast";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LeaveManagement = () => {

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

    const [leaves, setLeaves] = useState([
        {
            employee: "Rajesh Kumar",
            employeeId: "EMP101",
            leaveType: "Sick Leave",
            startDate: "2026-03-01",
            endDate: "2026-03-03",
            totalDays: 3,
            status: "Approved",
        },
        {
            employee: "Anita Desai",
            employeeId: "EMP102",
            leaveType: "Casual Leave",
            startDate: "2026-03-10",
            endDate: "2026-03-12",
            totalDays: 2,
            status: "Pending",
        },
    ]);

    const filteredLeaves = leaves.filter((leave) => {
        const q = filters.search.toLowerCase();

        return (
            leave.employee.toLowerCase().includes(q) ||
            leave.employeeId.toLowerCase().includes(q) ||
            leave.leaveType.toLowerCase().includes(q)
        );
    });

    const sortedLeaves = [...filteredLeaves];

    if (sortConfig.key) {
        sortedLeaves.sort((a, b) => {
            let aValue = a[sortConfig.key] || "";
            let bValue = b[sortConfig.key] || "";

            if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;

            return 0;
        });
    }

    const handleDelete = (id) => {
        toast.success(`Leave request ${id} deleted`);
    };

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-2">

                <BreadCrumb subLabel="HR Management" pageTitle="Leave Management" />

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/LeaveManagementModel")}
                >
                    <i className="ti ti-plus me-1"></i> Apply Leave
                </button>

            </div>

            <div className="card">

                <div className="card-body">

                    <div style={{ maxWidth: "200px" }} className="mb-3">
                        <input
                            type="search"
                            className="form-control"
                            placeholder="Search Leave"
                            value={filters.search}
                            onChange={(e) => setFilters({ search: e.target.value })}
                        />
                    </div>

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="bg-light">

                                <tr>

                                    <th>S.No</th>

                                    <th onClick={() => handleSort("employee")} style={{ cursor: "pointer" }}>
                                        Employee {renderSortIcons("employee")}
                                    </th>

                                    <th onClick={() => handleSort("employeeId")} style={{ cursor: "pointer" }}>
                                        Employee ID {renderSortIcons("employeeId")}
                                    </th>

                                    <th onClick={() => handleSort("leaveType")} style={{ cursor: "pointer" }}>
                                        Leave Type {renderSortIcons("leaveType")}
                                    </th>

                                    <th onClick={() => handleSort("startDate")} style={{ cursor: "pointer" }}>
                                        Start Date {renderSortIcons("startDate")}
                                    </th>

                                    <th onClick={() => handleSort("endDate")} style={{ cursor: "pointer" }}>
                                        End Date {renderSortIcons("endDate")}
                                    </th>

                                    <th onClick={() => handleSort("totalDays")} style={{ cursor: "pointer" }}>
                                        Total Days {renderSortIcons("totalDays")}
                                    </th>

                                    <th onClick={() => handleSort("status")} style={{ cursor: "pointer" }}>
                                        Status {renderSortIcons("status")}
                                    </th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {sortedLeaves.map((leave, index) => (

                                    <tr key={index}>

                                        <td>{index + 1}</td>

                                        <td className="fw-bold">{leave.employee}</td>

                                        <td>{leave.employeeId}</td>

                                        <td>{leave.leaveType}</td>

                                        <td>{leave.startDate}</td>

                                        <td>{leave.endDate}</td>

                                        <td>{leave.totalDays}</td>

                                        <td>
                                            <span
                                                className={`badge ${leave.status === "Approved"
                                                    ? "bg-light-success"
                                                    : leave.status === "Pending"
                                                        ? "bg-light-warning"
                                                        : "bg-light-danger"
                                                    }`}
                                            >
                                                {leave.status}
                                            </span>
                                        </td>

                                        <td>

                                            <div className="d-inline-flex align-items-center gap-0">

                                                <span
                                                    className="avtar avtar-s action-view"
                                                    onClick={() =>
                                                        navigate(`/hrmanagement/leavedetails/${leave.employeeId}`, {
                                                            state: leave,
                                                        })
                                                    }
                                                >
                                                    <i className="ti ti-eye f-18"></i>
                                                </span>

                                                <span
                                                    className="avtar avtar-s action-edit"
                                                    onClick={() =>
                                                        navigate(`/hrmanagement/editleave/${leave.employeeId}`, {
                                                            state: leave,
                                                        })
                                                    }
                                                >
                                                    <i className="ti ti-pencil f-18"></i>
                                                </span>

                                                <span
                                                    className="avtar avtar-s action-delete"
                                                    onClick={() => handleDelete(leave.employeeId)}
                                                >
                                                    <i className="ti ti-trash f-18"></i>
                                                </span>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                                {filteredLeaves.length === 0 && (
                                    <tr>
                                        <td colSpan="8" className="text-center text-muted">
                                            No Leave Requests Found
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        </>
    );
};

export default LeaveManagement;