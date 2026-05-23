import React from "react";
import {useNavigate} from "react-router-dom";
import ProductCrud from "./Product/ProductCrud";
import GetEmployee from "./Employee/GetEmployee";
import CreatePurchase from "./ProductInward/SavePurchase";


function HomePage() {
    const navigation = useNavigate();
    return (
        <div>
            <h4 class="username" >Vishnu Kolanji</h4>
            <a class="homelink" href="/">Logout</a>
            
            <h1>MA Organic </h1>
            <p>Welcome to the homepage!</p>
            <div>
                <button onClick={()=> navigation('/productMaster')}>Product Master</button><br></br>
                <button onClick={()=>navigation('/getemployee')}>Employee Master</button><br></br>
                <button onClick={() => navigation("/getcustomer")}>Customer Master</button><br></br>
                <button onClick={() => navigation("/getsupplier")}>Supplier Master</button><br></br>
                <button onClick={()=> navigation('/Prodcut-purchase')}>Purchase</button>
            </div>
        </div>
    )
}
export default HomePage;