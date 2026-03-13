import React, { useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { Modal } from "react-bootstrap";
import toast from "react-hot-toast";
import { Formik, Form, Field, ErrorMessage } from "formik";

const LoanAdvanceManagementPage = () => {

    const [loans, setLoans] = useState([
        {
            id: 1,
            employeeId: "EMP001",
            loanType: "Personal Loan",
            loanAmount: "50000",
            interestRate: "5%",
            emiAmount: "2500",
            emiStartDate: "2025-01-01",
            emiEndDate: "2026-12-01",
            loanStatus: "Active",
            remainingBalance: "30000"
        }
    ]);

    const [showModal, setShowModal] = useState(false);
    const [editingLoan, setEditingLoan] = useState(null);

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    });

    const [formData, setFormData] = useState({
        employeeId: "",
        loanType: "",
        loanAmount: "",
        interestRate: "",
        emiAmount: "",
        emiStartDate: "",
        emiEndDate: "",
        loanStatus: "",
        remainingBalance: ""
    });

    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const resetForm = () => {
        setFormData({
            employeeId: "",
            loanType: "",
            loanAmount: "",
            interestRate: "",
            emiAmount: "",
            emiStartDate: "",
            emiEndDate: "",
            loanStatus: "",
            remainingBalance: ""
        });
        setEditingLoan(null);
    };

    const openCreate = () => {
        resetForm();
        setShowModal(true);
    };

    const openEdit = (loan) => {
        setEditingLoan(loan);
        setFormData(loan);
        setShowModal(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSave = () => {

        if (!formData.employeeId) {
            toast.error("Employee ID is required");
            return;
        }

        if (editingLoan) {

            const updated = loans.map((l) =>
                l.id === editingLoan.id ? { ...l, ...formData } : l
            );

            setLoans(updated);
            toast.success("Loan updated");

        } else {

            const newLoan = {
                id: Date.now(),
                ...formData,
            };

            setLoans([...loans, newLoan]);
            toast.success("Loan added");

        }

        setShowModal(false);
        resetForm();
    };

    const handleDelete = (id) => {
        setLoans(loans.filter((l) => l.id !== id));
        toast.success("Loan deleted");
    };

    const indexOfLast = page * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;

    const sortedData = [...loans].sort((a, b) => {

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
    const totalPages = Math.ceil(loans.length / rowsPerPage);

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
                <BreadCrumb subLabel="HR" pageTitle="Loan & Advance Management" />

                <button className="btn btn-primary" onClick={openCreate}>
                    + Add Loan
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

                                    <th>Employee ID {renderSortArrows("employeeId")}</th>

                                    <th>Loan Type {renderSortArrows("loanType")}</th>

                                    <th>Loan Amount {renderSortArrows("loanAmount")}</th>

                                    <th>Interest Rate {renderSortArrows("interestRate")}</th>

                                    <th>EMI Amount {renderSortArrows("emiAmount")}</th>

                                    <th>Loan Status {renderSortArrows("loanStatus")}</th>

                                    <th>Remaining Balance {renderSortArrows("remainingBalance")}</th>

                                    <th>Actions</th>

                                </tr>

                            </thead>

                            <tbody>

                                {currentData.map((loan, index) => (

                                    <tr key={loan.id}>

                                        <td>{indexOfFirst + index + 1}</td>

                                        <td>{loan.employeeId}</td>

                                        <td>{loan.loanType}</td>

                                        <td>{loan.loanAmount}</td>

                                        <td>{loan.interestRate}</td>

                                        <td>{loan.emiAmount}</td>

                                        <td>{loan.loanStatus}</td>

                                        <td>{loan.remainingBalance}</td>

                                        <td>

                                            <ul className="list-inline m-0">

                                                <li className="list-inline-item">

                                                    <span
                                                        title="Edit"
                                                        className="avtar avtar-s btn-link-success btn-pc-default"
                                                        onClick={() => openEdit(loan)}
                                                    >
                                                        <i className="ti ti-pencil f-18" />
                                                    </span>

                                                </li>

                                                <li className="list-inline-item">

                                                    <span
                                                        title="Delete"
                                                        className="avtar avtar-s btn-link-secondary btn-pc-default"
                                                        onClick={() => handleDelete(loan.id)}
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

            {/* MODAL */}

            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">

                <Modal.Header closeButton>
                    <Modal.Title>
                        {editingLoan ? "Edit Loan" : "Add Loan"}
                    </Modal.Title>
                </Modal.Header>

                <Formik
                    enableReinitialize
                    initialValues={formData}
                    onSubmit={(values) => handleSave(values)}
                >
                    {({ isSubmitting }) => (

                        <Form>

                            <Modal.Body>

                                <div className="row g-3">

                                    {/* Employee ID */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="employeeId"
                                                className="form-control"
                                                placeholder="Employee ID"
                                            />
                                            <label>Employee</label>
                                        </div>
                                        <ErrorMessage name="employeeId" component="div" className="text-danger" />
                                    </div>

                                    {/* Loan Type */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="loanType"
                                                className="form-control"
                                                placeholder="Loan Type"
                                            />
                                            <label>Loan Type</label>
                                        </div>
                                    </div>

                                    {/* Loan Amount */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="loanAmount"
                                                className="form-control"
                                                placeholder="Loan Amount"
                                            />
                                            <label>Loan Amount</label>
                                        </div>
                                    </div>

                                    {/* Interest Rate */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="interestRate"
                                                className="form-control"
                                                placeholder="Interest Rate"
                                            />
                                            <label>Interest Rate</label>
                                        </div>
                                    </div>

                                    {/* EMI Amount */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="emiAmount"
                                                className="form-control"
                                                placeholder="EMI Amount"
                                            />
                                            <label>EMI Amount</label>
                                        </div>
                                    </div>

                                    {/* EMI Start Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="emiStartDate"
                                                className="form-control"
                                            />
                                            <label>EMI Start Date</label>
                                        </div>
                                    </div>

                                    {/* EMI End Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="emiEndDate"
                                                className="form-control"
                                            />
                                            <label>EMI End Date</label>
                                        </div>
                                    </div>

                                    {/* Loan Status */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                as="select"
                                                name="loanStatus"
                                                className="form-select"
                                            >
                                                <option value="">Loan Status</option>
                                                <option value="Active">Active</option>
                                                <option value="Closed">Closed</option>
                                                <option value="Pending">Pending</option>
                                            </Field>
                                            <label>Loan Status</label>
                                        </div>
                                    </div>

                                    {/* Remaining Balance */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="remainingBalance"
                                                className="form-control"
                                                placeholder="Remaining Balance"
                                            />
                                            <label>Remaining Balance</label>
                                        </div>
                                    </div>

                                </div>

                            </Modal.Body>

                            <Modal.Footer>

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                    disabled={isSubmitting}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={isSubmitting}
                                >
                                    {editingLoan ? "Update Loan" : "Save Loan"}
                                </button>

                            </Modal.Footer>

                        </Form>

                    )}
                </Formik>

            </Modal>

        </>
    );
};

export default LoanAdvanceManagementPage;