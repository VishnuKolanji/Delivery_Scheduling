import React, {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import { getSuppliers, deleteSupplier } from "./SupplierServices";

function ViewSupplier() {
    const navigate = useNavigate();
    const [suppliers, setSuppliers] = useState([]);
    const loadSupplier = () => {
        getSuppliers().then((res) => setSuppliers(res.data));
    }
useEffect(()=> {
    loadSupplier();
},[]);

const handleDelete = (id) => {
    if(window.confirm("Are you want to delete the Supplier"))
        deleteSupplier(id).then(() => {
            loadSupplier();
            window.alert("Supplier has been deleted");
        })
}
    return(
        <div>
            
            <h1>Supplier List</h1>
            <table border="1">
                <thead>
                <th>Supplier ID</th>
                <th>Supplier Name</th>
                <th>Supplier Address</th>
                <th>Supplier Phone</th>
                <th>Edit</th>
                <th>Delete</th>
                </thead>
                <tbody>
                    {suppliers.map((s)=> (
                    <tr key={s.id}>
                    <td>{s.supp_id}</td>
                    <td>{s.supp_name}</td>
                    <td>{s.supp_address}</td>
                    <td>{s.supp_phone}</td>
                    <td><button onClick={() => navigate(`/updateSupplier/${s.supp_id}`)}>Edit</button></td>
                    <td><button onClick={()=> handleDelete(s.supp_id)}>Delete</button></td>
                    </tr>)
                    )}
                    
                </tbody>
            </table>
            <button onClick={()=> navigate('/addSupplier')}>Add Supplier</button><hr></hr>
            
        </div>
    )
}
export default ViewSupplier;