import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumb from "../../components/BreadCrumb";
import toast from "react-hot-toast";

const CompensationBenefits = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        employeeId: "",
        salaryRevisionDate: "",
        previousSalary: "",
        revisedSalary: "",
        bonusAmount: "",
        benefitType: "",
        insurancePlan: "",
        benefitStartDate: "",
        benefitEndDate: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (
            !form.employeeId ||
            !form.salaryRevisionDate ||
            !form.previousSalary ||
            !form.revisedSalary ||
            !form.benefitType
        ) {
            toast.error("Please fill all required fields");
            return;
        }

        console.log("Compensation & Benefits Created:", form);

        toast.success("Compensation & Benefits saved successfully");

        navigate("/compensation-benefits");

    };

    return (
        <>

            <BreadCrumb subLabel="HR Management" pageTitle="Compensation & Benefits" />

            <div className="row">

                <div className="col-12 col-md-8">

                    <div className="card">

                        <div className="card-body">

                            <form onSubmit={handleSubmit}>

                                {/* Employee ID */}
                                <div className="mb-3">

                                    <label className="form-label">Employee ID *</label>

                                    <input
                                        type="text"
                                        name="employeeId"
                                        className="form-control"
                                        value={form.employeeId}
                                        onChange={handleChange}
                                    />

                                </div>

                                {/* Salary Revision Date */}
                                <div className="mb-3">

                                    <label className="form-label">Salary Revision Date *</label>

                                    <input
                                        type="date"
                                        name="salaryRevisionDate"
                                        className="form-control"
                                        value={form.salaryRevisionDate}
                                        onChange={handleChange}
                                    />

                                </div>

                                {/* Previous Salary & Revised Salary */}
                                <div className="row mb-3">

                                    <div className="col-md-6">

                                        <label className="form-label">Previous Salary *</label>

                                        <input
                                            type="number"
                                            name="previousSalary"
                                            className="form-control"
                                            value={form.previousSalary}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="col-md-6">

                                        <label className="form-label">Revised Salary *</label>

                                        <input
                                            type="number"
                                            name="revisedSalary"
                                            className="form-control"
                                            value={form.revisedSalary}
                                            onChange={handleChange}
                                        />

                                    </div>

                                </div>

                                {/* Bonus Amount */}
                                <div className="mb-3">

                                    <label className="form-label">Bonus Amount</label>

                                    <input
                                        type="number"
                                        name="bonusAmount"
                                        className="form-control"
                                        value={form.bonusAmount}
                                        onChange={handleChange}
                                    />

                                </div>

                                {/* Benefit Type */}
                                <div className="mb-3">

                                    <label className="form-label">Benefit Type *</label>

                                    <select
                                        name="benefitType"
                                        className="form-select"
                                        value={form.benefitType}
                                        onChange={handleChange}
                                    >

                                        <option value="">Select Benefit</option>
                                        <option>Health Insurance</option>
                                        <option>Travel Allowance</option>
                                        <option>Food Allowance</option>
                                        <option>Housing Benefit</option>

                                    </select>

                                </div>

                                {/* Insurance Plan */}
                                <div className="mb-3">

                                    <label className="form-label">Insurance Plan</label>

                                    <select
                                        name="insurancePlan"
                                        className="form-select"
                                        value={form.insurancePlan}
                                        onChange={handleChange}
                                    >

                                        <option value="">Select Plan</option>
                                        <option>Basic Plan</option>
                                        <option>Premium Plan</option>
                                        <option>Family Plan</option>

                                    </select>

                                </div>

                                {/* Benefit Dates */}
                                <div className="row mb-4">

                                    <div className="col-md-6">

                                        <label className="form-label">Benefit Start Date</label>

                                        <input
                                            type="date"
                                            name="benefitStartDate"
                                            className="form-control"
                                            value={form.benefitStartDate}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="col-md-6">

                                        <label className="form-label">Benefit End Date</label>

                                        <input
                                            type="date"
                                            name="benefitEndDate"
                                            className="form-control"
                                            value={form.benefitEndDate}
                                            onChange={handleChange}
                                        />

                                    </div>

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

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </>
    );

};

export default CompensationBenefits;