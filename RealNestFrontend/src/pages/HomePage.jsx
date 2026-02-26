import React from "react";
import Logo from "../assets/Logo.png";
import { Link } from "react-router-dom";
import img1 from "../assets/img1.jpeg"
import img2 from "../assets/img2.jpeg"
import img3 from "../assets/img3.jpeg"
import { Home } from "lucide-react";
export default function HomePage() {
    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");

    return (
        <div>

            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                {/* <div className="container-fluid">
                    <a className="navbar-brand fs-2" href="#">
                        <img src={Logo} width="150" height="100"></img>REALNEST</a>

                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link className="nav-link" style={{ fontSize: "20px" }} to="/user-control">User Control</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" style={{ fontSize: "20px" }} to="/dashboard">My Dashboard</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" style={{ fontSize: "20px" }} to="/Login">Login/Register</Link>
                            </li>
                        </ul>
                       
                    </div>
                    <nav>
                        {!role && <Link to="/login">Login/Register</Link>}
                        {role === "user" && <Link to="/dashboard">Dashboard</Link>}
                        {role === "admin" && <Link to="/user-control">User Control</Link>}
                    </nav>
                    
                </div> */}
                <ul className="navbar-nav ms-auto">

                    {!role && (
                        <li className="nav-item">
                            <Link className="nav-link" to="/login">
                                Login / Register
                            </Link>
                        </li>
                    )}

                    {role && (
                        <li className="nav-item">
                            <span className="nav-link">
                                👋 Welcome, <strong>{name}</strong>
                            </span>
                        </li>
                    )}

                    {role === "user" && (
                        <li className="nav-item">
                            <Link className="nav-link" to="/dashboard">
                                My Dashboard
                            </Link>
                        </li>
                    )}

                    {role === "admin" && (
                        <li className="nav-item">
                            <Link className="nav-link" to="/user-control">
                                User Control
                            </Link>
                        </li>
                    )}

                    {role && (
                        <li className="nav-item">
                            <button
                                className="nav-link btn btn-link"
                                onClick={() => {
                                    localStorage.clear();
                                    window.location.href = "/";
                                }}
                            >
                                Logout
                            </button>
                        </li>
                    )}
                </ul>
            </nav>
            <br>
            </br>
            <h2 className="text-center">World's Largest Real Estate Listing platform</h2>
            <div id="carouselExampleCaptions" className="carousel slide">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={img1} className="d-block w-100" alt="First slide" style={{ maxHeight: "500px", objectFit: "center" }}></img>
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Your Dream property awaits!</h5>
                            <p>Step into luxury and comfort – where every corner tells your story</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={img2} className="d-block w-100" alt="Second Slide" style={{ maxHeight: "500px", objectFit: "center" }}></img>
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Key to your New Beginnings!</h5>
                            <p>The moment you’ve been waiting for – welcome home!</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={img3} className="d-block w-100" alt="Third Slide" style={{ maxHeight: "500px", objectFit: "center" }}></img>
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Home, Sweet Home</h5>
                            <p>A place for laughter, love, and countless memories with your family</p>
                        </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>


    );
}