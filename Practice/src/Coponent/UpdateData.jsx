import React, { useContext, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import GlobalContext, { globalVar } from '../constext/GlobalContext';
import axios from 'axios';

const UpdateData = () => {
    // "title": "Mens Casual Slim Fit",
    //   "price": 15.99,
    //   "description": "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
    //   "category": "men's clothing",
    //   "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg",

    const location = useLocation();
    const navigate = useNavigate();
    const {item} = location.state || {};
    const {product,setProduct} = useContext(globalVar);

    const [data,setData] = useState(item || {
        title:'',
        price: '',
        description: '',
        category: '',
        image: ''
    })

    const handleChange =(e)=>{
        const {name,value} = e.target;
        setData({...data,[name]:value})
    }

    const handleSubmit =async (e)=>{
        e.preventDefault();
        const res = await axios.put(`http://localhost:5050/product/${item.id}`, data);

        const updatedProducts = product.map(p =>
        p.id === item.id ? res.data : p
        );
        setProduct(updatedProducts);
        if(res){
            setTimeout(()=>{
            navigate("/");
        }, 1500)
        }
    }

  return (
    <div>
      <section className="auth-container">
        <article className="cartContainer">
          <form className="auth-form" onSubmit={handleSubmit}>
            <h2>Update</h2>

            <input
              type="text"
              name="title"
              placeholder="Full title"
              value={data.title}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="price"
              placeholder="price"
              value={data.price}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="description"
              placeholder="description"
              value={data.description}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="category"
              value={data.category}
              onChange={handleChange}
              required
            />

            <input
              type="url"
              name="image"
              placeholder="image"
              value={data.image}
              onChange={handleChange}
              required
            />
            <button type="submit">Update</button>
            
          </form>
        </article>
      </section>
    </div>
  )
}

export default UpdateData