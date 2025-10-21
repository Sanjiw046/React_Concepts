import React, { useContext } from 'react'
import { globalVar } from '../globalContext/ContextFile';

const Cart = () => {
    const {cartPannel,setCartPannel} = useContext(globalVar);
    const {cartData,setCartData} = useContext(globalVar);
    const{buyPannel,setBuyPannel} = useContext(globalVar);

    function increaseQuantity(id){
        const updateCart = cartData.map((item)=>{
            if(id === item.id){
                return{...item,quantity: item.quantity+1};
            }
            else{
                return item;
            }
        })
        setCartData(updateCart);
        localStorage.setItem('cart',JSON.stringify(updateCart));
    }
    function decreaseQuantity(id){
        const updateCart = cartData.map((item)=>{
            if(id === item.id){
                return{...item,quantity: item.quantity-1};
            }
            else{
                return item;
            }
        })
        setCartData(updateCart);
        localStorage.setItem('cart',JSON.stringify(updateCart));
    }
  return (
    <section className='cart' onClick={(e)=> {e.stopPropagation(); setCartPannel(false)}}>
        <article className='cartContainer' onClick={(e)=>{e.stopPropagation() }}>

            {cartData.map((item,i)=>{
                return(
                    <div key={i} className='cartItem'>
                        <img src={item.image} alt='item.name'/>
                        <div className='cartItemDetails'>
                            <h3>{item.name}</h3>
                            <p>Price: ${Math.round(item.price * item.quantity)}</p>
                            <div className='quantity'>
                                <button onClick={()=>{increaseQuantity(item.id);}}>+</button>
                                <p>{item.quantity}</p>
                                <button onClick={()=>{decreaseQuantity(item.id);}}>-</button>
                            </div>

                            <button className='remove' onClick={()=>{
                                const updateCart = cartData.filter((ele,index)=>{
                                    return ele.id !==item.id;
                                })
                                setCartData(updateCart);
                                localStorage.setItem('cart',JSON.stringify(updateCart));
                            }}>Remove</button>
                        </div>
                    </div>
                )
            })}

            <button className='buynow-btn' onClick={()=>{setCartPannel(false); setBuyPannel(true)}}>Buy Now</button>
        </article>
    </section>
  )
}

export default Cart