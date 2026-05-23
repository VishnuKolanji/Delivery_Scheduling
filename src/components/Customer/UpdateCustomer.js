import React, {useState, useEffect} from "react";
import {useNavigate, useParams} from "react-router-dom"
import { getCustomer, updateCustomer } from "./CustomerServices";

function UpdateCustomer() {

const {id} = useParams();    
const navigate = useNavigate();

const [customerName, setCustomerName] = useState("");
const [customerCROno, setCustomerCROno] = useState("");
const [customerRoute, setCustomerRoute] = useState("");
const [customerAddress, setCustomerAddress] = useState("");
const [customerPhone, setCustomerPhone] = useState("");
const [customerJoinedDate, setCustomerJoinedDate] = useState("");
const [customerStatus, setCustomerStatus] = useState("");
const [loading, setLoading] = useState(true);

useEffect(()=> {
    setLoading(true);
    getCustomer(id)
    .then((res)=> {
        const customers = res.data.find((cust) => cust.cust_id === parseInt(id));
       if(customers) {
        setCustomerName(customers.cust_name);
        setCustomerCROno(customers.cust_cro_no);
        setCustomerRoute(customers.cust_route);
        setCustomerAddress(customers.cust_address);
        setCustomerPhone(customers.cust_phone);
        setCustomerJoinedDate(customers.cust_joindate);
        setCustomerStatus(customers.cust_status); 
       }
       setLoading(false);
    }).catch((error)=> {
        console.error("Error fetching customer:", error);
        alert("Failed to load customer details. Please check the backend API and console for errors.");
        setLoading(false);
    })   
},[id]);
const handlecustomername = (e) => {
    setCustomerName(e.target.value);
};
const handlecustomercrono = (e) => {
    setCustomerCROno(e.target.value);
};
const handlecustomerroute = (e) => {
    setCustomerRoute(e.target.value);
};
const handlecustomeraddress = (e) => {
    setCustomerAddress(e.target.value);
};
const handlecustomerphone = (e) => {
    setCustomerPhone(e.target.value);
};
const handlecustomerjoinedate = (e) => {
    setCustomerJoinedDate(e.target.value);
};
const handlecustomerstatus = (e) => {
    setCustomerStatus(e.target.value);
};
const resetForm = () => {
        setCustomerName("");
        setCustomerCROno("");
        setCustomerRoute("");
        setCustomerAddress("");
        setCustomerPhone("");
        setCustomerJoinedDate("");
        setCustomerStatus("");
};
const UpdatedCustomer =(e) => {
    e.preventDefault();
    const customers = {
        cust_name: customerName,
        cust_cro_no: customerCROno,
        cust_route: customerRoute,
        cust_address: customerAddress,
        cust_phone: customerPhone,
        cust_joindate: customerJoinedDate,
        cust_status: customerStatus
    };
    updateCustomer(id, customers).then(()=>{
        // resetForm();
        navigate('/GetCustomer');
        window.alert("Customer has been Updated");
    })
}
if(loading) {
    return <div>Loading Customer Details</div>
}
return (
    <div>
        <form onSubmit={UpdatedCustomer}>
        <h1>Update Customer</h1>
        <input type="text"  placeholder="Customer Name" value={customerName} onChange={handlecustomername}/><br></br>
        <input type="text"  placeholder="Customer CRO No" value={customerCROno} onChange={handlecustomercrono}/><br></br>
        <input type="text"  placeholder="Customer Route" value={customerRoute} onChange={handlecustomerroute}/><br></br>
        <input type="text"  placeholder="Customer Address" value={customerAddress} onChange={handlecustomeraddress}/><br></br>
        <input type="text"  placeholder="Customer Phone" value={customerPhone} onChange={handlecustomerphone}/><br></br>
        <input type="text"  placeholder="Customer Joined Date" value={customerJoinedDate} onChange={handlecustomerjoinedate}/><br></br>
        <input type="text"  placeholder="Customer Status" value={customerStatus} onChange={handlecustomerstatus}/><br></br>
        <button type="submit">Update Customer</button>
        </form>
    </div>
)
}
export default UpdateCustomer;