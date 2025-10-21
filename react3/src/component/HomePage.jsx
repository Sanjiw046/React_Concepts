import React from 'react'
import data from '../product.json'
import toast from 'react-hot-toast'


// here we perform destructuring, in app.js we pass the props as object so destructuring we do with same key name and value
const HomePage = ({dataOfCart:{cartData,setCartData}}) => {

  // function to handle the 'add to cart'
  const handleAddCart = (product) => {
    const isDataPresent = cartData.find((item) =>{
      return item.id === product.id
        
    })

    //another way
    if(isDataPresent){
      const filterData = cartData.filter((ele,i)=>{
        return ele.id !== product.id;
      })
      setCartData([...filterData,{...isDataPresent,quantity: isDataPresent.quantity+1 } ]);
      localStorage.setItem("cart",JSON.stringify(cartData));
      // localStorage
    }
    else{
      setCartData([...cartData,{...product,quantity:1}]);
      localStorage.setItem("cart",JSON.stringify([...cartData,{...product,quantity: 1}]));
    }
    toast.success('product is added to cart');
  }
   
  console.log(cartData);
  return (
    <section className='home'>
        {data.map((product,i)=>{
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
  )
}

export default HomePage