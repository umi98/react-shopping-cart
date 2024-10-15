import { useContext } from "react";
import Navbar from "../component/Navbar";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, remove, empty, totalPrice } = useContext(CartContext);
  
  return (
    <>
      <Navbar />
      {cart.map((item) => (
        <div key={ item.id }>
          <div>Name: {item.name}</div>
          <div>Price: {item.price}</div>
          <div>Quantity : {item.quantity}</div>
          <div>Sub total: { item.price * item.quantity }</div>
          <button onClick={() => remove(item.id)}>Remove</button>
        </div>
      ))}
      <div>
        Total : { totalPrice }
      </div>
      <button onClick={empty}>Empty the cart</button>
    </>
  )
}

export default Cart;