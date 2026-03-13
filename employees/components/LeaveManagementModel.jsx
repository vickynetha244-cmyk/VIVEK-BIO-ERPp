import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BreadCrumb from "../../../components/BreadCrumb";

const LeaveManagementModel = () => {

    const [[step, direction], setStep] = useState([1, 0]);
    const totalSteps = 2;

    const [formData, setFormData] = useState({

        employee: "",
        leaveType: "",
        leaveStartDate: "",
        leaveEndDate: "",
        totalDays: "",
        reason: "",
        attachment: "",
        managerApproval: "",
        leaveStatus: "",

        policyLeaveType: "",
        annualLeaveLimit: "",
        carryForwardLimit: "",
        encashmentAllowed: ""

    });

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        if (files) {
            setFormData(prev => ({ ...prev, [name]: files[0] }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }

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
            opacity: 0
        }),
        center: { x: 0, opacity: 1 },
        exit: (direction) => ({
            x: direction > 0 ? -120 : 120,
            opacity: 0
        })
    };

    return (
        <>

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

                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <BreadCrumb subLabel="HR Management" pageTitle="Leave Management" />
                    </div>

                    <div className="container mt-4">

                        {/* STEP BAR */}

                        <div className="row justify-content-center mb-4">
                            <div className="col-lg-11">

                                <div className="d-flex align-items-center w-50 mx-auto mb-3">

                                    {[...Array(totalSteps)].map((_, index) => (

                                        <React.Fragment key={index}>

                                            <div
                                                className={`rounded-circle step-circle ${step > index ? "bg-primary" : "bg-secondary-subtle"
                                                    }`}
                                            ></div>

                                            {index !== totalSteps - 1 && (

                                                <div
                                                    className={`flex-grow-1 step-line ${step > index + 1 ? "bg-primary" : "bg-secondary-subtle"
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

                                            {/* STEP 1 LEAVE REQUEST */}

                                            {step === 1 && (

                                                <div className="row g-3">

                                                    <div className="col-12 mb-2">
                                                        <h5 className="fw-semibold">Leave Request</h5>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <input
                                                                name="employee"
                                                                value={formData.employee}
                                                                onChange={handleChange}
                                                                className="form-control"
                                                                placeholder="Employee"
                                                            />
                                                            <label>Employee</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <select
                                                                name="leaveType"
                                                                value={formData.leaveType}
                                                                onChange={handleChange}
                                                                className="form-select"
                                                            >
                                                                <option value="">Select Leave Type</option>
                                                                <option>Sick Leave</option>
                                                                <option>Casual Leave</option>
                                                                <option>Annual Leave</option>
                                                                <option>Maternity Leave</option>
                                                            </select>
                                                            <label>Leave Type</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <input
                                                                type="date"
                                                                name="leaveStartDate"
                                                                value={formData.leaveStartDate}
                                                                onChange={handleChange}
                                                                className="form-control"
                                                            />
                                                            <label>Leave Start Date</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <input
                                                                type="date"
                                                                name="leaveEndDate"
                                                                value={formData.leaveEndDate}
                                                                onChange={handleChange}
                                                                className="form-control"
                                                            />
                                                            <label>Leave End Date</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <input
                                                                name="totalDays"
                                                                value={formData.totalDays}
                                                                onChange={handleChange}
                                                                className="form-control"
                                                                placeholder="Total Days"
                                                            />
                                                            <label>Total Days</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-6">
                                                        <div className="form-floating">
                                                            <textarea
                                                                name="reason"
                                                                value={formData.reason}
                                                                onChange={handleChange}
                                                                className="form-control"
                                                                placeholder="Reason"
                                                                style={{ height: "60px" }}
                                                            ></textarea>
                                                            <label>Reason</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <label className="form-label">Attachment</label>
                                                        <input
                                                            type="file"
                                                            name="attachment"
                                                            className="form-control"
                                                            onChange={handleChange}
                                                        />
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <select
                                                                name="managerApproval"
                                                                value={formData.managerApproval}
                                                                onChange={handleChange}
                                                                className="form-select"
                                                            >
                                                                <option value="">Manager Approval</option>
                                                                <option>Approved</option>
                                                                <option>Pending</option>
                                                                <option>Rejected</option>
                                                            </select>
                                                            <label>Manager Approval</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <select
                                                                name="leaveStatus"
                                                                value={formData.leaveStatus}
                                                                onChange={handleChange}
                                                                className="form-select"
                                                            >
                                                                <option value="">Leave Status</option>
                                                                <option>Approved</option>
                                                                <option>Pending</option>
                                                                <option>Rejected</option>
                                                            </select>
                                                            <label>Leave Status</label>
                                                        </div>
                                                    </div>

                                                </div>

                                            )}

                                            {/* STEP 2 LEAVE POLICY */}

                                            {step === 2 && (

                                                <div className="row g-3">

                                                    <div className="col-12 mb-2">
                                                        <h5 className="fw-semibold">Leave Policy</h5>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <input
                                                                name="policyLeaveType"
                                                                value={formData.policyLeaveType}
                                                                onChange={handleChange}
                                                                className="form-control"
                                                                placeholder="Leave Type"
                                                            />
                                                            <label>Leave Type</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <input
                                                                name="annualLeaveLimit"
                                                                value={formData.annualLeaveLimit}
                                                                onChange={handleChange}
                                                                className="form-control"
                                                                placeholder="Annual Leave Limit"
                                                            />
                                                            <label>Annual Leave Limit</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <input
                                                                name="carryForwardLimit"
                                                                value={formData.carryForwardLimit}
                                                                onChange={handleChange}
                                                                className="form-control"
                                                                placeholder="Carry Forward Limit"
                                                            />
                                                            <label>Carry Forward Limit</label>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-3">
                                                        <div className="form-floating">
                                                            <select
                                                                name="encashmentAllowed"
                                                                value={formData.encashmentAllowed}
                                                                onChange={handleChange}
                                                                className="form-select"
                                                            >
                                                                <option value="">Encashment Allowed</option>
                                                                <option>Yes</option>
                                                                <option>No</option>
                                                            </select>
                                                            <label>Encashment Allowed</label>
                                                        </div>
                                                    </div>

                                                </div>

                                            )}

                                        </motion.div>

                                    </AnimatePresence>

                                </div>

                                {/* NAVIGATION */}

                                <div className="d-flex justify-content-between mt-4">

                                    {step > 1 && (
                                        <button className="btn btn-outline-secondary" onClick={prevStep}>
                                            Previous
                                        </button>
                                    )}

                                    {step < totalSteps && (
                                        <button className="btn btn-success ms-auto" onClick={nextStep}>
                                            Next
                                        </button>
                                    )}

                                    {step === totalSteps && (
                                        <button className="btn btn-primary ms-auto">
                                            Submit
                                        </button>
                                    )}

                                </div>

                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default LeaveManagementModel;