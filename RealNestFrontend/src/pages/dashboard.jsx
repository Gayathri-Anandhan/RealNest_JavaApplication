import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Edit2Icon, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const [properties, setproperties] = useState([]);
    const [rows, setRows] = useState([]);
    const handleDelete = async (id) => {
        if (window.confirm("Are u sure deleting this property?") === true) {
            try {
                const resp = await axios.delete(`http://localhost:8080/api/properties/deleteProperty?id=${id}`);
                setRows((prev) =>
                    prev.filter((row) =>
                        row.id !== id));
                alert("Property deleted successfully!")
            } catch (err) {
                console.error("Delete Failed")
            }
        }
    };

    const navigate = useNavigate();

    const handleEdit = (id) => {
        navigate(`/add-property/${id}`);
    };

    const [filters, setFilters] = useState({
        type: "",
        location: "",
        minPrice: "",
        maxPrice: ""
    });

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const filteredProperties = properties.filter(prop => {
        const matchesType = filters.type ? prop.type === filters.type : true;
        const matchesLocation = filters.location ? prop.location.toLowerCase().includes(filters.location.toLowerCase()) : true;
        const matchesMinPrice = filters.minPrice ? prop.price >= parseFloat(filters.minPrice) : true;
        const matchesMaxPrice = filters.maxPrice ? prop.price <= parseFloat(filters.maxPrice) : true;

        return matchesType && matchesLocation && matchesMinPrice && matchesMaxPrice;
    });

    useEffect(() => {
        axios.get("http://localhost:8080/api/properties/allproperties").then((res) => setproperties(res.data)).catch((err) => console.log("Error fetching properties", err));
    }, []);

    // useEffect(() => {
    //     if (id) {
    //         axios
    //             .get(`http://localhost:8080/api/properties/viewproperties?id=${id}`)
    //             .then((res) => {
    //                 setFormData(res.data);
    //             })
    //             .catch((err) => console.log("Error fetching property", err));
    //     }
    // }, [id]);

    return (
        <div className="container my-4">

            <h2>My DashBoard</h2><br></br>
            <button className="btn btn-primary float-end" onClick={() => navigate("/add-property")}><Plus size={18}></Plus>Add New Property</button><br></br>
            <br></br><br></br>
            <div className="row mb-3">
                <div className="col-md-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by Location"
                        name="location"
                        value={filters.location}
                        onChange={handleFilterChange}
                    />
                </div>
                <div className="col-md-3">
                    <select
                        className="form-control"
                        name="type"
                        value={filters.type}
                        onChange={handleFilterChange}
                    >
                        <option value="">All Types</option>
                        <option value="Sales">Sales</option>
                        <option value="Rent">Rent</option>
                    </select>
                </div>
                <div className="col-md-2">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Min Price"
                        name="minPrice"
                        value={filters.minPrice}
                        onChange={handleFilterChange}
                    />
                </div>
                <div className="col-md-2">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Max Price"
                        name="maxPrice"
                        value={filters.maxPrice}
                        onChange={handleFilterChange}
                    />
                </div>
                <div className="col-md-2">
                    <button
                        className="btn btn-secondary w-100"
                        onClick={() => setFilters({ type: "", location: "", minPrice: "", maxPrice: "" })}
                    >
                        Reset
                    </button>
                </div>
            </div>
            <table className="table table-striped table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Type</th>
                        <th>Location</th>
                        {/* <th>Owned ID</th>
                        <th>Created At</th> */}
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredProperties.length > 0 ? (
                        filteredProperties.map((prop) => (
                            <tr key={prop.id}>
                                <td>{prop.id}</td>
                                <td>{prop.title}</td>
                                <td>{prop.description}</td>
                                <td>{prop.price}</td>
                                <td>{prop.type}</td>
                                <td>{prop.location}</td>
                                {/* <td>{prop.ownerId}</td>
                                <td>{prop.createdat}</td> */}
                                <td>
                                    <Edit2Icon size={20} className="me-2 text-primary" style={{ cursor: "pointer" }} onClick={() => handleEdit(prop.id)}
                                    />
                                    <Trash2 size={20} className="me-2 text-danger" style={{ cursor: "pointer" }} onClick={() => handleDelete(prop.id)} />
                                </td>
                            </tr>
                        ))

                    ) : (
                        <tr>
                            <td colSpan="8" className="text-center">
                                No properies found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}