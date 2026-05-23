import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import { getUser, AddUser } from "./Users/UserServices";

function SignUp() {
    const navigate = useNavigate();

    const [FirstName, setFirstName] = useState("");
    const [LastName, setLastName] = useState("");
    const [UserName, setUserName] = useState("");
    const [Password, setPassword] = useState("");

    const resetForm = () => {
        setFirstName("");
        setLastName("");
        setUserName("");
        setPassword("");
    }
    function saveuser(e) {
        e.preventDefault();

        const users = {
            f_name: FirstName,
            l_name: LastName,
            user_name: UserName,
            pass_word: Password
        }
        AddUser(users).then(()=>{
            window.alert("User has been added");
            resetForm();
            navigate("/");
        })
    }
    return(
        <div>
            <h1>Sign Up</h1>
            <div class="firstname">
            <label>First Name</label>
            <input type="text" value={FirstName} onChange={(e)=> setFirstName(e.target.value)}/><br></br>
            </div>
            <div class="lastname">
            <label>Last name</label>
            <input type="text" value={LastName} onChange={(e)=> setLastName(e.target.value)}/><br></br>
            </div>
            <div class="usename">
            <label>User Name</label>
            <input type="text" value={UserName} onChange={(e)=> setUserName(e.target.value)}/><br></br>
            </div>
            <div>
            <label>Password</label>
            <input type="password" value={Password} onChange={(e)=> setPassword(e.target.value)}/><br></br>   
            </div>
            <button onClick={(e)=>saveuser(e)}>Sign Up</button>
        </div>
        
    )
}
export default SignUp;