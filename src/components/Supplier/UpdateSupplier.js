import React, {useState, useEffect} from "react";
import {useNavigate, useParams} from "react-router-dom"
import { getSuppliers, updateSupplier } from "./SupplierServices";

function UpdateSupplier() {
    const navigate = useNavigate();
    const {id} = useParams();

    const [Suppliername, setSuppliername] = useState("");
    const [SupplierAddress, setSupplierAddress] = useState("");
    const [SupplierPhone, setSupplierPhone] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(()=> {
        setLoading(true);
        getSuppliers().then((res)=> {
            const supplier = res.data.find((supp) => supp.supp_id === parseInt(id));
            if(supplier) {
                setSuppliername(supplier.supp_name);
                setSupplierAddress(supplier.supp_address);
                setSupplierPhone(supplier.supp_phone);
            }
            setLoading(false)
        }).catch(() => setLoading(false));
    }, [id])    
    const handleSuppliername = (e) => {
        setSuppliername(e.target.value);
    }
    const handleSupplierAddress = (e) => {
        setSupplierAddress(e.target.value);
    }
    const handleSupplierPhone = (e) => {
        setSupplierPhone(e.target.value);
    }
    const resetForm = () => {
        setSuppliername("");
        setSupplierAddress("");
        setSupplierPhone(""); 
    }

    function savesupplier(e) {
        e.preventDefault();

        const Supplier = {
            supp_name: Suppliername,
            supp_address: SupplierAddress,
            supp_phone: SupplierPhone
        }
        updateSupplier(id, Supplier).then(()=>{
            window.alert("Customer details have been updated")
            resetForm();
            navigate('/getsupplier')
        })
    }
    return(
        <div>
            <h1>Update Supplier</h1>
            <form onSubmit={savesupplier}>
                <input type="text" placeholder="Supplier Name" value={Suppliername} onChange={handleSuppliername}/><br></br>
                <input type="text" placeholder="Supplier Address" value={SupplierAddress} onChange={handleSupplierAddress}/><br></br>
                <input type="text" placeholder="Supplier Phone" value={SupplierPhone} onChange={handleSupplierPhone}/><br></br>
                <button type="submit">Update</button>
            </form>
        </div>
    )
}
export default UpdateSupplier;