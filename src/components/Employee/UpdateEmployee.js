import React, {useState, useEffect} from "react";
import {useNavigate, useParams} from "react-router-dom";
import { getEmployees,updateEmployee} from "./EmployeeServices";

function UpdateEmployee() {
    const {id} = useParams();
    const navigate = useNavigate();

    const [employeename, setEmployeename] = useState("");
    const [employeedesign, setEmployeedesign] = useState("");
    const [employeebranch, setEmployeebrance] = useState("");
    const [employeesalary, setEmployeesalary] = useState("");
    const [employeeaddress, setEmployeeaddress] = useState("");
    const [employeephone, setEmployeephone] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getEmployees(id)
            .then((res) => {
                const employee = res.data.find((emp) => emp.emp_id === parseInt(id));
                if (employee) {
                    setEmployeename(employee.emp_name);
                    setEmployeedesign(employee.emp_design);
                    setEmployeebrance(employee.emp_branch);
                    setEmployeesalary(employee.emp_salary);
                    setEmployeeaddress(employee.emp_address);
                    setEmployeephone(employee.emp_phone);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching employee:", error);
                alert("Failed to load employee details. Please check the backend API and console for errors.");
                setLoading(false);
            });
    }, [id]);
    const handleEmployeename = (e) => {
        setEmployeename(e.target.value);
    };
    const handleEmployeedesign = (e) => {
        setEmployeedesign(e.target.value);
    };  
    const handleEmployeebrance = (e) => {
        setEmployeebrance(e.target.value);
    };
    const handleEmployeesalary = (e) => {
        setEmployeesalary(e.target.value);
    };
    const handleEmployeeaddress = (e) => {
        setEmployeeaddress(e.target.value);
    };
    const handleEmployeephone = (e) => {
        setEmployeephone(e.target.value);
    };
    const resetForm = () => {
        setEmployeename("");
        setEmployeedesign("");
        setEmployeebrance("");
        setEmployeesalary("");
        setEmployeeaddress("");
        setEmployeephone("");
    };
    const updateemployees = (e) => {
        e.preventDefault();
        const employee = {
            emp_name: employeename,
            emp_design: employeedesign,
            emp_branch: employeebranch,
            emp_salary: employeesalary,
            emp_address: employeeaddress,
            emp_phone: employeephone,
        };
        updateEmployee(id, employee)
            .then(() => {
                window.alert("Employee updated successfully");
                resetForm();
                navigate("/getemployee");
            })
            .catch((error) => {
                console.error("Error updating employee:", error);
                alert("Failed to update employee. Please try again.");
            });
    };
    if (loading) {
        return <div>Loading employee details...</div>;
    }
    return (
        <div>
            <h1>Update Employee</h1>
            <form onSubmit={updateemployees}>
                <div>
                    <input
                        type="text"
                        placeholder="Employee Name"
                        value={employeename}
                        onChange={handleEmployeename}
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Employee Designation"
                        value={employeedesign}
                        onChange={handleEmployeedesign}
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Employee Branch"
                        value={employeebranch}
                        onChange={handleEmployeebrance}
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Employee Salary"
                        value={employeesalary}
                        onChange={handleEmployeesalary}
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Employee Address"
                        value={employeeaddress}
                        onChange={handleEmployeeaddress}
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Employee Phone"
                        value={employeephone}
                        onChange={handleEmployeephone}
                    />
                </div>
                <button type="submit">Update Employee</button>
            </form>
        </div>
    );
}
export default UpdateEmployee;