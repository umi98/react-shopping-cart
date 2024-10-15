import { useContext } from "react";
import Navbar from "../component/Navbar";
import { CartContext } from "../context/CartContext";

const CheckOut = () => {
  const { totalPrice } = useContext(CartContext);

  return (
    <>
      <Navbar />
      <h3>Successfully checkout</h3>
      <p>Total</p>
      <p>{ totalPrice }</p>
      <p>Please pay at the cashier</p>
    </>
  )
}

export default CheckOut;