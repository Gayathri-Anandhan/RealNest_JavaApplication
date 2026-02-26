import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AddProperty() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
    type: "",
  });

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    const data = new FormData();
    data.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/properties/upload-image",
        data
      );

      console.log("Image URL:", response.data);

      return response.data; // return Cloudinary URL
    } catch (error) {
      console.error("Upload error:", error);
      alert("Image upload failed");
    }
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const { id } = useParams();
  const [file, setFile] = useState(null);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     console.log(formData);
  //     await axios.post("http://localhost:8080/api/properties/saveProperty", formData);
  //     alert("Property details saved successfully!");
  //   } catch (error) {
  //     console.error(error);
  //     alert("Error saving property details");
  //   }
  // }
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("property", JSON.stringify(formData));

      if (file) {
        data.append("file", file);
      }

      if (id) {
        await axios.put(
          "http://localhost:8080/api/properties/updateProperty",
          data,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        alert("Property updated successfully!");
      } else {
        await axios.post(
          "http://localhost:8080/api/properties/saveProperty",
          data,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        alert("Property added successfully!");
      }
    } catch (error) {
      console.error(error);
      alert("Error saving property details");
    }
  };

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:8080/api/properties/viewproperties?id=${id}`)
        .then(res => {
          setFormData(res.data);
        })
        .catch(err => console.log("Error fetching property", err));
    }
  }, [id]);

  return (
    // <div>
    //   <h1>Add Property Page</h1>
    // </div>

    <form className="container my-8" onSubmit={handleSubmit}>
      <div>
        <Link className="link" to="/"><ArrowLeft size={18} className="me-2" />Back to Home </Link>
      </div>
      <div className="container my-5" style={{ backgroundColor: "#f8f1f7" }}>
        <h2 className="color:black">Add Property Details</h2><br></br>
        <div className="mb-3">
          <label htmlFor="Title" className="form-label">Title</label>
          <input type="text" className="form-control" name="title" id="Title" value={formData.title} onChange={handleChange} />
          {/* <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div> */}
        </div>
        <div className="mb-3">
          <label htmlFor="Description" className="form-label">Description</label>
          <input type="text" className="form-control" name="description" id="Description" value={formData.description} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="Location" className="form-label">Location</label>
          <input type="text" className="form-control" name="location" id="Location" value={formData.location} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="Price" className="form-label">Price</label>
          <input type="Number" className="form-control" name="price" id="Price" value={formData.price} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="Type" className="form-label">Type</label>
          <div className="mb-3 form-check">
            <input type="radio" className="form-check-input" name="type" id="Sales" value="Sales" onChange={handleChange} checked={formData.type === "Sales"} />
            <label htmlFor="Type" className="form-check-label">Sales</label><br></br>

            <input type="radio" className="form-check-input" name="type" id="rent" value="Rent" onChange={handleChange} checked={formData.type === "Rent"} />
            <label htmlFor="Type" className="form-check-label">Rent</label>
          </div>
          {/* <lable>Image Upload</lable> */}
          {/* <input type="file" onChange={(e) => setFile(e.target.files[0])} /> */}
          <label>Image Upload</label>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />

          {/* Show current uploaded image */}
          {formData.imageUrl && !file && (
            <div className="mt-2">
              <img
                src={formData.imageUrl}
                alt="Property"
                style={{ width: "200px", height: "auto" }}
              />
            </div>
          )}
        </div><br></br>

      </div>
      {/* <div className="mb-3 form-check">
        <input type="checkbox" className="form-check-input" id="exampleCheck1" />
        <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
      </div> */}
      <button type="submit" style={{ backgroundColor: "#f0a6e5", color: "black" }} className="btn btn-primary btn-lg">Submit</button>
    </form>
  );
}