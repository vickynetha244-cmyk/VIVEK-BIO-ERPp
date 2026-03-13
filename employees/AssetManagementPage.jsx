import React, { useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { Modal } from "react-bootstrap";
import toast from "react-hot-toast";
import { Formik, Form, Field, ErrorMessage } from "formik";

const AssetManagementPage = () => {

    const [assets, setAssets] = useState([
        {
            id: 1,
            assetId: "AST001",
            assetName: "Laptop",
            assetCategory: "Electronics",
            assetSerialNumber: "SN12345",
            purchaseDate: "2024-01-01",
            assignedEmployee: "EMP001",
            allocationDate: "2024-02-01",
            returnDate: "",
            assetStatus: "Allocated",
            photo: ""
        }
    ]);

    const [showModal, setShowModal] = useState(false);
    const [editingAsset, setEditingAsset] = useState(null);

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    });

    const [formData, setFormData] = useState({
        assetId: "",
        assetName: "",
        assetCategory: "",
        assetSerialNumber: "",
        purchaseDate: "",
        assignedEmployee: "",
        allocationDate: "",
        returnDate: "",
        assetStatus: "",
        photo: null
    });

    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const resetForm = () => {
        setFormData({
            assetId: "",
            assetName: "",
            assetCategory: "",
            assetSerialNumber: "",
            purchaseDate: "",
            assignedEmployee: "",
            allocationDate: "",
            returnDate: "",
            assetStatus: "",
            photo: null
        });
        setEditingAsset(null);
    };

    const openCreate = () => {
        resetForm();
        setShowModal(true);
    };

    const openEdit = (asset) => {
        setEditingAsset(asset);
        setFormData(asset);
        setShowModal(true);
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (name === "photo") {
            setFormData({ ...formData, photo: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSave = () => {

        if (!formData.assetId) {
            toast.error("Asset ID is required");
            return;
        }

        if (editingAsset) {

            const updated = assets.map((a) =>
                a.id === editingAsset.id ? { ...a, ...formData } : a
            );

            setAssets(updated);
            toast.success("Asset updated");

        } else {

            const newAsset = {
                id: Date.now(),
                ...formData,
            };

            setAssets([...assets, newAsset]);
            toast.success("Asset added");

        }

        setShowModal(false);
        resetForm();
    };

    const handleDelete = (id) => {
        setAssets(assets.filter((a) => a.id !== id));
        toast.success("Asset deleted");
    };

    const indexOfLast = page * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;

    const sortedData = [...assets].sort((a, b) => {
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
    const totalPages = Math.ceil(assets.length / rowsPerPage);

    const renderSortArrows = (key) => (
        <span className="ms-1">
            <span
                style={{
                    cursor: "pointer",
                    color: sortConfig.key === key && sortConfig.direction === "asc" ? "#000" : "#ccc",
                }}
                onClick={() => setSortConfig({ key, direction: "asc" })}
            >
                ↑
            </span>

            <span
                style={{
                    cursor: "pointer",
                    color: sortConfig.key === key && sortConfig.direction === "desc" ? "#000" : "#ccc",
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
                <BreadCrumb subLabel="HR" pageTitle="Asset Management" />
                <button className="btn btn-primary" onClick={openCreate}>
                    + Add Asset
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

                                    <th>Asset ID {renderSortArrows("assetId")}</th>

                                    <th>Asset Name {renderSortArrows("assetName")}</th>

                                    <th>Category {renderSortArrows("assetCategory")}</th>

                                    <th>Serial Number {renderSortArrows("assetSerialNumber")}</th>

                                    <th>Assigned Employee {renderSortArrows("assignedEmployee")}</th>

                                    <th>Status {renderSortArrows("assetStatus")}</th>

                                    <th>Actions</th>

                                </tr>
                            </thead>

                            <tbody>

                                {currentData.map((asset, index) => (

                                    <tr key={asset.id}>

                                        <td>{indexOfFirst + index + 1}</td>

                                        <td>{asset.assetId}</td>

                                        <td>{asset.assetName}</td>

                                        <td>{asset.assetCategory}</td>

                                        <td>{asset.assetSerialNumber}</td>

                                        <td>{asset.assignedEmployee}</td>

                                        <td>{asset.assetStatus}</td>

                                        <td>

                                            <ul className="list-inline m-0">

                                                <li className="list-inline-item">
                                                    <span
                                                        title="Edit"
                                                        className="avtar avtar-s btn-link-success btn-pc-default"
                                                        onClick={() => openEdit(asset)}
                                                    >
                                                        <i className="ti ti-pencil f-18" />
                                                    </span>
                                                </li>

                                                <li className="list-inline-item">
                                                    <span
                                                        title="Delete"
                                                        className="avtar avtar-s btn-link-secondary btn-pc-default"
                                                        onClick={() => handleDelete(asset.id)}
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
                        {editingAsset ? "Edit Asset" : "Add Asset"}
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

                                    {/* Asset ID */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="assetId"
                                                className="form-control"
                                                placeholder="Asset ID"
                                            />
                                            <label>Asset ID</label>
                                        </div>
                                        <ErrorMessage name="assetId" component="div" className="text-danger" />
                                    </div>

                                    {/* Asset Name */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="assetName"
                                                className="form-control"
                                                placeholder="Asset Name"
                                            />
                                            <label>Asset Name</label>
                                        </div>
                                        <ErrorMessage name="assetName" component="div" className="text-danger" />
                                    </div>

                                    {/* Asset Category */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="assetCategory"
                                                className="form-control"
                                                placeholder="Asset Category"
                                            />
                                            <label>Asset Category</label>
                                        </div>
                                    </div>

                                    {/* Serial Number */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="assetSerialNumber"
                                                className="form-control"
                                                placeholder="Asset Serial Number"
                                            />
                                            <label>Asset Serial Number</label>
                                        </div>
                                    </div>

                                    {/* Purchase Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="purchaseDate"
                                                className="form-control"
                                            />
                                            <label>Purchase Date</label>
                                        </div>
                                    </div>

                                    {/* Assigned Employee */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="assignedEmployee"
                                                className="form-control"
                                                placeholder="Assigned Employee"
                                            />
                                            <label>Assigned Employee</label>
                                        </div>
                                    </div>

                                    {/* Allocation Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="allocationDate"
                                                className="form-control"
                                            />
                                            <label>Allocation Date</label>
                                        </div>
                                    </div>

                                    {/* Return Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="returnDate"
                                                className="form-control"
                                            />
                                            <label>Return Date</label>
                                        </div>
                                    </div>

                                    {/* Asset Status */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                as="select"
                                                name="assetStatus"
                                                className="form-select"
                                            >
                                                <option value="">Select Status</option>
                                                <option value="Allocated">Allocated</option>
                                                <option value="Returned">Returned</option>
                                                <option value="Maintenance">Maintenance</option>
                                            </Field>
                                            <label>Asset Status</label>
                                        </div>
                                    </div>

                                    {/* Photo Upload */}
                                    <div className="col-md-6">
                                        <label className="form-label">Asset Photo</label>
                                        <input
                                            type="file"
                                            className="form-control"
                                            onChange={(event) => {
                                                setFieldValue("photo", event.currentTarget.files[0]);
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
                                    {editingAsset ? "Update Asset" : "Save Asset"}
                                </button>

                            </Modal.Footer>

                        </Form>

                    )}
                </Formik>

            </Modal>

        </>
    );
};

export default AssetManagementPage;