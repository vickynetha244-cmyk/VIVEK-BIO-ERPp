import BreadCrumb from "../../components/BreadCrumb";
import toast from "react-hot-toast";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AddPayroll from "./AddPayroll";

const PayrollManagement = () => {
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

    const [payrolls] = useState([
        {
            employee: "Rajesh Kumar",
            employeeId: "EMP101",
            payGrade: "A1",
            salaryDate: "01-03-2026",
            basicSalary: "₹50000",
            hra: "₹15000",
            specialAllowance: "₹8000",
            grossSalary: "₹78000",
            totalDeductions: "₹6000",
            netSalary: "₹72000",
            payslip: "Generated",
            paymentStatus: "Paid",
        },
        {
            employee: "Anita Desai",
            employeeId: "EMP102",
            payGrade: "B1",
            salaryDate: "01-03-2026",
            basicSalary: "₹35000",
            hra: "₹10000",
            specialAllowance: "₹5000",
            grossSalary: "₹50000",
            totalDeductions: "₹4000",
            netSalary: "₹46000",
            payslip: "Pending",
            paymentStatus: "Pending",
        },
    ]);

    const filteredPayrolls = payrolls.filter((pay) => {
        const q = filters.search.toLowerCase();
        return (
            pay.employee.toLowerCase().includes(q) ||
            pay.employeeId.toLowerCase().includes(q) ||
            pay.payGrade.toLowerCase().includes(q)
        );
    });

    const sortedPayrolls = [...filteredPayrolls];

    if (sortConfig.key) {
        sortedPayrolls.sort((a, b) => {
            let aValue = a[sortConfig.key] || "";
            let bValue = b[sortConfig.key] || "";

            if (
                sortConfig.key === "grossSalary" ||
                sortConfig.key === "netSalary" ||
                sortConfig.key === "totalDeductions"
            ) {
                aValue = parseInt(aValue.replace(/[^\d]/g, ""));
                bValue = parseInt(bValue.replace(/[^\d]/g, ""));
            }

            if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
            return 0;
        });
    }

    const handleDelete = (id) => {
        toast.success(`Payroll ${id} deleted`);
    };

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-2">
                <BreadCrumb subLabel="HR Management" pageTitle="Payroll Management" />

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/PayrollManagementModel")}
                >
                    <i className="ti ti-plus me-1"></i> Add Payroll
                </button>
            </div>

            <div className="card">
                <div className="card-body">

                    <div style={{ maxWidth: "200px" }} className="mb-3">
                        <input
                            type="search"
                            className="form-control"
                            placeholder="Search Payroll"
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

                                    <th onClick={() => handleSort("payGrade")} style={{ cursor: "pointer" }}>
                                        Pay Grade {renderSortIcons("payGrade")}
                                    </th>

                                    <th onClick={() => handleSort("salaryDate")} style={{ cursor: "pointer" }}>
                                        Salary Effective Date {renderSortIcons("salaryDate")}
                                    </th>

                                    <th onClick={() => handleSort("basicSalary")} style={{ cursor: "pointer" }}>
                                        Basic Salary {renderSortIcons("basicSalary")}
                                    </th>

                                    <th onClick={() => handleSort("hra")} style={{ cursor: "pointer" }}>
                                        HRA {renderSortIcons("hra")}
                                    </th>

                                    <th onClick={() => handleSort("specialAllowance")} style={{ cursor: "pointer" }}>
                                        Special Allowance {renderSortIcons("specialAllowance")}
                                    </th>

                                    <th onClick={() => handleSort("grossSalary")} style={{ cursor: "pointer" }}>
                                        Gross Salary {renderSortIcons("grossSalary")}
                                    </th>

                                    <th onClick={() => handleSort("totalDeductions")} style={{ cursor: "pointer" }}>
                                        Total Deductions {renderSortIcons("totalDeductions")}
                                    </th>

                                    <th onClick={() => handleSort("netSalary")} style={{ cursor: "pointer" }}>
                                        Net Salary {renderSortIcons("netSalary")}
                                    </th>

                                    <th onClick={() => handleSort("payslip")} style={{ cursor: "pointer" }}>
                                        Payslip {renderSortIcons("payslip")}
                                    </th>

                                    <th onClick={() => handleSort("paymentStatus")} style={{ cursor: "pointer" }}>
                                        Payment Status {renderSortIcons("paymentStatus")}
                                    </th>

                                    <th>Action</th>

                                </tr>
                            </thead>

                            <tbody>
                                {sortedPayrolls.map((pay, index) => (
                                    <tr key={index}>

                                        <td>{index + 1}</td>

                                        <td className="fw-bold">{pay.employee}</td>
                                        <td>{pay.employeeId}</td>
                                        <td>{pay.payGrade}</td>
                                        <td>{pay.salaryDate}</td>
                                        <td>{pay.basicSalary}</td>
                                        <td>{pay.hra}</td>
                                        <td>{pay.specialAllowance}</td>
                                        <td>{pay.grossSalary}</td>
                                        <td>{pay.totalDeductions}</td>
                                        <td>{pay.netSalary}</td>

                                        <td>
                                            <span
                                                className={`badge ${pay.payslip === "Generated"
                                                    ? "bg-light-success"
                                                    : "bg-light-warning"
                                                    }`}
                                            >
                                                {pay.payslip}
                                            </span>
                                        </td>

                                        <td>
                                            <span
                                                className={`badge ${pay.paymentStatus === "Paid"
                                                    ? "bg-light-success"
                                                    : "bg-light-warning"
                                                    }`}
                                            >
                                                {pay.paymentStatus}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="d-inline-flex align-items-center gap-0">

                                                <span
                                                    className="avtar avtar-s action-view"
                                                    onClick={() =>
                                                        navigate(`/hrmanagement/payrolldetails/${pay.employeeId}`, {
                                                            state: pay,
                                                        })
                                                    }
                                                    style={{ cursor: "pointer" }}
                                                >
                                                    <i className="ti ti-eye f-18"></i>
                                                </span>

                                                <span
                                                    className="avtar avtar-s action-edit"
                                                    onClick={() =>
                                                        navigate(`/hrmanagement/editpayroll/${pay.employeeId}`, {
                                                            state: pay,
                                                        })
                                                    }
                                                    style={{ cursor: "pointer" }}
                                                >
                                                    <i className="ti ti-pencil f-18"></i>
                                                </span>

                                                <span
                                                    className="avtar avtar-s action-delete"
                                                    onClick={() => handleDelete(pay.employeeId)}
                                                    style={{ cursor: "pointer" }}
                                                >
                                                    <i className="ti ti-trash f-18"></i>
                                                </span>

                                            </div>
                                        </td>

                                    </tr>
                                ))}

                                {filteredPayrolls.length === 0 && (
                                    <tr>
                                        <td colSpan="13" className="text-center text-muted">
                                            No payroll records found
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

export default PayrollManagement;