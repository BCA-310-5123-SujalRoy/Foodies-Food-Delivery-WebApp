import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Login.css';

const Login = ({ setToken }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:8080/api/admin/login", {
                email,
                password
            });
            if (response.data.token) {
                setToken(response.data.token);
                toast.success("Login successful!");
                navigate("/dashboard");
            }
        } catch (error) {
            console.error("Login failed:", error);
            toast.error(error.response?.data?.message || "Login failed. Check your credentials.");
        }
    }

    return (
        <div className="login-container d-flex justify-content-center align-items-center vh-100">
            <div className="card shadow p-4 login-card">
                <h3 className="text-center mb-4">Admin Login</h3>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <input type="email" 
                               className="form-control" 
                               placeholder="admin@foodies.com"
                               value={email}
                               onChange={(e)=>setEmail(e.target.value)}
                               required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" 
                               className="form-control" 
                               placeholder="********"
                               value={password}
                               onChange={(e)=>setPassword(e.target.value)}
                               required />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Login</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
