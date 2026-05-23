import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import { addSupplier} from "./SupplierServices";

function AddSupplier() {
    const navigate = useNavigate();
    const [suppliername, setSuppliername] = useState("");
    const [supplierAddress,setSupplierAddress] = useState("");
    const [supplierPhone, setSupplierPhone] = useState("");

    const resetForm = () => {
       setSuppliername("");
       setSupplierAddress("");
       setSupplierPhone("");
    }
    function saveSupplier(e) {
        e.preventDefault();

        const supplier = {
            supp_name: suppliername,
            supp_address: supplierAddress,
            supp_phone: supplierPhone
        }
        addSupplier(supplier).then(()=>{
            window.alert("New supplier has been Added");
            resetForm();
            navigate("/GetSupplier");
        })
    }
    return(
        <div>
            <h1>Add Supplier</h1>
            <input type="text" placeholder= "Supplier Name" value={suppliername} onChange={(e)=> setSuppliername(e.target.value)}/><br></br>
            <input type="text" placeholder= "supplier Address" value={supplierAddress} onChange={(e)=> setSupplierAddress(e.target.value)}/><br></br>
            <input type="text" placeholder="supplier Phone" value={supplierPhone} onChange={(e)=> setSupplierPhone(e.target.value)}/><br></br>
            <button onClick={(e)=> saveSupplier(e)}>Save</button>
        </div>
    )
}
export default AddSupplier;