import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import style from './allCourses.module.css'
import Navbar from '../../component/navbar/Navbar';
import Footer from '../../component/footer/Footer';
import Loading from '../loading/Loading';
import Cart from './../cart/Cart';
import { globalVar } from '../../globalContext/GlobalContext';

const AllCorses = () => {
    const[courses,setCourses] = useState([]);
    const {userLogin,setUserLogin,user,setUser} = useContext(globalVar);
  
  useEffect(()=>{
    
    const fetchData = async()=>{
      
      try {
        const responce  = await axios.get("https://backend-8b0tk9i1w-deepak-kumars-projects-e6b882e9.vercel.app/api/courses");
        // console.log(responce.data);
        // setCourses(responce.data);
        
      } catch (error) {
        console.log("error in fetching data: ",error);
      }
    }
    fetchData();
     
  },[])

  const addToCart = async(courseId)=>{

    const{data} = await axios.post("https://backend-nzyc96caw-deepak-kumars-projects-e6b882e9.vercel.app/api/cart/add",{courseId: courseId, userId: user?.id});
    console.log(data)
    console.log(user)
  }
  
  return (
    <>
        <Navbar/>
        <section className={style.allCourses}>
            {courses.length > 0 ? (courses.map((product,i)=>{
                {/* console.log(product); */}
                return (
                    <div className={style.card} key={i}>
                        <img src='/course.webp' className={style.productImage}/>
                        <h1 className={style.title}>{product.courseName}</h1>
                        <p className={style.category}>{product.instructorName}</p>
                        <p className={style.category}>{product.courseDesc}</p>
                        <p className={style.price}>{product.courseFees}</p>
                        <div className={style.btngroup}>
                          <button className={style.buybutton}>Enroll Now</button>
                          <button className={style.buybutton} onClick={()=>{addToCart(product._id)}}>Add Cart</button>
                        </div>
                        
                    </div>
                )
            })) :  (
            <Loading/>
        )}
        </section>
        <Footer/>
    </>
    
  )
}

export default AllCorses