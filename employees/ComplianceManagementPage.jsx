import React, { useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { Modal } from "react-bootstrap";
import toast from "react-hot-toast";
import { Formik, Form, Field, ErrorMessage } from "formik";


const ComplianceManagementPage = () => {

    const [documents, setDocuments] = useState([
        {
            id: 1,
            employeeId: "EMP001",
            pfNumber: "PF12345",
            esiNumber: "ESI56789",
            taxRegime: "Old",
            taxDeclaration: "Submitted",
            complianceStatus: "Active",
        }
    ]);

    const [showModal, setShowModal] = useState(false);
    const [editingDoc, setEditingDoc] = useState(null);

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    });

    const [formData, setFormData] = useState({
        employeeId: "",
        pfNumber: "",
        esiNumber: "",
        taxRegime: "",
        taxDeclaration: "",
        complianceStatus: "",
    });

    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const resetForm = () => {
        setFormData({
            employeeId: "",
            pfNumber: "",
            esiNumber: "",
            taxRegime: "",
            taxDeclaration: "",
            complianceStatus: "",
        });
        setEditingDoc(null);
    };

    const openCreate = () => {
        resetForm();
        setShowModal(true);
    };

    const openEdit = (doc) => {
        setEditingDoc(doc);
        setFormData(doc);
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

        if (editingDoc) {

            const updated = documents.map((d) =>
                d.id === editingDoc.id ? { ...d, ...formData } : d
            );

            setDocuments(updated);
            toast.success("Compliance updated");

        } else {

            const newDoc = {
                id: Date.now(),
                ...formData,
            };

            setDocuments([...documents, newDoc]);
            toast.success("Compliance added");

        }

        setShowModal(false);
        resetForm();
    };

    const handleDelete = (id) => {
        setDocuments(documents.filter((d) => d.id !== id));
        toast.success("Deleted successfully");
    };

    const initialValues = {
        documentName: "",
        documentType: "",
        employeeId: "",
        uploadDate: "",
        expiryDate: "",
        file: null
    };

    const indexOfLast = page * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;

    const sortedData = [...documents].sort((a, b) => {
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
    const totalPages = Math.ceil(documents.length / rowsPerPage);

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
                <BreadCrumb subLabel="HR" pageTitle="Compliance Management" />
                <button className="btn btn-primary" onClick={openCreate}>
                    + Add Compliance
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
                                        Employee ID {renderSortArrows("employeeId")}
                                    </th>

                                    <th>
                                        PF Number {renderSortArrows("pfNumber")}
                                    </th>

                                    <th>
                                        ESI Number {renderSortArrows("esiNumber")}
                                    </th>

                                    <th>
                                        Tax Regime {renderSortArrows("taxRegime")}
                                    </th>

                                    <th>
                                        Tax Declaration {renderSortArrows("taxDeclaration")}
                                    </th>

                                    <th>
                                        Compliance Status {renderSortArrows("complianceStatus")}
                                    </th>

                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {currentData.map((doc, index) => (

                                    <tr key={doc.id}>

                                        <td>{indexOfFirst + index + 1}</td>
                                        <td>{doc.employeeId}</td>
                                        <td>{doc.pfNumber}</td>
                                        <td>{doc.esiNumber}</td>
                                        <td>{doc.taxRegime}</td>
                                        <td>{doc.taxDeclaration}</td>
                                        <td>{doc.complianceStatus}</td>

                                        <td>

                                            <ul className="list-inline m-0">

                                                <li className="list-inline-item">
                                                    <span
                                                        title="Edit"
                                                        className="avtar avtar-s btn-link-success btn-pc-default"
                                                        onClick={() => openEdit(doc)}
                                                    >
                                                        <i className="ti ti-pencil f-18" />
                                                    </span>
                                                </li>

                                                <li className="list-inline-item">
                                                    <span
                                                        title="Delete"
                                                        className="avtar avtar-s btn-link-secondary btn-pc-default"
                                                        onClick={() => handleDelete(doc.id)}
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
                        {editingDoc ? "Edit Compliance" : "Add Compliance"}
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

                                    {/* PF Number */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="pfNumber"
                                                className="form-control"
                                                placeholder="PF Number"
                                            />
                                            <label>PF Number</label>
                                        </div>
                                        <ErrorMessage name="pfNumber" component="div" className="text-danger" />
                                    </div>

                                    {/* ESI Number */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="esiNumber"
                                                className="form-control"
                                                placeholder="ESI Number"
                                            />
                                            <label>ESI Number</label>
                                        </div>
                                        <ErrorMessage name="esiNumber" component="div" className="text-danger" />
                                    </div>

                                    {/* Tax Regime */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                as="select"
                                                name="taxRegime"
                                                className="form-select"
                                            >
                                                <option value="">Select Tax Regime</option>
                                                <option value="Old">Old</option>
                                                <option value="New">New</option>
                                            </Field>
                                            <label>Tax Regime</label>
                                        </div>
                                    </div>

                                    {/* Tax Declaration */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="taxDeclaration"
                                                className="form-control"
                                                placeholder="Tax Declaration"
                                            />
                                            <label>Tax Declaration</label>
                                        </div>
                                        <ErrorMessage name="taxDeclaration" component="div" className="text-danger" />
                                    </div>

                                    {/* Compliance Status */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                as="select"
                                                name="complianceStatus"
                                                className="form-select"
                                            >
                                                <option value="">Select Status</option>
                                                <option value="Active">Active</option>
                                                <option value="Pending">Pending</option>
                                                <option value="Completed">Completed</option>
                                            </Field>
                                            <label>Compliance Status</label>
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
                                    {editingDoc ? "Update Compliance" : "Save Compliance"}
                                </button>

                            </Modal.Footer>

                        </Form>

                    )}

                </Formik>

            </Modal>

        </>
    );
};

export default ComplianceManagementPage;