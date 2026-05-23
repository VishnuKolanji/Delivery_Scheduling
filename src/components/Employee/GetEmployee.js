import React, {useState, useEffect} from "react";
import { useNavigate} from "react-router-dom";
import { getEmployees,deleteEmployee } from "./EmployeeServices";

function GetEmployee() {
    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);
    const loadEmployee = () => {
        getEmployees().then((res) => setEmployees(res.data));
    }
    useEffect(() => {
        loadEmployee();
    },[]);
    const handleDelete = (id) => {
        if(window.confirm("Are you sure you want to delete this employee?")){
            deleteEmployee(id).then(() => {
                loadEmployee();
                window.alert("Employee deleted successfully");
            });
        }
    };
    return(
        <div>
            <h1>Employee List</h1>
            <table border="1">
                <thead>
                    <tr>
                        <th>Employee ID</th>
                        <th>Employee Name</th>
                        <th>Employee Designation</th>
                        <th>Employee Branch</th>
                        <th>Employee Salary</th>
                        <th>Employee Address</th>
                        <th>Employee Phone</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((e) => (
                        <tr key={e.id}>
                        <td>{e.emp_id}</td>
                        <td>{e.emp_name}</td>
                        <td>{e.emp_design}</td>
                        <td>{e.emp_branch}</td>
                        <td>{e.emp_salary}</td>
                        <td>{e.emp_address}</td>
                        <td>{e.emp_phone}</td>
                        <td><button onClick={()=> navigate(`/updateemployee/${e.emp_id}`)}>Edit</button></td>
                        <td><button onClick={() => handleDelete(e.emp_id)}>Delete</button></td>
                    </tr>
                    ))}
                </tbody>
            </table>
            <button onClick={() => navigate("/addemployee")}>Add Employee</button>
        </div>
    )
}
export default GetEmployee;