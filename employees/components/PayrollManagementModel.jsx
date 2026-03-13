import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BreadCrumb from "../../../components/BreadCrumb";

const PayrollManagementModel = () => {

  const [[step, direction], setStep] = useState([1, 0]);
  const totalSteps = 3;

  const [formData, setFormData] = useState({

    employee: "",
    payGrade: "",
    salaryEffectiveDate: "",
    basicSalary: "",
    hra: "",
    specialAllowance: "",
    conveyanceAllowance: "",
    medicalAllowance: "",
    otherAllowances: "",

    providentFund: "",
    esi: "",
    professionalTax: "",
    incomeTax: "",
    loanDeduction: "",
    insuranceDeduction: "",

    payrollMonth: "",
    employeeId: "",
    workingDays: "",
    paidDays: "",
    overtimePay: "",
    bonus: "",
    incentives: "",
    grossSalary: "",
    totalDeductions: "",
    netSalary: "",
    payslipGenerated: "",
    paymentStatus: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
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

                  <div
                    className="rounded-circle"
                    style={{
                      width: "16px",
                      height: "16px",
                      backgroundColor: step >= index + 1 ? "#0d6efd" : "#dee2e6"
                    }}
                  />

                  {index !== totalSteps - 1 && (
                    <div
                      style={{
                        flex: 1,
                        height: "4px",
                        backgroundColor: step > index + 1 ? "#0d6efd" : "#dee2e6"
                      }}
                    />
                  )}

                </React.Fragment>
              ))}

            </div>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-2">
          <BreadCrumb subLabel="HR Management" pageTitle="Payroll Management" />
        </div>

        <div className="row justify-content-center">

          <div className="col-lg-11">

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

                {/* STEP 1 SALARY STRUCTURE */}

                {step === 1 && (

                  <div className="row g-3">

                    <div className="col-12 mb-2">
                      <h5 className="fw-semibold">Salary Structure</h5>
                    </div>

                    {[
                      ["employee", "Employee"],
                      ["payGrade", "Pay Grade"],
                      ["salaryEffectiveDate", "Salary Effective Date"],
                      ["basicSalary", "Basic Salary"],
                      ["hra", "HRA"],
                      ["specialAllowance", "Special Allowance"],
                      ["conveyanceAllowance", "Conveyance Allowance"],
                      ["medicalAllowance", "Medical Allowance"],
                      ["otherAllowances", "Other Allowances"]
                    ].map(([name, label]) => (

                      <div className="col-md-3" key={name}>
                        <div className="form-floating">

                          <input
                            type={name === "salaryEffectiveDate" ? "date" : "text"}
                            name={name}
                            value={formData[name]}
                            onChange={handleChange}
                            className="form-control"
                            placeholder={label}
                          />

                          <label>{label}</label>

                        </div>
                      </div>

                    ))}

                  </div>

                )}

                {/* STEP 2 DEDUCTIONS */}

                {step === 2 && (

                  <div className="row g-3">

                    <div className="col-12 mb-2">
                      <h5 className="fw-semibold">Deductions</h5>
                    </div>

                    {[
                      ["providentFund", "Provident Fund"],
                      ["esi", "ESI"],
                      ["professionalTax", "Professional Tax"],
                      ["incomeTax", "Income Tax"],
                      ["loanDeduction", "Loan Deduction"],
                      ["insuranceDeduction", "Insurance Deduction"]
                    ].map(([name, label]) => (

                      <div className="col-md-3" key={name}>
                        <div className="form-floating">

                          <input
                            name={name}
                            value={formData[name]}
                            onChange={handleChange}
                            className="form-control"
                            placeholder={label}
                          />

                          <label>{label}</label>

                        </div>
                      </div>

                    ))}

                  </div>

                )}

                {/* STEP 3 PAYROLL PROCESSING */}

                {step === 3 && (

                  <div className="row g-3">

                    <div className="col-12 mb-2">
                      <h5 className="fw-semibold">Payroll Processing</h5>
                    </div>

                    {[
                      ["payrollMonth", "Payroll Month"],
                      ["employeeId", "Employee ID"],
                      ["workingDays", "Working Days"],
                      ["paidDays", "Paid Days"],
                      ["overtimePay", "Overtime Pay"],
                      ["bonus", "Bonus"],
                      ["incentives", "Incentives"],
                      ["grossSalary", "Gross Salary"],
                      ["totalDeductions", "Total Deductions"],
                      ["netSalary", "Net Salary"]
                    ].map(([name, label]) => (

                      <div className="col-md-3" key={name}>
                        <div className="form-floating">

                          <input
                            name={name}
                            value={formData[name]}
                            onChange={handleChange}
                            className="form-control"
                            placeholder={label}
                          />

                          <label>{label}</label>

                        </div>
                      </div>

                    ))}

                    <div className="col-md-3">
                      <div className="form-floating">

                        <select
                          name="payslipGenerated"
                          value={formData.payslipGenerated}
                          onChange={handleChange}
                          className="form-select"
                        >
                          <option value="">Select</option>
                          <option>Yes</option>
                          <option>No</option>
                        </select>

                        <label>Payslip Generated</label>

                      </div>
                    </div>

                    <div className="col-md-3">
                      <div className="form-floating">

                        <select
                          name="paymentStatus"
                          value={formData.paymentStatus}
                          onChange={handleChange}
                          className="form-select"
                        >
                          <option value="">Select</option>
                          <option>Paid</option>
                          <option>Pending</option>
                        </select>

                        <label>Payment Status</label>

                      </div>
                    </div>

                  </div>

                )}

              </motion.div>

            </AnimatePresence>

            {/* Navigation */}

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
                  Process Payroll
                </button>
              )}

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default PayrollManagementModel;