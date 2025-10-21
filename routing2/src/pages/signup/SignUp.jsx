import React, { useContext, useState } from "react";
import styles from "./signup.module.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { globalVar } from "../../globalContext/GlobalContext";
import Loading from "../loading/Loading";

const Signup = () => {
  const navigate = useNavigate();
  const { showLoader, setShowLoader } = useContext(globalVar);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setShowLoader(true);
      const response = await axios.post(
        "https://backend-8b0tk9i1w-deepak-kumars-projects-e6b882e9.vercel.app/api/auth/signup",
        formData
      );
      if (response.status == 201) {
        toast.success(response.data.message);
      }
      setTimeout(() => {
        navigate(-1);
      }, 1000);
      setShowLoader(false);
    } catch (error) {
      console.log(error.response.data.message);
      toast.error(error.response.data.message);
      setShowLoader(false);
      setFormData({
        name: "",
        email: "",
        password: "",
      });
    }
  };

  return (
    <div className={styles.container}>
      {showLoader && <Loading />}
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.heading}>Student Signup</h2>

        <div className={styles.formGroup}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className={styles.submitBtn}>
          Sign Up
        </button>

        <p className={styles.loginText}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
