import React, { useContext, useEffect, useState } from 'react'
import Navbar from './Navbar1' 
import Products from '../../database/database.json'
import axios from 'axios'
import { globalVar } from '../context/GlobalContext'
const Home = () => {
  const {cartData,setCartData,userLogin,setUserLogin} = useContext(globalVar);
  const [product,setProduct] = useState([]);
  const fetchData =async()=>{
    const {data} = await axios.get('http://localhost:5500/products');
    console.log(data);
    setProduct(data);

  }

  useEffect(()=>{
    fetchData()
  },[]);
  return (
    <>
      <Navbar/>
      <div className='seachbox'>
      <h2>Seach Category</h2>
        <article className='searchBar'>
          <input type="text" name="" id="" />
            <button>Search</button>
            {/* <Link to={'/home/searchByCategory'}><button className='categoryBTN'>Search by Category</button></Link> */}
        </article>
      </div>
      <section className='home'>
        {product.map((product,i)=>{
          {/* console.log(product); */}
            return( 
                <div className='card' key={i}>
                    <img src={product.image} className='productImage'/>
                    <h1 className='title'>{product.title}</h1>
                    <p className='category'>{product.category}</p>
                    <p className='price'>{product.price}</p>
                    <button className='button'>Buy Now</button>
                    <button className='button' onClick={()=> handleAddCart(product)}>Add to Cart</button>
                </div>
            )
        })}
    </section>
    </>
  )
}

export default Home