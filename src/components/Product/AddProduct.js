import React, {useState, useEffect} from "react";
import { Navigate, useNavigate } from "react-router-dom";
import ProductCrud from "./ProductCrud";
import { getProducts, addProduct } from "./Productservices";

function AddProduct() {
    const [products, setProducts] = useState([]);
    const loadProducts = () => {
        getProducts().then((res) => setProducts(res.data));
    }
    useEffect(() => {
        loadProducts();
    }, []);

    const [productname, setProductname] = useState(""); 
    const [productqty, setProductqty] = useState("");
    const handleProductname = (e) =>{
        setProductname(e.target.value);
    };
    
    const handleProductQTY = (e) => {
        setProductqty(e.target.value);
    }
    const Navigate = useNavigate();
    const resetForm = () => {
        setProductname("");
        setProductqty("");
    };
    function saveproduct(e) {
        e.preventDefault();
        const product = { pro_name: productname, pro_qty: productqty };
        addProduct(product).then(() => {
            loadProducts();
            window.alert("Product added successfully");
            resetForm();
            Navigate('/productMaster');
        });
    }
    return (
        <div>
            <h1>Add Product</h1>
            <input type="text" placeholder="Product Name" value={productname} onChange={handleProductname}/><br></br>
            <input type="text" placeholder="Product QTY" value={productqty} onChange={handleProductQTY}/><br></br>
            <button onClick={(e) =>saveproduct(e)}>Save Product</button>
        </div>
    )};
export default AddProduct;