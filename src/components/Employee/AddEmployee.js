import React, {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {getEmployees, addEmployee} from "./EmployeeServices";

function AddEmployee() {
    const [employeeName, setEmployeeName] = useState("");
    const [employeeDesign, setEmployeeDesign] = useState("");
    const [employeeBranch, setEmployeeBranch] = useState("");
    const [employeeSalary, setEmployeeSalary] = useState("");
    const [employeeAddress, setEmployeeAddress] = useState("");
    const [employeePhone, setEmployeePhone] = useState("");
    const navigate = useNavigate();
    const resetForm = () => {
        setEmployeeName("");
        setEmployeeDesign("");
        setEmployeeBranch("");
        setEmployeeSalary("");
        setEmployeeAddress("");
        setEmployeePhone("");
    };
    function saveEmployee(e) {
        e.preventDefault();

        const employee = {
            emp_name: employeeName,
            emp_design: employeeDesign,
            emp_branch: employeeBranch,
            emp_salary: employeeSalary,
            emp_address: employeeAddress,
            emp_phone: employeePhone
        }
        addEmployee(employee).then(() => {
            window.alert("Employee added successfully");
            resetForm();
            navigate("/getemployee");
        })
    }
    return(
        <div>
            <h1>Add Employee</h1>
            <input type="text" placeholder="Employee Name" value={employeeName} onChange={(e) => setEmployeeName(e.target.value)}/><br></br>
            <input type="text" placeholder="Employee Designation" value={employeeDesign} onChange={(e) => setEmployeeDesign(e.target.value)}/><br></br>
            <input type="text" placeholder="Employee Branch" value={employeeBranch} onChange={(e) => setEmployeeBranch(e.target.value)}/><br></br>
            <input type="text" placeholder="Employee Salary" value={employeeSalary} onChange={(e) => setEmployeeSalary(e.target.value)}/><br></br>
            <input type="text" placeholder="Employee Address" value={employeeAddress} onChange={(e) => setEmployeeAddress(e.target.value)}/><br></br>
            <input type="text" placeholder="Employee Phone" value={employeePhone} onChange={(e) => setEmployeePhone(e.target.value)}/><br></br>
            <button className="btn btn-success" onClick={(e) => saveEmployee(e)}>Save Employee</button>
        </div>
    )
}
export default AddEmployee;