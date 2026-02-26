import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";


export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        phoneno: "",
        email: "",
        username: "",
        password: "",
        role: ""
    });

    const navigate = useNavigate(); // <-- navigation hook
    const { id } = useParams();
    const location = useLocation();
    const from = location.state?.from?.pathname;
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url = isLogin
                ? "http://localhost:8080/api/auth/sign-in"
                : "http://localhost:8080/api/auth/sign-up";

            const response = await axios.post(url, formData);

            if (isLogin) {
                const { token, role, name } = response.data;

                localStorage.setItem("token", token);

                const normalizedRole = role.replace("ROLE_", "").toLowerCase();
                localStorage.setItem("role", normalizedRole);

                localStorage.setItem("name", name);   //  NOW CORRECT

                if (from) {
                    navigate(from, { replace: true });
                } else {
                    if (normalizedRole === "admin") {
                        navigate("/user-control", { replace: true });
                    } else {
                        navigate("/dashboard", { replace: true });
                    }
                }
            }
        } catch (error) {
            console.error("Login/Sign-Up error:", error);
            alert("Login/Sign-Up failed! Check console for details.");
        }
    };

    useEffect(() => {
        if (!isLogin && id) {
            axios
                .get(`http://localhost:8080/api/auth/viewUser?id=${id}`)
                .then((res) => setFormData(res.data))
                .catch((err) => console.log("Error fetching user", err));
        }
    }, [id, isLogin]);

    return (
        <div>
            {!isLogin && (
                <div className="text-center mt-2">
                    <button type="button" className="btn btn-link" onClick={() => setIsLogin(true)}>
                        Back to Login
                    </button>
                </div>
            )}
            <form className="container my-8" align="center" onSubmit={handleSubmit}>
                <label hidden={isLogin}>Name:</label>
                <input type="text" name="name" hidden={isLogin} value={formData.name} onChange={handleChange} /><br /><br />

                <label hidden={isLogin}>E-Mail Id:</label>
                <input type="text" name="email" hidden={isLogin} value={formData.email} onChange={handleChange} /><br /><br />

                <label hidden={isLogin}>Mobile No:</label>
                <input type="number" name="phoneno" hidden={isLogin} value={formData.phoneno} onChange={handleChange} /><br /><br />

                <label>Username:</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange} /><br /><br />

                <label>Password:</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} /><br /><br />

                <button type="submit" className="btn btn-primary">Submit</button>
            </form>

            <div className="text-center mt-2">
                <button type="button" className="btn btn-primary" onClick={() => setIsLogin(false)}>New Registration</button>
            </div>
        </div>
    );
}