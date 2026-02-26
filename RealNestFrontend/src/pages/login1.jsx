import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom"

export default function Login() {
    const [isLogin, setIsLogin] = useState();
    const [username, setusername] = useState("");
    const [Password, setPassword] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        phoneno: "",
        email: "",
        username: "",
        password: "",
        role: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handlesubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
            await axios.put(
                `http://localhost:8080/api/auth/updateUser?id=${id}`,
                formData
            );
            alert("User updated successfully!");
            return; // stop further execution
        }
            const url = isLogin
                ? "http://localhost:8080/api/auth/sign-in"
                : "http://localhost:8080/api/auth/sign-up";
            const response = await axios.post(url, formData);

            if (isLogin) {
                console.log("Token:", response.data.token);
                localStorage.setItem("token", response.data.token);
                alert("Login successful!");
            } else {
                alert("Sign-Up successful!");
            }
        } catch (error) {
            if (error.response) {
                alert("User login failed!" + error.response.status + error.formData);
            } else {
                console.log("Token:", response.data.token);
                alert("Server unreachable!Try after sometime");
            }
        }
        // finally {
        //     alert("handlesave completed");
        // }
    }

    const { id } = useParams();

    useEffect(() => {
        if (!isLogin && id){
        if (id) {
            axios
                .get(`http://localhost:8080/api/auth/viewUser?id=${id}`)
                .then((res) => {
                    console.log("API Response:", res.data);
                    setFormData(res.data);
                })
                .catch((err) => console.log("Error fetching user", err));
        }
    }
    }, [id]);

    return (
        <div>
            
            <form className="container my-8" align="center">
                <ul className="nav nav-underline">
                    <li className="nav-item">
                        <button className="nav-link" aria-current="page" onClick={() => setIsLogin(false)}>Sign-Up</button>
                    </li>
                    <li className="nav-item">
                        <button className="nav-link" onClick={() => setIsLogin(true)}>Login</button>
                    </li>
                </ul>
                <label hidden={isLogin}>Name:</label>
                <input type="text" name="name" hidden={isLogin} value={formData.name} onChange={handleChange}></input><br /><br />
                <label hidden={isLogin}>E-Mail Id:</label>
                <input type="text" name="email" hidden={isLogin} value={formData.email} onChange={handleChange}></input><br /><br />
                <label hidden={isLogin}>Mobile No:</label>
                <input type="number" name="phoneno" hidden={isLogin} value={formData.phoneno} onChange={handleChange}></input><br /><br />
                <label>Username:</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange}></input><br /><br />
                <label>Password:</label>
                <input type="text" name="password" value={formData.password} onChange={handleChange}></input><br /><br />
                <label hidden={isLogin}>Role:</label>
                <input type="text" name="role" hidden={isLogin} value={formData.role} onChange={handleChange}></input><br /><br />
                <button type="submit" onClick={handlesubmit}>Submit</button>
            </form>
        </div>
    )


}