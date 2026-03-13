import React, { useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { Modal } from "react-bootstrap";
import toast from "react-hot-toast";
import { Formik, Form, Field, ErrorMessage } from "formik";

const ExitOffboardingPage = () => {

    const [records, setRecords] = useState([
        {
            id: 1,
            employeeId: "EMP001",
            resignationDate: "2025-03-01",
            lastWorkingDay: "2025-03-31",
            exitReason: "Career Growth",
            exitInterviewNotes: "Good employee",
            assetReturnStatus: "Returned",
            finalSettlementAmount: "50000",
            experienceLetterIssued: "Yes"
        }
    ]);

    const [showModal, setShowModal] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    });

    const [formData, setFormData] = useState({
        employeeId: "",
        resignationDate: "",
        lastWorkingDay: "",
        exitReason: "",
        exitInterviewNotes: "",
        assetReturnStatus: "",
        finalSettlementAmount: "",
        experienceLetterIssued: "",
    });

    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const resetForm = () => {
        setFormData({
            employeeId: "",
            resignationDate: "",
            lastWorkingDay: "",
            exitReason: "",
            exitInterviewNotes: "",
            assetReturnStatus: "",
            finalSettlementAmount: "",
            experienceLetterIssued: "",
        });
        setEditingRecord(null);
    };

    const openCreate = () => {
        resetForm();
        setShowModal(true);
    };

    const openEdit = (data) => {
        setEditingRecord(data);
        setFormData(data);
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

        if (editingRecord) {

            const updated = records.map((r) =>
                r.id === editingRecord.id ? { ...r, ...formData } : r
            );

            setRecords(updated);
            toast.success("Exit record updated");

        } else {

            const newRecord = {
                id: Date.now(),
                ...formData,
            };

            setRecords([...records, newRecord]);
            toast.success("Exit record added");
        }

        setShowModal(false);
        resetForm();
    };

    const handleDelete = (id) => {
        setRecords(records.filter((r) => r.id !== id));
        toast.success("Deleted successfully");
    };

    const indexOfLast = page * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;

    const sortedData = [...records].sort((a, b) => {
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
    const totalPages = Math.ceil(records.length / rowsPerPage);

    const renderSortArrows = (key) => (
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
                <BreadCrumb subLabel="HR" pageTitle="Exit / Offboarding Management" />
                <button className="btn btn-primary" onClick={openCreate}>
                    + Add Exit Record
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

                                    <th>Employee  {renderSortArrows("employeeId")}</th>
                                    <th>Resignation Date {renderSortArrows("resignationDate")}</th>
                                    <th>Last Working Day {renderSortArrows("lastWorkingDay")}</th>
                                    <th>Exit Reason {renderSortArrows("exitReason")}</th>
                                    <th>Asset Return Status {renderSortArrows("assetReturnStatus")}</th>
                                    <th>Settlement Amount {renderSortArrows("finalSettlementAmount")}</th>
                                    <th>Experience Letter {renderSortArrows("experienceLetterIssued")}</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {currentData.map((row, index) => (

                                    <tr key={row.id}>

                                        <td>{indexOfFirst + index + 1}</td>
                                        <td>{row.employeeId}</td>
                                        <td>{row.resignationDate}</td>
                                        <td>{row.lastWorkingDay}</td>
                                        <td>{row.exitReason}</td>
                                        <td>{row.assetReturnStatus}</td>
                                        <td>{row.finalSettlementAmount}</td>
                                        <td>{row.experienceLetterIssued}</td>

                                        <td>

                                            <ul className="list-inline m-0">

                                                <li className="list-inline-item">
                                                    <span
                                                        className="avtar avtar-s btn-link-success btn-pc-default"
                                                        onClick={() => openEdit(row)}
                                                    >
                                                        <i className="ti ti-pencil f-18" />
                                                    </span>
                                                </li>

                                                <li className="list-inline-item">
                                                    <span
                                                        className="avtar avtar-s btn-link-secondary btn-pc-default"
                                                        onClick={() => handleDelete(row.id)}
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
                        {editingRecord ? "Edit Exit Record" : "Add Exit Record"}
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
                                            <label>Employee </label>
                                        </div>
                                        <ErrorMessage name="employeeId" component="div" className="text-danger" />
                                    </div>

                                    {/* Resignation Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="resignationDate"
                                                className="form-control"
                                                placeholder="Resignation Date"
                                            />
                                            <label>Resignation Date</label>
                                        </div>
                                    </div>

                                    {/* Last Working Day */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="lastWorkingDay"
                                                className="form-control"
                                                placeholder="Last Working Day"
                                            />
                                            <label>Last Working Day</label>
                                        </div>
                                    </div>

                                    {/* Exit Reason */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="exitReason"
                                                className="form-control"
                                                placeholder="Exit Reason"
                                            />
                                            <label>Exit Reason</label>
                                        </div>
                                    </div>

                                    {/* Exit Interview Notes */}
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <Field
                                                as="textarea"
                                                name="exitInterviewNotes"
                                                className="form-control"
                                                placeholder="Exit Interview Notes"
                                                style={{ height: "60px" }}
                                            />
                                            <label>Exit Interview Notes</label>
                                        </div>
                                    </div>

                                    {/* Asset Return Status */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                as="select"
                                                name="assetReturnStatus"
                                                className="form-select"
                                            >
                                                <option value="">Select Asset Status</option>
                                                <option value="Returned">Returned</option>
                                                <option value="Pending">Pending</option>
                                            </Field>
                                            <label>Asset Return Status</label>
                                        </div>
                                    </div>

                                    {/* Final Settlement */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="finalSettlementAmount"
                                                className="form-control"
                                                placeholder="Final Settlement Amount"
                                            />
                                            <label>Final Settlement Amount</label>
                                        </div>
                                    </div>

                                    {/* Experience Letter */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                as="select"
                                                name="experienceLetterIssued"
                                                className="form-select"
                                            >
                                                <option value="">Experience Letter Issued</option>
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                            </Field>
                                            <label>Experience Letter Issued</label>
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
                                    {editingRecord ? "Update Exit Record" : "Save Exit Record"}
                                </button>

                            </Modal.Footer>

                        </Form>
                    )}
                </Formik>

            </Modal>

        </>
    );
};

export default ExitOffboardingPage;