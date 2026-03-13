import React, { useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Formik, Form, Field, ErrorMessage } from "formik";

const ReportsFilterPage = () => {

    const navigate = useNavigate();

    const [filters, setFilters] = useState([
        {
            department: "IT",
            employeeId: "EMP001",
            dateRange: "2025-01-01",
            payrollMonth: "January",
            leaveType: "Casual Leave",
            attendanceStatus: "Present",
            reportType: "Attendance Report"
        },
        {
            department: "HR",
            employeeId: "EMP002",
            dateRange: "2025-02-10",
            payrollMonth: "February",
            leaveType: "Sick Leave",
            attendanceStatus: "Absent",
            reportType: "Leave Report"
        }
    ]);

    const [showModal, setShowModal] = useState(false);

    const [formData, setFormData] = useState({
        department: "",
        employeeId: "",
        dateRange: "",
        payrollMonth: "",
        leaveType: "",
        attendanceStatus: "",
        reportType: ""
    });

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc"
    });

    const [page, setPage] = useState(1);

    const rowsPerPage = 5;

    const initialValues = {
        item: "",
        outwardReferenceBy: "",
        approvedBy: "",
        receiverName: "",
        quantity: "",
        returnDate: "",
        condition: "",
        photo: null,
        remarks: ""
    };

    const validationSchema = null;

    const handleSubmit = (values, { resetForm }) => {
        console.log(values);
        toast.success("Form Submitted");
        resetForm();
        setShowModal(false);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleClose = () => {
        setShowModal(false);
    };

    const handleEditClick = (e, item) => {
        setFormData(item);
        setShowModal(true);
    };

    const handleSave = () => {
        setFilters([...filters, formData]);
        setShowModal(false);
        toast.success("Report Filter Created");
    };

    const handleDelete = (index) => {
        const updated = filters.filter((_, i) => i !== index);
        setFilters(updated);
        toast.success("Deleted Successfully");
    };

    const sortedData = [...filters].sort((a, b) => {
        if (!sortConfig.key) return 0;

        const aValue = a[sortConfig.key] || "";
        const bValue = b[sortConfig.key] || "";

        if (sortConfig.direction === "asc") {
            return aValue.localeCompare(bValue);
        } else {
            return bValue.localeCompare(aValue);
        }
    });

    const indexOfLast = page * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;

    const currentData = sortedData.slice(indexOfFirst, indexOfLast);

    const totalPages = Math.ceil(filters.length / rowsPerPage);

    const renderSortArrows = (key) => (
        <span className="ms-1">

            <span
                style={{
                    cursor: "pointer",
                    color:
                        sortConfig.key === key && sortConfig.direction === "asc"
                            ? "#000"
                            : "#ccc"
                }}
                onClick={() => setSortConfig({ key, direction: "asc" })}
            >
                ↑
            </span>

            <span
                style={{
                    cursor: "pointer",
                    marginLeft: "5px",
                    color:
                        sortConfig.key === key && sortConfig.direction === "desc"
                            ? "#000"
                            : "#ccc"
                }}
                onClick={() => setSortConfig({ key, direction: "desc" })}
            >
                ↓
            </span>

        </span>
    );

    return (
        <>

            <div className="d-flex justify-content-between align-items-center mb-2">

                <BreadCrumb subLabel="Reports" pageTitle="Reports Filters" />

                <button
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)}
                >
                    <i className="ti ti-plus me-1"></i> Create Filter
                </button>

            </div>

            <div className="card">

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="bg-light">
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

                                    <th>Action</th>

                                </tr>
                            </thead>

                            <tbody>

                                {currentData.map((item, index) => (
                                    <tr key={index}>

                                        <td>{indexOfFirst + index + 1}</td>

                                        <td className="fw-bold">{item.department}</td>

                                        <td>{item.employeeId}</td>

                                        <td>{item.dateRange}</td>

                                        <td>{item.payrollMonth}</td>

                                        <td>{item.leaveType}</td>

                                        <td>
                                            <span
                                                className={`badge ${item.attendanceStatus === "Present"
                                                    ? "bg-light-success"
                                                    : item.attendanceStatus === "Absent"
                                                        ? "bg-light-danger"
                                                        : "bg-light-warning"
                                                    }`}
                                            >
                                                {item.attendanceStatus}
                                            </span>
                                        </td>

                                        <td>{item.reportType}</td>

                                        <td>

                                            <div className="d-inline-flex align-items-center gap-0">

                                                <span
                                                    className="avtar avtar-s action-view"
                                                    onClick={() =>
                                                        navigate("/details", { state: item })
                                                    }
                                                    style={{ cursor: "pointer" }}
                                                >
                                                    <i className="ti ti-eye f-18"></i>
                                                </span>

                                                <span
                                                    className="avtar avtar-s action-edit"
                                                    onClick={(e) => handleEditClick(e, item)}
                                                    style={{ cursor: "pointer" }}
                                                >
                                                    <i className="ti ti-pencil f-18"></i>
                                                </span>

                                                <span
                                                    className="avtar avtar-s action-delete"
                                                    onClick={() => handleDelete(index)}
                                                    style={{ cursor: "pointer" }}
                                                >
                                                    <i className="ti ti-trash f-18"></i>
                                                </span>

                                            </div>

                                        </td>

                                    </tr>
                                ))}

                                {currentData.length === 0 && (
                                    <tr>
                                        <td colSpan="9" className="text-center text-muted">
                                            No records found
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

            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Create Returnable Goods</Modal.Title>
                </Modal.Header>

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ setFieldValue, isSubmitting }) => (
                        <Form>
                            <Modal.Body>
                                <div className="row g-3">

                                    {/* Item */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="item"
                                                className="form-control"
                                                placeholder="Item"
                                            />
                                            <label>Item</label>
                                        </div>
                                        <ErrorMessage name="item" component="div" className="text-danger" />
                                    </div>

                                    {/* Outward Reference By */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="outwardReferenceBy"
                                                className="form-control"
                                                placeholder="Outward Reference By"
                                            />
                                            <label>Outward Reference By</label>
                                        </div>
                                        <ErrorMessage name="outwardReferenceBy" component="div" className="text-danger" />
                                    </div>

                                    {/* Approved By */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="approvedBy"
                                                className="form-control"
                                                placeholder="Approved By"
                                            />
                                            <label>Approved By</label>
                                        </div>
                                        <ErrorMessage name="approvedBy" component="div" className="text-danger" />
                                    </div>

                                    {/* Receiver Name */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="receiverName"
                                                className="form-control"
                                                placeholder="Receiver Name"
                                            />
                                            <label>Receiver Name</label>
                                        </div>
                                        <ErrorMessage name="receiverName" component="div" className="text-danger" />
                                    </div>

                                    {/* Quantity */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="number"
                                                name="quantity"
                                                className="form-control"
                                                placeholder="Quantity"
                                            />
                                            <label>Quantity</label>
                                        </div>
                                        <ErrorMessage name="quantity" component="div" className="text-danger" />
                                    </div>

                                    {/* Return Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="returnDate"
                                                className="form-control"
                                                placeholder="Return Date"
                                            />
                                            <label>Return Date</label>
                                        </div>
                                        <ErrorMessage name="returnDate" component="div" className="text-danger" />
                                    </div>

                                    {/* Condition Dropdown */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                as="select"
                                                name="condition"
                                                className="form-select"
                                            >
                                                <option value="">Select Condition</option>
                                                <option value="working">Working</option>
                                                <option value="not-working">Not Working</option>
                                            </Field>
                                            <label>Condition</label>
                                        </div>
                                    </div>

                                    {/* Photo of Goods */}
                                    <div className="col-md-6">
                                        <label className="form-label">Photo of Item</label>
                                        <input
                                            type="file"
                                            className="form-control"
                                            accept="image/*"
                                            onChange={(event) => {
                                                setFieldValue("photo", event.currentTarget.files[0]);
                                            }}
                                        />
                                    </div>

                                    {/* Remarks */}
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <Field
                                                as="textarea"
                                                name="remarks"
                                                className="form-control"
                                                placeholder="Remarks"
                                                style={{ height: "50px" }}
                                            />
                                            <label>Remarks</label>
                                        </div>
                                    </div>

                                </div>
                            </Modal.Body>

                            <Modal.Footer>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={handleClose}
                                    disabled={isSubmitting}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={isSubmitting}
                                >
                                    Save
                                </button>
                            </Modal.Footer>
                        </Form>
                    )}
                </Formik>
            </Modal>

        </>
    );
};

export default ReportsFilterPage;

