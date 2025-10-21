import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../../Coponent/Navbar'
import axios from 'axios';
import './home.css'
import { globalVar } from '../../constext/GlobalContext';
import { useNavigate } from 'react-router-dom';
const Home = () => {
    const navigate = useNavigate();

    const{product,setProduct,isLogin,
        setLogin,
        isSignup,
        setSignup,} = useContext(globalVar);

    const handleDelete =async(id)=>{
        const data = await axios.delete(`http://localhost:5050/product/${id}`);
        console.log(data);
        if(data){
            const updatedProducts = product.filter((data,i)=>{
                return data.id !== id;
            })
            setProduct(updatedProducts);
        }
        
    }

    const handleUpdate = (prd)=>{
        console.log(isLogin);
        console.log(isSignup)
        if(!isSignup && !isLogin){
            navigate('/login');
        }
        else{
            console.log(prd);
            navigate('/update', { state: { item: prd } });
        }
    }
  return (
    <>
        <Navbar/>
        <section className='home'>
            {product.map((product,i)=>{
            {/* console.log(product); */}
                return( 
                    <div className='card' key={i}>
                        <img src={product.image} className='productImage'/>
                        <h1 className='title'>{product.title}</h1>
                        <p className='category'>{product.category}</p>
                        <p className='price'>{product.price}</p>
                        <button className='button' onClick={()=> handleUpdate(product)}>Update</button>
                        <button className='button' onClick={()=> handleDelete(product.id)}>Delete</button>
                    </div>
                )
            })}
        </section>
    </>
    
  )
}

export default Home