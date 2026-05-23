import React, {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import { getPurchase,addPurchase, updatePurchase, deletePurchase } from "./PurchaseServices";
import { getSuppliers } from "../Supplier/SupplierServices";
import { getProducts } from "../Product/Productservices";

function CreatePurchase() {
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [suppliers, setSuppliers] = useState([]);

    const [purchaseDate, setPurchaseDate] = useState("");
    const [suppliername, setSupplierName] = useState("");
    const [productName, setProductName] = useState("");
    const [purchaseQTY, setPurchaseQTY] = useState("");

    const loadProduct = () => {
        getProducts().then((res)=> 
            setProducts(res.data));
    }
    const loadSupplier = () => {
        getSuppliers().then((res)=> setSuppliers(res.data));   
    };
    useEffect(()=> {
        loadProduct();
        loadSupplier();
    },[])

    const resetForm = () => {
        setPurchaseDate("");
        setSupplierName("");
        setProductName("");
        setPurchaseQTY("");
    }
 
    const savePurchase = (e) => {
        e.preventDefault();

        const Purchases = {
            pur_date : purchaseDate,
            supp_name : suppliername,
            pro_name : productName,
            pur_qty : purchaseQTY
        }
        addPurchase(Purchases).then(()=> {
            resetForm();
            window.alert("Stock has been entered")
        })
    }
    return(
        
        <div>
            <div>
                <h1>Stock Entry</h1>
                <table border="1">
                    <tbody>
                           <tr>
                            <td>
                                <label>Select Date</label>
                            </td>
                            <td>
                                <input type="date" value={purchaseDate} onChange={(e)=> setPurchaseDate(e.target.value)}></input>
                            </td>
                           </tr>
                            <tr>
                                <td><label>Select Suppliers</label></td>
                                <td>:<select value={suppliername} onChange={(e)=> setSupplierName(e.target.value)}>
                                    <option value="">---Supplier---</option>
                                    {suppliers.map((s)=> (
                                        <option key={s.id} value={s.id}>{s.supp_name}</option>
                                    ))}
                                </select></td>
                            </tr>
                            <tr>
                                <td><label>Select Product</label></td>
                                <td><select value={productName} onChange={(e)=>setProductName(e.target.value)}>
                                    <option value="">---Product---</option>
                                    {products.map((P)=> (
                                        <option key={P.id} value={P.id}>{P.pro_name}</option>
                                    ))}
                                </select>
                                </td>      
                            </tr>
                            <tr>
                            <td><label value={purchaseQTY} onChange={(e)=> setPurchaseQTY(e.target.value)}>Enter Quantity</label></td>
                            <td><input type="number"></input></td>
                            </tr>
                            <tr rowspan="">
                                <td>
                                    <button onClick={(e)=>savePurchase(e)}>Save Transaction</button>
                                </td>
                            </tr>
                    </tbody>
                </table>

            </div>
            
        </div>
    )
}
export default CreatePurchase;