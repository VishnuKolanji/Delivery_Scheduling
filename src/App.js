import './App.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ProductCrud from './components/Product/ProductCrud';
import AddProduct from './components/Product/AddProduct';
import UpdateProduct from './components/Product/updateProduct';
import GetEmployee from './components/Employee/GetEmployee';
import AddEmployee from './components/Employee/AddEmployee';
import HomePage from './components/HomePage';
import LoginPage from './components/Login';
import UpdateEmployee from './components/Employee/UpdateEmployee';
import GetCustomer from './components/Customer/GetCustomer';
import AddCustomers from './components/Customer/AddCustomer';
import UpdateCustomer from './components/Customer/UpdateCustomer';
import ViewSupplier from './components/Supplier/GetSupplier';
import AddSupplier from './components/Supplier/addSupplier';
import UpdateSupplier from './components/Supplier/UpdateSupplier';
import SignUp from './components/SignUp';
import CreatePurchase from './components/ProductInward/SavePurchase';

function App() {

  return (

    <BrowserRouter>
      <Routes>
        <Route
          path='/'
          element={<LoginPage />}
        />
        <Route
          path="/Home"
          element={<HomePage />}
        />
        <Route
          path="/productMaster"
          element={<ProductCrud />}
        />
        <Route
          path="/addproduct"
          element={<AddProduct />}
        />
        <Route
        path="/updateproduct/:id"
        element={<UpdateProduct/>}
        />
        <Route 
        path = "/getemployee"
        element = {<GetEmployee/>}  
        />
        <Route
        path="/addemployee"
        element={<AddEmployee/>}
        />
        <Route
        path="/updateemployee/:id"
        element={<UpdateEmployee/>}
        />
        <Route
        path="/getcustomer"
        element={<GetCustomer/>}
        />
        <Route
        path="/add-customer"
        element={<AddCustomers/>}
        />
        <Route
        path='/updateCustomer/:id'
        element={<UpdateCustomer/>}
        />
        <Route
        path="/getsupplier"
        element={<ViewSupplier/>}
        />
        <Route
        path='/addSupplier'
        element={<AddSupplier/>}
        />
        <Route
         path='/updateSupplier/:id'
         element={<UpdateSupplier/>}
         />
         <Route
         path='/signup'
         element={<SignUp/>}
         />
         <Route
         path='/Prodcut-purchase'
         element={<CreatePurchase/>}
         />
      </Routes>
    </BrowserRouter>

  );
}
export default App;