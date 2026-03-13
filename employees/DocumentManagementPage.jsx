import React, { useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { Modal } from "react-bootstrap";
import toast from "react-hot-toast";
import { Formik, Form, Field, ErrorMessage } from "formik";

const DocumentManagementPage = () => {
    const [documents, setDocuments] = useState([
        {
            id: 1,
            documentName: "Offer Letter",
            documentType: "HR Document",
            employeeId: "EMP001",
            uploadDate: "2025-01-10",
            expiryDate: "2026-01-10",
            fileName: "offer_letter.pdf",
        },
        {
            id: 2,
            documentName: "Passport Copy",
            documentType: "Identity",
            employeeId: "EMP002",
            uploadDate: "2025-02-15",
            expiryDate: "2030-02-15",
            fileName: "passport.pdf",
        },
    ]);

    const [showModal, setShowModal] = useState(false);
    const [editingDoc, setEditingDoc] = useState(null);

    const [formData, setFormData] = useState({
        documentName: "",
        documentType: "",
        employeeId: "",
        uploadDate: "",
        expiryDate: "",
        file: null,
    });

    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const resetForm = () => {
        setFormData({
            documentName: "",
            documentType: "",
            employeeId: "",
            uploadDate: "",
            expiryDate: "",
            file: null,
        });
        setEditingDoc(null);
    };

    const openCreate = () => {
        resetForm();
        setShowModal(true);
    };

    const openEdit = (doc) => {
        setEditingDoc(doc);
        setFormData({
            documentName: doc.documentName,
            documentType: doc.documentType,
            employeeId: doc.employeeId,
            uploadDate: doc.uploadDate,
            expiryDate: doc.expiryDate,
            file: null,
        });
        setShowModal(true);
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "file") {
            setFormData({ ...formData, file: files?.[0] || null });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    });

    const handleSave = (values) => {

        if (!values.documentName || !values.employeeId) {
            toast.error("Document Name and Employee ID are required");
            return;
        }

        if (editingDoc) {

            const updated = documents.map((d) =>
                d.id === editingDoc.id
                    ? {
                        ...d,
                        ...values,
                        fileName: values.file ? values.file.name : d.fileName,
                    }
                    : d
            );
            setDocuments(updated);
            toast.success("Document updated");
        } else {
            // Create
            const newDoc = {
                id: Date.now(),
                ...formData,
                fileName: formData.file ? formData.file.name : "",
            };
            setDocuments([...documents, newDoc]);
            toast.success("Document created");
        }

        setShowModal(false);
        resetForm();
    };

    const handleDelete = (id) => {
        setDocuments(documents.filter((d) => d.id !== id));
        toast.success("Document deleted");
    };

    const handleSort = (key) => {

        let direction = "asc";

        if (sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }

        setSortConfig({ key, direction });
    };

    const sortedData = [...documents].sort((a, b) => {

        if (!sortConfig.key) return 0;

        const aValue = (a[sortConfig.key] || "").toString();
        const bValue = (b[sortConfig.key] || "").toString();

        if (sortConfig.direction === "asc") {
            return aValue.localeCompare(bValue);
        } else {
            return bValue.localeCompare(aValue);
        }

    });
    // setShowModal(false);
    // toast.success(editingDoc ? "Document Updated" : "Document Saved");


    const indexOfLast = page * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;
    const currentData = sortedData.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(documents.length / rowsPerPage);

    {/* // 🔽 Sorting */ }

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
                    marginLeft: "2px",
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
                <BreadCrumb subLabel="HR" pageTitle="Document Management" />

                <button className="btn btn-primary" onClick={openCreate}>
                    Upload Document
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
                                    <th onClick={() => handleSort("documentName")}>Document Name {renderSortArrows("documentName")}
                                    </th>
                                    <th onClick={() => handleSort("documentType")}>Document Type</th>
                                    <th onClick={() => handleSort("employeeId")}>Employee</th>
                                    <th onClick={() => handleSort("uploadDate")}>Upload Date</th>
                                    <th onClick={() => handleSort("expiryDate")}>Expiry Date</th>
                                    <th>File</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentData.map((doc, index) => (
                                    <tr key={doc.id}>
                                        <td>{indexOfFirst + index + 1}</td>
                                        <td>{doc.documentName}</td>
                                        <td>{doc.documentType}</td>
                                        <td>{doc.employeeId}</td>
                                        <td>{doc.uploadDate}</td>
                                        <td>{doc.expiryDate}</td>
                                        <td>{doc.fileName}</td>

                                        <td>
                                            <ul className="list-inline m-0">
                                                <li className="list-inline-item">
                                                    <span
                                                        title="View"
                                                        className="avtar avtar-s btn-link-success btn-pc-default"
                                                        onClick={() => toast(`Viewing: ${doc.documentName}`)}
                                                    >
                                                        <i className="ti ti-eye f-18" />
                                                    </span>
                                                </li>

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

            {/* CREATE / EDIT MODAL */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>
                        {editingDoc ? "Edit Document" : "Upload Document"}
                    </Modal.Title>
                </Modal.Header>

                <Formik
                    enableReinitialize
                    initialValues={formData}
                    onSubmit={(values) => handleSave(values)}
                >
                    {({ setFieldValue, isSubmitting }) => (
                        <Form>
                            <Modal.Body>
                                <div className="row g-3">

                                    {/* Document Name */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="documentName"
                                                className="form-control"
                                                placeholder="Document Name"
                                            />
                                            <label>Document Name</label>
                                        </div>
                                        <ErrorMessage name="documentName" component="div" className="text-danger" />
                                    </div>

                                    {/* Document Type */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="documentType"
                                                className="form-control"
                                                placeholder="Document Type"
                                            />
                                            <label>Document Type</label>
                                        </div>
                                        <ErrorMessage name="documentType" component="div" className="text-danger" />
                                    </div>

                                    {/* Employee ID */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="employeeId"
                                                className="form-control"
                                                placeholder="Employee ID"
                                            />
                                            <label>Employee ID</label>
                                        </div>
                                        <ErrorMessage name="employeeId" component="div" className="text-danger" />
                                    </div>

                                    {/* Upload Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="uploadDate"
                                                className="form-control"
                                                placeholder="Upload Date"
                                            />
                                            <label>Upload Date</label>
                                        </div>
                                        <ErrorMessage name="uploadDate" component="div" className="text-danger" />
                                    </div>

                                    {/* Expiry Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="expiryDate"
                                                className="form-control"
                                                placeholder="Expiry Date"
                                            />
                                            <label>Expiry Date</label>
                                        </div>
                                        <ErrorMessage name="expiryDate" component="div" className="text-danger" />
                                    </div>

                                    {/* File Upload */}
                                    <div className="col-md-6">
                                        <label className="form-label">Upload File</label>
                                        <input
                                            type="file"
                                            className="form-control"
                                            onChange={(event) => {
                                                setFieldValue("file", event.currentTarget.files[0]);
                                            }}
                                        />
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
                                    {editingDoc ? "Update Document" : "Save Document"}
                                </button>
                            </Modal.Footer>

                        </Form>
                    )}
                </Formik>
            </Modal>
        </>
    );

};

export default DocumentManagementPage;