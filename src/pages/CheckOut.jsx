import { useContext } from "react";
import Navbar from "../component/Navbar";
import { CartContext } from "../context/CartContext";

const CheckOut = () => {
  const { totalPrice } = useContext(CartContext);

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-6">
        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
          <h3 className="text-2xl font-bold mb-4">Successfully checkout</h3>
          <p className="text-gray-600 mb-2">Total</p>
          <p className="text-2xl font-semibold text-blue-500 mb-4">IDR { totalPrice }</p>
          <p className="text-gray-600 mb-4">Please pay at the cashier</p>
        </div>
      </div>
    </>
  )
}

export default CheckOut;