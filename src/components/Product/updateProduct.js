import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProducts, updateProduct } from "./Productservices";

function UpdateProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [productname, setProductname] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getProducts().then((res) => {
            const product = res.data.find((p) => p.pro_id === parseInt(id));
            if (product) {
                setProductname(product.pro_name);
            }
            setLoading(false);
        }).catch((error) => {
            console.error("Error fetching product:", error);
            alert("Failed to load product details. Please check the backend API and console for errors.");
            setLoading(false);
        });
    }, [id]);

    const handleProductname = (e) => {
        setProductname(e.target.value);
    };

    

    const resetForm = () => {
        setProductname("");
       
    };

    function updateproduct(e) {
        e.preventDefault();
        const product = { pro_name: productname};
        updateProduct(id, product).then(() => {
            window.alert("Product updated successfully");
            resetForm();
            navigate("/");
        });
    }

    return (
        <div>
            <h1>Update Product</h1>
                    <input
                        type="text"
                        placeholder="Product Name"
                        value={productname}
                        onChange={handleProductname}
                    /><br></br>
                    <button className="btn btn-success" onClick={(e) => updateproduct(e)}>
                        Update Product
                    </button>
                
            
        </div>
    );
}

export default UpdateProduct;