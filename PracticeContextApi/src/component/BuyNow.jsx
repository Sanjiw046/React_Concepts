import React, { useContext } from 'react';
import { globalVar } from '../globalContext/ContextFile';

const BuyNow = () => {
  const { cartData, setCartData } = useContext(globalVar);
  const { buyPannel, setBuyPannel } = useContext(globalVar);

  
  const totalQuantity = cartData.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartData.reduce((acc, item) => acc + item.quantity * item.price, 0);

  return (
    <section
      className='buynowPage'
      onClick={(e) => {
        e.stopPropagation();
        setBuyPannel(false);
      }}
    >
      <article
        className='buyNowContainer'
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h2>Order Summary</h2>

        {cartData.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <div className='orderItems'>
              {cartData.map((item, index) => (
                <div key={index} className='orderItem'>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <p>Price: ${item.price}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Subtotal: ${Math.round(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className='orderSummary'>
              <h3>Total Quantity: {totalQuantity}</h3>
              <h3>Total Price: ${Math.round(totalPrice)}</h3>
              <button className='confirmOrderBtn'>Confirm Order</button>
            </div>
          </>
        )}
      </article>
    </section>
  );
};

export default BuyNow;
