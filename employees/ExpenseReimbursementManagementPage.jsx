import React, { useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { Modal } from "react-bootstrap";
import toast from "react-hot-toast";

const ExpenseReimbursementManagementPage = () => {

    const [expenses, setExpenses] = useState([
        {
            id: 1,
            employeeId: "EMP001",
            expenseDate: "2025-03-01",
            expenseType: "Travel",
            expenseAmount: "1500",
            currency: "INR",
            receipt: "",
            description: "Client meeting travel expense",
            approvalStatus: "Pending",
            paymentStatus: "Unpaid"
        }
    ]);

    const [showModal, setShowModal] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    });

    const [formData, setFormData] = useState({
        employeeId: "",
        expenseDate: "",
        expenseType: "",
        expenseAmount: "",
        currency: "",
        receipt: null,
        description: "",
        approvalStatus: "",
        paymentStatus: ""
    });

    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const resetForm = () => {
        setFormData({
            employeeId: "",
            expenseDate: "",
            expenseType: "",
            expenseAmount: "",
            currency: "",
            receipt: null,
            description: "",
            approvalStatus: "",
            paymentStatus: ""
        });
        setEditingExpense(null);
    };

    const openCreate = () => {
        resetForm();
        setShowModal(true);
    };

    const openEdit = (expense) => {
        setEditingExpense(expense);
        setFormData(expense);
        setShowModal(true);
    };

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        if (name === "receipt") {
            setFormData({ ...formData, receipt: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSave = () => {

        if (!formData.employeeId) {
            toast.error("Employee ID is required");
            return;
        }

        if (editingExpense) {

            const updated = expenses.map((exp) =>
                exp.id === editingExpense.id ? { ...exp, ...formData } : exp
            );

            setExpenses(updated);
            toast.success("Expense updated");

        } else {

            const newExpense = {
                id: Date.now(),
                ...formData,
            };

            setExpenses([...expenses, newExpense]);
            toast.success("Expense added");

        }

        setShowModal(false);
        resetForm();
    };

    const handleDelete = (id) => {
        setExpenses(expenses.filter((exp) => exp.id !== id));
        toast.success("Expense deleted");
    };

    const indexOfLast = page * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;

    const sortedData = [...expenses].sort((a, b) => {

        if (!sortConfig.key) return 0;

        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        if (typeof valA === "string") {
            return sortConfig.direction === "asc"
                ? valA.localeCompare(valB)
                : valB.localeCompare(valA);
        }

        return sortConfig.direction === "asc"
            ? valA - valB
            : valB - valA;
    });

    const currentData = sortedData.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(expenses.length / rowsPerPage);

    const renderSortArrows = (key) => (

        <span className="ms-1">

            <span
                style={{
                    cursor: "pointer",
                    color: sortConfig.key === key && sortConfig.direction === "asc"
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
                    color: sortConfig.key === key && sortConfig.direction === "desc"
                        ? "#000"
                        : "#ccc",
                    marginLeft: "4px",
                }}
                onClick={() => setSortConfig({ key, direction: "desc" })}
            >
                ↓
            </span>

        </span>
    );

    return (
        <>

            {/* HEADER */}

            <div className="d-flex justify-content-between align-items-center mb-3">

                <BreadCrumb subLabel="HR" pageTitle="Expense & Reimbursement Management" />

                <button className="btn btn-primary" onClick={openCreate}>
                    + Add Expense
                </button>

            </div>

            {/* TABLE */}

            <div className="card shadow-sm">
                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-hover">

                            <thead className="table-light">

                                <tr>

                                    <th>SI No</th>

                                    <th>
                                        Department {renderSortArrows("department")}
                                    </th>

                                    <th>
                                        Employee ID {renderSortArrows("employeeId")}
                                    </th>

                                    <th>
                                        Date Range {renderSortArrows("dateRange")}
                                    </th>

                                    <th>
                                        Payroll Month {renderSortArrows("payrollMonth")}
                                    </th>

                                    <th>
                                        Leave Type {renderSortArrows("leaveType")}
                                    </th>

                                    <th>
                                        Attendance Status {renderSortArrows("attendanceStatus")}
                                    </th>

                                    <th>
                                        Report Type {renderSortArrows("reportType")}
                                    </th>

                                    <th>Actions</th>

                                </tr>

                            </thead>

                            <tbody>

                                {currentData.map((expense, index) => (

                                    <tr key={expense.id}>

                                        <td>{indexOfFirst + index + 1}</td>

                                        <td>{expense.employeeId}</td>

                                        <td>{expense.expenseDate}</td>

                                        <td>{expense.expenseType}</td>

                                        <td>{expense.expenseAmount}</td>

                                        <td>{expense.currency}</td>

                                        <td>{expense.approvalStatus}</td>

                                        <td>{expense.paymentStatus}</td>

                                        <td>

                                            <ul className="list-inline m-0">

                                                <li className="list-inline-item">

                                                    <span
                                                        title="Edit"
                                                        className="avtar avtar-s btn-link-success btn-pc-default"
                                                        onClick={() => openEdit(expense)}
                                                    >
                                                        <i className="ti ti-pencil f-18" />
                                                    </span>

                                                </li>

                                                <li className="list-inline-item">

                                                    <span
                                                        title="Delete"
                                                        className="avtar avtar-s btn-link-secondary btn-pc-default"
                                                        onClick={() => handleDelete(expense.id)}
                                                    >
                                                        <i className="ti ti-trash f-18" />
                                                    </span>

                                                </li>

                                            </ul>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                    {/* PAGINATION */}

                    <div className="datatable-bottom">

                        <nav>

                            <ul className="pagination pagination-sm mb-0">

                                <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                                    <button className="page-link" onClick={() => setPage(page - 1)}>‹</button>
                                </li>

                                {[...Array(totalPages)].map((_, i) => (

                                    <li key={i} className={`page-item ${page === i + 1 ? "active" : ""}`}>
                                        <button className="page-link" onClick={() => setPage(i + 1)}>
                                            {i + 1}
                                        </button>
                                    </li>

                                ))}

                                <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
                                    <button className="page-link" onClick={() => setPage(page + 1)}>›</button>
                                </li>

                            </ul>

                        </nav>

                    </div>

                </div>
            </div>

            {/* MODAL */}

            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">

                <Modal.Header closeButton>
                    <Modal.Title>
                        {editingExpense ? "Edit Expense" : "Add Expense"}
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>

                    <div className="row g-3">

                        <div className="col-md-6">
                            <input name="employeeId" placeholder="Employee ID" className="form-control" value={formData.employeeId} onChange={handleChange} />
                        </div>

                        <div className="col-md-6">
                            <input type="date" name="expenseDate" className="form-control" value={formData.expenseDate} onChange={handleChange} />
                        </div>

                        <div className="col-md-6">
                            <input name="expenseType" placeholder="Expense Type" className="form-control" value={formData.expenseType} onChange={handleChange} />
                        </div>

                        <div className="col-md-6">
                            <input name="expenseAmount" placeholder="Expense Amount" className="form-control" value={formData.expenseAmount} onChange={handleChange} />
                        </div>

                        <div className="col-md-6">
                            <input name="currency" placeholder="Currency (INR, USD)" className="form-control" value={formData.currency} onChange={handleChange} />
                        </div>

                        <div className="col-md-6">
                            <input type="file" name="receipt" className="form-control" onChange={handleChange} />
                        </div>

                        <div className="col-md-12">
                            <textarea name="description" placeholder="Description" className="form-control" value={formData.description} onChange={handleChange}></textarea>
                        </div>

                        <div className="col-md-6">
                            <select name="approvalStatus" className="form-control" value={formData.approvalStatus} onChange={handleChange}>
                                <option value="">Approval Status</option>
                                <option value="Pending">Pending</option>
                                <option value="Approved">Approved</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        </div>

                        <div className="col-md-6">
                            <select name="paymentStatus" className="form-control" value={formData.paymentStatus} onChange={handleChange}>
                                <option value="">Payment Status</option>
                                <option value="Paid">Paid</option>
                                <option value="Unpaid">Unpaid</option>
                            </select>
                        </div>

                    </div>

                </Modal.Body>

                <Modal.Footer>

                    <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                        Cancel
                    </button>

                    <button className="btn btn-primary" onClick={handleSave}>
                        Save
                    </button>

                </Modal.Footer>

            </Modal>

        </>
    );
};

export default ExpenseReimbursementManagementPage;