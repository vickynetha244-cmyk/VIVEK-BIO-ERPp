import React, { useState } from "react";
import BreadCrumb from "../../components/BreadCrumb";
import { Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
// import { getStatusBadge } from './utils';
import * as Yup from "yup";

const EmployeeCreate = () => {

    const getStatusBadge = (status) => {
        switch (status) {
            case "Active":
                return "badge bg-success";
            case "Probation":
                return "badge bg-warning text-dark";
            case "Resigned":
                return "badge bg-danger";
            default:
                return "badge bg-secondary";
        }
    };

    const [employees, setEmployees] = useState([
        {
            employeeId: "EMP001",
            firstName: "Vicky",
            lastName: "Kumar",
            gender: "Male",
            dob: "1999-01-10",
            maritalStatus: "Single",
            email: "vicky@gmail.com",
            phone: "9876543210",
            address: "Hyderabad",
            city: "Hyderabad",
            state: "Telangana",
            country: "India",
            pinCode: "500001",
            profilePhoto: "/assets/images/profile/user.png",

            employeeCode: "EMP001",
            department: "IT",
            designation: "React Developer",
            employmentType: "Full-time",
            joiningDate: "2025-01-10",
            confirmationDate: "2025-04-10",
            workLocation: "Hyderabad",
            reportingManager: "Ravi Kumar",
            employeeStatus: "Active",

            panNumber: "ABCDE1234F",
            aadhaarNumber: "123456789012",
            passportNumber: "N1234567",
            drivingLicense: "DL123456",

            bankName: "HDFC",
            accountHolderName: "Vicky Kumar",
            accountNumber: "123456789",
            ifscCode: "HDFC000123",
            branch: "Hyderabad",

            emergencyContactName: "Ramesh",
            relationship: "Father",
            emergencyPhone: "9876500000"
        }
    ]);


    const [showModal, setShowModal] = useState(false);

    // const [employees, setEmployees] = useState([]);

    const [selectedEmployee, setSelectedEmployee] = useState(null);

    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const validationSchema = Yup.object({
        employeeId: Yup.string().required("Employee ID required"),
        firstName: Yup.string().required("First Name required"),
        lastName: Yup.string().required("Last Name required"),
        gender: Yup.string().required("Gender required"),
        dob: Yup.date().required("Date of Birth required"),
        maritalStatus: Yup.string().required("Marital Status required"),
        email: Yup.string().email().required("Email required"),
        phone: Yup.string().required("Phone required"),
        address: Yup.string().required("Address required"),
        city: Yup.string().required("City required"),
        state: Yup.string().required("State required"),
        country: Yup.string().required("Country required"),
        pinCode: Yup.string().required("Pin Code required"),
    });

    const initialValues = {
        employeeId: "",
        firstName: "",
        lastName: "",
        gender: "",
        dob: "",
        maritalStatus: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        country: "",
        pinCode: "",
        photo: null,
    };

    const handleSave = (values) => {
        setEmployees([...employees, values]);
        setShowModal(false);
    };

    const indexOfLast = page * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;

    const currentEmployees = employees.slice(indexOfFirst, indexOfLast);

    const totalPages = Math.ceil(employees.length / rowsPerPage);

    return (
        <>
            {/* PAGE HEADER */}

            <div className="d-flex justify-content-between align-items-center mb-3">

                <BreadCrumb
                    subLabel="HR"
                    pageTitle="Employee Management"
                />

                <button
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)}
                >
                    + Create Employee
                </button>

            </div>

            {/* TABLE */}


            {/* <div className="d-flex justify-content-between align-items-center mb-3">
                <BreadCrumb
                    subLabel="HR"
                    pageTitle="Employee Personal Information"
                />
            </div> */}

            {/* TABLE */}

            <div className="card shadow-sm">

                <div className="card-body">

                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-light">

                                <tr>
                                    <th>Photo</th>
                                    <th>Employee ID</th>
                                    <th>Name</th>
                                    <th>Gender</th>
                                    <th>DOB</th>
                                    <th>Marital Status</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>City</th>
                                    <th>State</th>
                                    <th>Country</th>
                                    <th>Pin Code</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {employees.map((emp, index) => (

                                    <tr key={index}>

                                        <td>
                                            <img
                                                src={emp.profilePhoto}
                                                width="40"
                                                className="rounded-circle"
                                            />
                                        </td>

                                        <td>{emp.employeeId}</td>

                                        <td>{emp.firstName} {emp.lastName}</td>

                                        <td>{emp.gender}</td>

                                        <td>{emp.dob}</td>

                                        <td>{emp.maritalStatus}</td>

                                        <td>{emp.email}</td>

                                        <td>{emp.phone}</td>

                                        <td>{emp.city}</td>

                                        <td>{emp.state}</td>

                                        <td>{emp.country}</td>

                                        <td>{emp.pinCode}</td>

                                        <td>
                                            <ul className="list-inline m-0">
                                                <li className="list-inline-item">
                                                    <span
                                                        title="View"
                                                        className="avtar avtar-s btn-link-success btn-pc-default"
                                                        onClick={() =>
                                                            toast("Patient profile page can be added")
                                                        }
                                                    >
                                                        <i className="ti ti-eye f-18" />
                                                    </span>
                                                </li>

                                                <li className="list-inline-item">
                                                    <span
                                                        title="Edit"
                                                        className="avtar avtar-s btn-link-success btn-pc-default"
                                                        onClick={() =>
                                                            toast("Edit UI can be added later")
                                                        }
                                                    >
                                                        <i className="ti ti-pencil f-18" />
                                                    </span>
                                                </li>

                                                <li className="list-inline-item">
                                                    <span
                                                        title="Delete"
                                                        className="avtar avtar-s btn-link-secondary btn-pc-default"
                                                        onClick={() => {
                                                            setSelectedId(branch._id);
                                                            setShowDeleteModal(true);
                                                        }}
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

                </div>

            </div>

            {/* VIEW DETAILS */}

            {selectedEmployee && !showModal && (

                <div className="card shadow-sm mt-4">

                    <div className="card-body">

                        <h5 className="mb-3">Employee Details</h5>

                        <div className="row">

                            <div className="col-md-3">
                                <img
                                    src={selectedEmployee.profilePhoto}
                                    className="img-fluid rounded"
                                />
                            </div>

                            <div className="col-md-9">

                                <p><b>ID:</b> {selectedEmployee.employeeId}</p>
                                <p><b>Name:</b> {selectedEmployee.firstName} {selectedEmployee.lastName}</p>
                                <p><b>Email:</b> {selectedEmployee.email}</p>
                                <p><b>Phone:</b> {selectedEmployee.phone}</p>
                                <p><b>Address:</b> {selectedEmployee.address}</p>
                                <p><b>City:</b> {selectedEmployee.city}</p>
                                <p><b>State:</b> {selectedEmployee.state}</p>
                                <p><b>Country:</b> {selectedEmployee.country}</p>

                            </div>

                        </div>

                    </div>

                </div>

            )}

            {/* EDIT MODAL */}

            <Modal show={showModal} onHide={() => setShowModal(false)}>

                <Modal.Header closeButton>
                    <Modal.Title>Edit Employee</Modal.Title>
                </Modal.Header>

                {selectedEmployee && (

                    <>
                        <Modal.Body>

                            <input
                                className="form-control mb-2"
                                value={selectedEmployee.firstName}
                                onChange={(e) =>
                                    setSelectedEmployee({
                                        ...selectedEmployee,
                                        firstName: e.target.value
                                    })
                                }
                            />

                            <input
                                className="form-control mb-2"
                                value={selectedEmployee.lastName}
                                onChange={(e) =>
                                    setSelectedEmployee({
                                        ...selectedEmployee,
                                        lastName: e.target.value
                                    })
                                }
                            />

                            <input
                                className="form-control mb-2"
                                value={selectedEmployee.email}
                                onChange={(e) =>
                                    setSelectedEmployee({
                                        ...selectedEmployee,
                                        email: e.target.value
                                    })
                                }
                            />

                            <input
                                className="form-control mb-2"
                                value={selectedEmployee.phone}
                                onChange={(e) =>
                                    setSelectedEmployee({
                                        ...selectedEmployee,
                                        phone: e.target.value
                                    })
                                }
                            />

                        </Modal.Body>

                        <Modal.Footer>

                            <button
                                className="btn btn-secondary"
                                onClick={() => setShowModal(false)}
                            >
                                Cancel
                            </button>

                            <button
                                className="btn btn-primary"
                                onClick={handleUpdate}
                            >
                                Update
                            </button>

                        </Modal.Footer>

                    </>

                )}

            </Modal>

            {/* CREATE EMPLOYEE MODAL */}

            < Modal show={showModal} onHide={() => setShowModal(false)} size="lg" >

                <Modal.Header closeButton>
                    <Modal.Title>Create Employee</Modal.Title>
                </Modal.Header>

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSave}
                >
                    {({ setFieldValue }) => (

                        <Form>

                            <Modal.Body>

                                <div className="row g-3">

                                    <div className="col-md-6">
                                        <Field
                                            name="employeeId"
                                            className="form-control"
                                            placeholder="Employee ID"
                                        />
                                        <ErrorMessage name="employeeId" component="div" className="text-danger" />
                                    </div>

                                    <div className="col-md-6">
                                        <Field
                                            name="firstName"
                                            className="form-control"
                                            placeholder="First Name"
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <Field
                                            name="lastName"
                                            className="form-control"
                                            placeholder="Last Name"
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <Field as="select" name="gender" className="form-select">
                                            <option value="">Select Gender</option>
                                            <option>Male</option>
                                            <option>Female</option>
                                        </Field>
                                    </div>

                                    <div className="col-md-6">
                                        <Field type="date" name="dob" className="form-control" />
                                    </div>

                                    <div className="col-md-6">
                                        <Field as="select" name="maritalStatus" className="form-select">
                                            <option value="">Marital Status</option>
                                            <option>Single</option>
                                            <option>Married</option>
                                        </Field>
                                    </div>

                                    <div className="col-md-6">
                                        <Field name="email" className="form-control" placeholder="Email" />
                                    </div>

                                    <div className="col-md-6">
                                        <Field name="phone" className="form-control" placeholder="Phone Number" />
                                    </div>

                                    <div className="col-md-12">
                                        <Field as="textarea" name="address" className="form-control" placeholder="Address" />
                                    </div>

                                    <div className="col-md-4">
                                        <Field name="city" className="form-control" placeholder="City" />
                                    </div>

                                    <div className="col-md-4">
                                        <Field name="state" className="form-control" placeholder="State" />
                                    </div>

                                    <div className="col-md-4">
                                        <Field name="country" className="form-control" placeholder="Country" />
                                    </div>

                                    <div className="col-md-6">
                                        <Field name="pinCode" className="form-control" placeholder="Pin Code" />
                                    </div>

                                    <div className="col-md-6">
                                        <input
                                            type="file"
                                            className="form-control"
                                            onChange={(e) =>
                                                setFieldValue("photo", e.currentTarget.files[0])
                                            }
                                        />
                                    </div>

                                </div>

                            </Modal.Body>

                            <Modal.Footer>

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    Save Employee
                                </button>

                            </Modal.Footer>

                        </Form>

                    )}
                </Formik>

            </Modal >

            {/* EMPLOYEE DETAILS VIEW */}

            {
                selectedEmployee && (

                    <div className="card shadow-sm mt-4">

                        <div className="card-body">

                            <h5 className="mb-3">Employee Details</h5>

                            <div className="row">

                                <div className="col-md-3">
                                    {selectedEmployee.photo && (
                                        <img
                                            src={URL.createObjectURL(selectedEmployee.photo)}
                                            className="img-fluid rounded"
                                        />
                                    )}
                                </div>

                                <div className="col-md-9">

                                    <p><b>ID:</b> {selectedEmployee.employeeId}</p>
                                    <p><b>Name:</b> {selectedEmployee.firstName} {selectedEmployee.lastName}</p>
                                    <p><b>Email:</b> {selectedEmployee.email}</p>
                                    <p><b>Phone:</b> {selectedEmployee.phone}</p>
                                    <p><b>Address:</b> {selectedEmployee.address}</p>
                                    <p><b>City:</b> {selectedEmployee.city}</p>
                                    <p><b>State:</b> {selectedEmployee.state}</p>
                                    <p><b>Country:</b> {selectedEmployee.country}</p>

                                </div>

                            </div>

                        </div>

                    </div>



                )
            }

        </>
    );
};


export default EmployeeCreate;