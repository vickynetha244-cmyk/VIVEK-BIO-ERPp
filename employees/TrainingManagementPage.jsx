import React, { useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { Modal } from "react-bootstrap";
import toast from "react-hot-toast";
import { Formik, Form, Field, ErrorMessage } from "formik";

const TrainingManagementPage = () => {

    const [trainings, setTrainings] = useState([
        {
            id: 1,
            trainingTitle: "React Basics",
            trainingCategory: "Technical",
            trainerName: "John Smith",
            trainingDate: "2025-01-15",
            duration: "3 Days",
            employeeId: "EMP001",
            certification: "Yes",
            trainingFeedback: "Very useful training"
        }
    ]);

    const [showModal, setShowModal] = useState(false);
    const [editingTraining, setEditingTraining] = useState(null);

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    });

    const [formData, setFormData] = useState({
        trainingTitle: "",
        trainingCategory: "",
        trainerName: "",
        trainingDate: "",
        duration: "",
        employeeId: "",
        certification: "",
        trainingFeedback: ""
    });

    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const resetForm = () => {
        setFormData({
            trainingTitle: "",
            trainingCategory: "",
            trainerName: "",
            trainingDate: "",
            duration: "",
            employeeId: "",
            certification: "",
            trainingFeedback: ""
        });
        setEditingTraining(null);
    };

    const openCreate = () => {
        resetForm();
        setShowModal(true);
    };

    const openEdit = (training) => {
        setEditingTraining(training);
        setFormData(training);
        setShowModal(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSave = () => {

        if (!formData.trainingTitle) {
            toast.error("Training Title is required");
            return;
        }

        if (editingTraining) {

            const updated = trainings.map((t) =>
                t.id === editingTraining.id ? { ...t, ...formData } : t
            );

            setTrainings(updated);
            toast.success("Training updated");

        } else {

            const newTraining = {
                id: Date.now(),
                ...formData,
            };

            setTrainings([...trainings, newTraining]);
            toast.success("Training added");

        }

        setShowModal(false);
        resetForm();
    };

    const handleDelete = (id) => {
        setTrainings(trainings.filter((t) => t.id !== id));
        toast.success("Training deleted");
    };

    const indexOfLast = page * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;

    const sortedData = [...trainings].sort((a, b) => {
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
    const totalPages = Math.ceil(trainings.length / rowsPerPage);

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
                <BreadCrumb subLabel="HR" pageTitle="Training & Learning Management" />
                <button className="btn btn-primary" onClick={openCreate}>
                    + Add Training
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

                                    <th>Training Title {renderSortArrows("trainingTitle")}</th>

                                    <th>Category {renderSortArrows("trainingCategory")}</th>

                                    <th>Trainer {renderSortArrows("trainerName")}</th>

                                    <th>Date {renderSortArrows("trainingDate")}</th>

                                    <th>Duration {renderSortArrows("duration")}</th>

                                    <th>Employee ID {renderSortArrows("employeeId")}</th>

                                    <th>Certification {renderSortArrows("certification")}</th>

                                    <th>Actions</th>

                                </tr>
                            </thead>

                            <tbody>

                                {currentData.map((training, index) => (

                                    <tr key={training.id}>

                                        <td>{indexOfFirst + index + 1}</td>

                                        <td>{training.trainingTitle}</td>

                                        <td>{training.trainingCategory}</td>

                                        <td>{training.trainerName}</td>

                                        <td>{training.trainingDate}</td>

                                        <td>{training.duration}</td>

                                        <td>{training.employeeId}</td>

                                        <td>{training.certification}</td>

                                        <td>

                                            <ul className="list-inline m-0">

                                                <li className="list-inline-item">
                                                    <span
                                                        title="Edit"
                                                        className="avtar avtar-s btn-link-success btn-pc-default"
                                                        onClick={() => openEdit(training)}
                                                    >
                                                        <i className="ti ti-pencil f-18" />
                                                    </span>
                                                </li>

                                                <li className="list-inline-item">
                                                    <span
                                                        title="Delete"
                                                        className="avtar avtar-s btn-link-secondary btn-pc-default"
                                                        onClick={() => handleDelete(training.id)}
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
                        {editingTraining ? "Edit Training" : "Add Training"}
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

                                    {/* Training Title */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="trainingTitle"
                                                className="form-control"
                                                placeholder="Training Title"
                                            />
                                            <label>Training Title</label>
                                        </div>
                                        <ErrorMessage name="trainingTitle" component="div" className="text-danger" />
                                    </div>

                                    {/* Training Category */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="trainingCategory"
                                                className="form-control"
                                                placeholder="Training Category"
                                            />
                                            <label>Training Category</label>
                                        </div>
                                    </div>

                                    {/* Trainer Name */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="trainerName"
                                                className="form-control"
                                                placeholder="Trainer Name"
                                            />
                                            <label>Trainer Name</label>
                                        </div>
                                    </div>

                                    {/* Training Date */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="date"
                                                name="trainingDate"
                                                className="form-control"
                                            />
                                            <label>Training Date</label>
                                        </div>
                                    </div>

                                    {/* Duration */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                type="text"
                                                name="duration"
                                                className="form-control"
                                                placeholder="Duration"
                                            />
                                            <label>Duration</label>
                                        </div>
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
                                    </div>

                                    {/* Certification */}
                                    <div className="col-md-6">
                                        <div className="form-floating">
                                            <Field
                                                as="select"
                                                name="certification"
                                                className="form-select"
                                            >
                                                <option value="">Certification</option>
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                            </Field>
                                            <label>Certification</label>
                                        </div>
                                    </div>

                                    {/* Training Feedback */}
                                    <div className="col-md-12">
                                        <div className="form-floating">
                                            <Field
                                                as="textarea"
                                                name="trainingFeedback"
                                                className="form-control"
                                                placeholder="Training Feedback"
                                                style={{ height: "60px" }}
                                            />
                                            <label>Training Feedback</label>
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
                                    {editingTraining ? "Update Training" : "Save Training"}
                                </button>

                            </Modal.Footer>

                        </Form>

                    )}
                </Formik>

            </Modal>

        </>
    );
};

export default TrainingManagementPage;