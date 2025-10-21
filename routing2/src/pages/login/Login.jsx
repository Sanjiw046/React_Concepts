import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import styles from './login.module.css'
import axios from 'axios';
import { toast } from 'react-toastify';
import { globalVar } from '../../globalContext/GlobalContext';
import Loading from '../loading/Loading';

const Login = () => {
  const navigate = useNavigate();
  // const {showLoader,setShowLoader} = useContext(globalVar);
  const [loadingSet,setloadingSet] = useState(false);
  const{userLogin,setUserLogin}= useContext(globalVar);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e)=>{
    const {name,value}=e.target;
    setFormData({...formData,[name]:value});
  }
  const handleSubmit = async(e)=>{
    e.preventDefault();
    setloadingSet(true);

    try {
      const response = await axios.post("https://backend-8b0tk9i1w-deepak-kumars-projects-e6b882e9.vercel.app/api/auth/login",formData);
      console.log(response);
      if(response.status == 200){
        toast.success(response.data.message);
        localStorage.setItem("token",response.data.token);

        setUserLogin(response.data.token);
        setTimeout(()=>{
          navigate(-1);
        },1000);
        
      }
      setFormData({
        email: "",
        password: "",
      })
      
      
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message)
    }
    finally{
      setloadingSet(false);
    }
  }
  

 return (
    <div className={styles.container}>
      {loadingSet && <Loading/>}
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.heading}>Student Login</h2>

        <div className={styles.formGroup}>
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>


        <div className={styles.formGroup}>
          <label>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required />
        </div>


        <button type="submit" className={styles.submitBtn}>Login</button>

        <p className={styles.loginText}>
          Don't have an account? <Link to="/signup">Signup here</Link>
        </p>
      </form>
    </div>
  );
}

export default Login