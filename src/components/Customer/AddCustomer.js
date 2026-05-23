import React, {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {addCustomer, getCustomer} from "./CustomerServices";

function AddCustomers() {
    const navigate = useNavigate();

    const [customername, setCustomername] = useState("");
    const [croNumber, setcroNumber] = useState("");
    const [customerRoute, setCustomerRoute] = useState("");
    const [customerAddress, setCustomerAddress] = useState("");
    const [customerphone, setCustomerPhone] = useState("");
    const [customerJoinedDate, setCustomerJoinedDate] = useState("");
    const [customerStatus, setCustomerStatus] = useState("");

    const resetFrom = () => {
        setCustomername("");
        setcroNumber("");
        setCustomerRoute("");
        setCustomerAddress("");
        setCustomerPhone("");
        setCustomerJoinedDate("");
        setCustomerStatus("");
    }
    function saveCustomer(e) {
        e.preventDefault();
        const customer = {
            cust_name: customername,
            cust_cro_no: croNumber,
            cust_route: customerRoute,
            cust_address: customerAddress,
            cust_phone: customerphone,
            cust_joindate: customerJoinedDate,
            cust_status: customerStatus
        }
        addCustomer(customer)
            .then(() => {
                window.alert("Customer added successfully");
                resetFrom();
                navigate("/getcustomer");
            })
            .catch((error) => {
                console.error("Error adding customer:", error);
                if (error.response) {
                    // Server responded with a status outside 2xx
                    alert(`Failed to add customer: ${error.response.status} ${error.response.statusText}`);
                } else if (error.request) {
                    // Request made but no response (network / CORS / server down)
                    alert("Network error: could not reach backend. Ensure the backend is running and CORS/proxy is configured.");
                } else {
                    alert(`Error: ${error.message}`);
                }
            });     
    }
    return(
        <div>
            <h1>Add Customer</h1>
            <input type="text" placeholder="Customer Name" value={customername} onChange={(e)=> setCustomername(e.target.value)}/><br></br>
            <input type="text" placeholder="CRO Number" value={croNumber} onChange={(e)=>setcroNumber(e.target.value)}/><br></br>
            <input type="text" placeholder="Customer Route" value={customerRoute} onChange={(e)=>setCustomerRoute(e.target.value)}/><br></br>
            <input type="text" placeholder="Customer Address" value={customerAddress} onChange={(e)=>setCustomerAddress(e.target.value)}/><br></br>
            <input type="text" placeholder="Customer Phone" value={customerphone} onChange={(e)=> setCustomerPhone(e.target.value)}/><br></br>
            <input type="text" placeholder="Customer Joined Date" value={customerJoinedDate} onChange={(e)=> setCustomerJoinedDate(e.target.value)}/><br></br>
            <input type="text" placeholder="Customer Status" value={customerStatus} onChange={(e)=> setCustomerStatus(e.target.value)}/><br></br>
            <button className="btn btn-success" onClick={(e) =>saveCustomer(e)}>Save Customer</button>
        </div>  
    )
}
export default AddCustomers;