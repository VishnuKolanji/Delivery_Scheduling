import React, {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {getCustomer, deleteCustomer} from "./CustomerServices";

function GetCustomer() {
    const navigate = useNavigate();
    const [customers, setCustomers] = useState([]);
    const loadcustomers = () => {
        getCustomer().then((res) => {
            setCustomers(res.data);
        })     
    }
    useEffect(() => {
        loadcustomers();
    },[]);
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this customer?")) {
            deleteCustomer(id).then(() => {
                alert("Customer deleted successfully.");
                loadcustomers();
            })
        }
    }
    return(
        <div>
            <h1>Customer List</h1>
            <table border="1">
                <thead>
                    <tr>
                        <th>Customer ID</th>
                        <th>CRO_Number</th>
                        <th>Customer Name</th>
                        <th>Route</th>
                        <th>Address</th>
                        <th>Phone</th>
                        <th>Joined Date</th>
                        <th>Customer Status</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((c) => (
                        <tr key={c.id}>
                        <td>{c.cust_id}</td>
                        <td>{c.cust_cro_no}</td>
                        <td>{c.cust_name}</td>
                        <td>{c.cust_route}</td>
                        <td>{c.cust_address}</td>
                        <td>{c.cust_phone}</td>
                        <td>{c.cust_joindate}</td>
                        <td>{c.cust_status}</td>
                        <td><button onClick={() => navigate(`/updateCustomer/${c.cust_id}`)}>Edit</button></td>
                        <td><button onClick={() => handleDelete(c.cust_id)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
                </table>
                <button onClick={() => navigate("/add-customer")}>Add Customer</button>   
        </div>
    )
    
}
export default GetCustomer;