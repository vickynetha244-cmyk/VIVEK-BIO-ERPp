import React, { useState, useEffect } from "react";
BreadCrumb
import { motion, AnimatePresence } from "framer-motion";
import BreadCrumb from "../../components/BreadCrumb";

const EditEmployee = () => {
  const [[step, direction], setStep] = useState([1, 0]);
  const totalSteps = 5;

  const [formData, setFormData] = useState({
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
    employeeCode: "",
    department: "",
    designation: "",
    employmentType: "",
    joiningDate: "",
    confirmationDate: "",
    workLocation: "",
    reportingManager: "",
    employeeStatus: "",
    pan: "",
    aadhaar: "",
    passport: "",
    license: "",
    panFile: null,
    aadhaarFile: null,
    passportFile: null,
    licenseFile: null,
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    ifsc: "",
    branch: "",
    contactName: "",
    relationship: "",
    contactNumber: "",
  });

  useEffect(() => {
    const employeeData = {
      employeeId: "EMP001",
      firstName: "Rahul",
      lastName: "Kumar",
      gender: "Male",
      dob: "1995-05-10",
      maritalStatus: "Single",
      email: "rahul@test.com",
      phone: "9999999999",
      address: "Hyderabad",
      city: "Hyderabad",
      state: "Telangana",
      country: "India",
      pinCode: "500001",

      employeeCode: "E102",
      department: "HR",
      designation: "Manager",
      employmentType: "Full Time",
      joiningDate: "2023-01-10",
      confirmationDate: "2023-07-10",
      workLocation: "Hyderabad Office",
      reportingManager: "Suresh",
      employeeStatus: "Active",

      pan: "ABCDE1234F",
      aadhaar: "123456789012",
      passport: "M1234567",
      license: "DL123456",

      bankName: "HDFC",
      accountHolder: "Rahul Kumar",
      accountNumber: "1234567890",
      ifsc: "HDFC000123",
      branch: "Hyderabad",

      contactName: "Ramesh",
      relationship: "Brother",
      contactNumber: "8888888888",
    };

    setFormData(employeeData);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files[0],
    }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep([step + 1, 1]);
  };

  const prevStep = () => {
    if (step > 1) setStep([step - 1, -1]);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 120 : -120,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({
      x: direction > 0 ? -120 : 120,
      opacity: 0,
    }),
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <BreadCrumb subLabel="HR Management" pageTitle="Edit Employee" />
      </div>

      <div className="container mt-4">
        <div className="row justify-content-center mb-4">
          <div className="col-lg-11">
            <div className="d-flex align-items-center w-50 mx-auto mb-3">
              {[...Array(totalSteps)].map((_, index) => (
                <React.Fragment key={index}>
                  <div
                    className={`rounded-circle step-circle ${
                      step > index ? "bg-primary" : "bg-secondary-subtle"
                    }`}
                  ></div>

                  {index !== totalSteps - 1 && (
                    <div
                      className={`flex-grow-1 step-line ${
                        step > index + 1 ? "bg-primary" : "bg-secondary-subtle"
                      }`}
                    ></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-11">
            <div style={{ position: "relative", overflow: "hidden" }}>
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={step}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45 }}
                  className="card shadow-sm border-0 rounded-3 p-4"
                >
                  {/* STEP 1 PERSONAL */}
                  {step === 1 && (
                    <div className="row g-3">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold">Personal Information</h5>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="employeeId"
                            value={formData.employeeId}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Employee ID"
                          />
                          <label>Employee ID</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="First Name"
                          />
                          <label>First Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Last Name"
                          />
                          <label>Last Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="form-select"
                          >
                            <option value="">Select Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                          </select>
                          <label>Gender</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            type="date"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            className="form-control"
                          />
                          <label>Date of Birth</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <select
                            name="maritalStatus"
                            value={formData.maritalStatus}
                            onChange={handleChange}
                            className="form-select"
                          >
                            <option value="">Select Status</option>
                            <option>Single</option>
                            <option>Married</option>
                          </select>
                          <label>Marital Status</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Email"
                          />
                          <label>Email</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Phone Number"
                          />
                          <label>Phone Number</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Address"
                          />
                          <label>Address</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="City"
                          />
                          <label>City</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="State"
                          />
                          <label>State</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Country"
                          />
                          <label>Country</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="pinCode"
                            value={formData.pinCode}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Pin Code"
                          />
                          <label>Pin Code</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <label className="form-label">Profile Photo</label>
                        <input type="file" className="form-control" />
                      </div>
                    </div>
                  )}

                  {/* STEP 2 EMPLOYMENT */}
                  {step === 2 && (
                    <div className="row g-3">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold">Employment Information</h5>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="employeeCode"
                            value={formData.employeeCode}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Employee Code"
                          />
                          <label>Employee Code</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Department"
                          />
                          <label>Department</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="designation"
                            value={formData.designation}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Designation"
                          />
                          <label>Designation</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <select
                            name="employmentType"
                            value={formData.employmentType}
                            onChange={handleChange}
                            className="form-select"
                          >
                            <option value="">Select Type</option>
                            <option>Full Time</option>
                            <option>Contract</option>
                            <option>Intern</option>
                          </select>
                          <label>Employment Type</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            type="date"
                            name="joiningDate"
                            value={formData.joiningDate}
                            onChange={handleChange}
                            className="form-control"
                          />
                          <label>Joining Date</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            type="date"
                            name="confirmationDate"
                            value={formData.confirmationDate}
                            onChange={handleChange}
                            className="form-control"
                          />
                          <label>Confirmation Date</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="workLocation"
                            value={formData.workLocation}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Work Location"
                          />
                          <label>Work Location</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="reportingManager"
                            value={formData.reportingManager}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Reporting Manager"
                          />
                          <label>Reporting Manager</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <select
                            name="employeeStatus"
                            value={formData.employeeStatus}
                            onChange={handleChange}
                            className="form-select"
                          >
                            <option value="">Select Status</option>
                            <option>Active</option>
                            <option>Probation</option>
                            <option>Resigned</option>
                          </select>
                          <label>Employee Status</label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3 IDENTIFICATION */}
                  {step === 3 && (
                    <div className="row g-4">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold">Identification Details</h5>
                      </div>

                      {/* PAN */}
                      <div className="col-md-3">
                        <div className="form-floating mb-2">
                          <input
                            name="pan"
                            value={formData.pan}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="PAN Number"
                          />
                          <label>PAN Number</label>
                        </div>

                        <input
                          type="file"
                          name="panFile"
                          className="form-control"
                          onChange={handleFileChange}
                        />
                      </div>

                      {/* Aadhaar */}
                      <div className="col-md-3">
                        <div className="form-floating mb-2">
                          <input
                            name="aadhaar"
                            value={formData.aadhaar}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Aadhaar Number"
                          />
                          <label>Aadhaar Number</label>
                        </div>

                        <input
                          type="file"
                          name="aadhaarFile"
                          className="form-control"
                          onChange={handleFileChange}
                        />
                      </div>

                      {/* Passport */}
                      <div className="col-md-3">
                        <div className="form-floating mb-2">
                          <input
                            name="passport"
                            value={formData.passport}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Passport Number"
                          />
                          <label>Passport Number</label>
                        </div>

                        <input
                          type="file"
                          name="passportFile"
                          className="form-control"
                          onChange={handleFileChange}
                        />
                      </div>

                      {/* Driving License */}
                      <div className="col-md-3">
                        <div className="form-floating mb-2">
                          <input
                            name="license"
                            value={formData.license}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Driving License"
                          />
                          <label>Driving License</label>
                        </div>

                        <input
                          type="file"
                          name="licenseFile"
                          className="form-control"
                          onChange={handleFileChange}
                        />
                      </div>
                    </div>
                  )}

                  {/* STEP 4 BANK */}
                  {step === 4 && (
                    <div className="row g-3">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold">Bank Details</h5>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="bankName"
                            value={formData.bankName}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Bank Name"
                          />
                          <label>Bank Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="accountHolder"
                            value={formData.accountHolder}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Account Holder Name"
                          />
                          <label>Account Holder Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="accountNumber"
                            value={formData.accountNumber}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Account Number"
                          />
                          <label>Account Number</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="ifsc"
                            value={formData.ifsc}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="IFSC Code"
                          />
                          <label>IFSC Code</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="branch"
                            value={formData.branch}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Branch"
                          />
                          <label>Branch</label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 5 EMERGENCY */}
                  {step === 5 && (
                    <div className="row g-3">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold">Emergency Contact</h5>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="contactName"
                            value={formData.contactName}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Contact Name"
                          />
                          <label>Contact Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="relationship"
                            value={formData.relationship}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Relationship"
                          />
                          <label>Relationship</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            name="contactNumber"
                            value={formData.contactNumber}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Contact Number"
                          />
                          <label>Contact Number</label>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="d-flex justify-content-between mt-4">
              {step > 1 && (
                <button
                  className="btn btn-outline-secondary"
                  onClick={prevStep}
                >
                  Previous
                </button>
              )}

              {step < totalSteps && (
                <button className="btn btn-success ms-auto" onClick={nextStep}>
                  Next
                </button>
              )}

              {step === totalSteps && (
                <button className="btn btn-primary ms-auto">Update</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditEmployee;
