import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Stepper, Step } from "react-form-stepper";
import BreadCrumb from "../../components/BreadCrumb";

const AddEmployee = () => {
  const [[step, direction], setStep] = useState([1, 0]);

  const totalSteps = 5;

  const nextStep = () => {
    if (step < totalSteps) {
      setStep([step + 1, 1]);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep([step - 1, -1]);
    }
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 120 : -120,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? -120 : 120,
      opacity: 0,
    }),
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <BreadCrumb subLabel="HR Management" pageTitle="Add Employee" />
      </div>

      <div className="container mt-4">
        {/* Stepper */}
        <div className="row justify-content-center mb-4">
          <div className="col-lg-11">
            <div className="d-flex align-items-center w-50 mx-auto mb-3">

              {[...Array(totalSteps)].map((_, index) => (
                <React.Fragment key={index}>

                  {/* Step Circle */}
                  <div
                    className="rounded-circle"
                    style={{
                      width: "16px",
                      height: "16px",
                      backgroundColor: step >= index + 1 ? "#0d6efd" : "#dee2e6",
                      transition: "all .3s ease"
                    }}
                  />

                  {/* Step Line */}
                  {index !== totalSteps - 1 && (
                    <div
                      style={{
                        flex: 1,
                        height: "4px",
                        backgroundColor:
                          step > index + 1 ? "#0d6efd" : "#dee2e6",
                        transition: "all .3s ease"
                      }}
                    />
                  )}

                </React.Fragment>
              ))}

            </div>
          </div>
        </div>

        {/* FORM */}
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
                  {/* STEP 1 */}
                  {step === 1 && (
                    <div className="row g-3">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold ">Personal Information</h5>
                      </div>
                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Employee ID"
                          />
                          <label>Employee ID</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="First Name"
                          />
                          <label>First Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Last Name"
                          />
                          <label>Last Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <select className="form-select">
                            <option>Select Gender</option>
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
                            className="form-control"
                            placeholder="DOB"
                          />
                          <label>Date of Birth</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <select className="form-select">
                            <option>Select Status</option>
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
                            className="form-control"
                            placeholder="Email"
                          />
                          <label>Email</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Phone Number"
                          />
                          <label>Phone Number</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Address"
                          />
                          <label>Address</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input className="form-control" placeholder="City" />
                          <label>City</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input className="form-control" placeholder="State" />
                          <label>State</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Country"
                          />
                          <label>Country</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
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

                  {/* STEP 2 */}
                  {step === 2 && (
                    <div className="row g-3">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold ">Employment Information</h5>
                      </div>
                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Employee Code"
                          />
                          <label>Employee Code</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Department"
                          />
                          <label>Department</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Designation"
                          />
                          <label>Designation</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <select className="form-select">
                            <option>Select Type</option>
                            <option>Full Time</option>
                            <option>Contract</option>
                            <option>Intern</option>
                          </select>
                          <label>Employment Type</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input type="date" className="form-control" />
                          <label>Joining Date</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input type="date" className="form-control" />
                          <label>Confirmation Date</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Work Location"
                          />
                          <label>Work Location</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Reporting Manager"
                          />
                          <label>Reporting Manager</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <select className="form-select">
                            <option>Active</option>
                            <option>Probation</option>
                            <option>Resigned</option>
                          </select>
                          <label>Employee Status</label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3
                  {step === 3 && (
                    <div className="row g-3">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold">Identification Details</h5>
                      </div>
                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="PAN Number"
                            name="pan"
                          />
                          <label>PAN Number</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <label className="form-label">Upload PAN</label>
                        <input
                          type="file"
                          className="form-control"
                          name="panFile"
                        />
                      </div>
                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Aadhaar Number"
                            name="aadhaar"
                          />
                          <label>Aadhaar Number</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <label className="form-label">Upload Aadhaar</label>
                        <input
                          type="file"
                          className="form-control"
                          name="aadhaarFile"
                        />
                      </div>
                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Passport Number"
                            name="passport"
                          />
                          <label>Passport Number</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <label className="form-label">Upload Passport</label>
                        <input
                          type="file"
                          className="form-control"
                          name="passportFile"
                        />
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Driving License"
                            name="license"
                          />
                          <label>Driving License</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <label className="form-label">Upload License</label>
                        <input
                          type="file"
                          className="form-control"
                          name="licenseFile"
                        />
                      </div>
                    </div>
                  )} */}

                  {/* STEP 3 */}
                  {step === 3 && (
                    <div className="row g-4">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold">Identification Details</h5>
                      </div>

                      {/* PAN */}
                      <div className="col-md-3">
                        <div className="form-floating mb-2">
                          <input
                            className="form-control"
                            placeholder="PAN Number"
                            name="pan"
                          />
                          <label>PAN Number</label>
                        </div>

                        <input
                          type="file"
                          className="form-control"
                          name="panFile"
                        />
                      </div>

                      {/* Aadhaar */}
                      <div className="col-md-3">
                        <div className="form-floating mb-2">
                          <input
                            className="form-control"
                            placeholder="Aadhaar Number"
                            name="aadhaar"
                          />
                          <label>Aadhaar Number</label>
                        </div>

                        <input
                          type="file"
                          className="form-control"
                          name="aadhaarFile"
                        />
                      </div>

                      {/* Passport */}
                      <div className="col-md-3">
                        <div className="form-floating mb-2">
                          <input
                            className="form-control"
                            placeholder="Passport Number"
                            name="passport"
                          />
                          <label>Passport Number</label>
                        </div>

                        <input
                          type="file"
                          className="form-control"
                          name="passportFile"
                        />
                      </div>

                      {/* Driving License */}
                      <div className="col-md-3">
                        <div className="form-floating mb-2">
                          <input
                            className="form-control"
                            placeholder="Driving License"
                            name="license"
                          />
                          <label>Driving License</label>
                        </div>

                        <input
                          type="file"
                          className="form-control"
                          name="licenseFile"
                        />
                      </div>
                    </div>
                  )}
                  {/* STEP 4 */}
                  {step === 4 && (
                    <div className="row g-3">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold ">Bank Detials</h5>
                      </div>
                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Bank Name"
                          />
                          <label>Bank Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Account Holder Name"
                          />
                          <label>Account Holder Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Account Number"
                          />
                          <label>Account Number</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="IFSC Code"
                          />
                          <label>IFSC Code</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Branch"
                          />
                          <label>Branch</label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 5 */}
                  {step === 5 && (
                    <div className="row g-3">
                      <div className="col-12 mb-2">
                        <h5 className="fw-semibold ">Emergency Contact</h5>
                      </div>
                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Contact Name"
                          />
                          <label>Contact Name</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
                            className="form-control"
                            placeholder="Relationship"
                          />
                          <label>Relationship</label>
                        </div>
                      </div>

                      <div className="col-md-3">
                        <div className="form-floating">
                          <input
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

            {/* Buttons */}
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
      </div>
    </>
  );
};

export default AddEmployee;
