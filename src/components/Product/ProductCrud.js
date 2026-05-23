import React, { useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {getProducts, addProduct, updateProduct, deleteProduct} from "./Productservices";
import AddProduct from "./AddProduct";
import UpdateProduct from "./updateProduct";
function ProductCrud() {

        const NAV = useNavigate();

    const [products, setproducts] = useState([]);
    const loadProducts = () => {
        getProducts().then((res) => setproducts(res.data));
    };
    useEffect(() => {
        loadProducts();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            deleteProduct(id).then(() => {
                loadProducts();
                window.alert("Product deleted successfully");
            });
        }
    };
    return (
        
        <div>
            <h1>Product Master</h1>
        <table border="1"> 
            <thead>
                <tr>
                    <th>product ID</th>
                    <th>Product Name</th>   
                    <th>Product QTY</th>
                    <th>Edit</th>
                    <th>Delete</th>   
                </tr>
            </thead>
             <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.pro_id}</td>
              <td>{p.pro_name}</td>
              <td>{p.pro_qty}</td>
              <td>
                <button onClick={() => NAV(`/updateproduct/${p.pro_id}`)}>Edit</button>
              </td>
              <td>
                <button onClick={() => handleDelete(p.pro_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>             
        </table>  
        <button onClick={() => NAV("/addproduct")}>Add Product</button>  
        </div>
    );
}
export default ProductCrud;