import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { getUser } from './Users/UserServices';

function LoginPage() {
    const [day, setDay] = useState("");
    const [UserName, setUseName] = useState("");
    const [Password, setPassword] = useState("");
    const NAV = useNavigate();
    const [Users, setusers] = useState([]);

    const loadUsers = () => {
        getUser().then((res) => {
            setusers(res.data || []);
        }).catch(() => setusers([]));
    }

    useEffect(() => {
        loadUsers();
    }, []);
    const resetForm = () => {
        setUseName("");
        setPassword("");
    }
    const HandleLogin = (e) => {
        e.preventDefault();
        // find a matching user from the loaded users
        const matched = Users.find(u => u.user_name === UserName && u.pass_word === Password);
        if (matched) {
            NAV('/Home');
            resetForm();
            
        } else {
            window.alert("Invalid user name or incorrect password");
        }
    }    
    
    return (
        <div>
            
            <h1>Login Page</h1>
            <p>Please enter your credentials to log in.</p>
            <div className='usename'>
                
                <input
                    type="text"
                    placeholder="User Name"
                    value={UserName}
                    onChange={(e) => setUseName(e.target.value)}
                />
            </div>
            <div className='password'>
                <input
                    type="password"
                    placeholder="Password"
                    value={Password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <button onClick={HandleLogin}>LogIn</button>
            <div>Forgot Password?<span><a href='/forgetpassword'>Click here</a></span></div>
            <div><button onClick={() => NAV('/signup')}>SignUp</button></div>
        </div>
    )
}

export default LoginPage;
