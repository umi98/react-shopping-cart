import { useContext } from "react";
import Navbar from "../component/Navbar";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, remove, empty, totalPrice } = useContext(CartContext);
  
  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
        { cart.length === 0 ? (
          <div className="text-center text-gray-500">
            <p>Cart is empty</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-4">
            <button
              onClick={empty}
              className="my-4 bg-red-900 text-white py-2 px-4 rounded hover:bg-red-950 transition duration-200"
            >
              Empty the cart
            </button>
            <div className="grid grid-cols-1 gap-4 mb-4">
              {cart.map((item) => (
                <div key={ item.id } className="border rounded-lg p-4 shadow hover:shadow-lg transition duration-200 mb-4 flex justify-between items-center">
                  <h2 className="text-lg font-semibold mb-2 flex-1">{item.name}</h2>
                  <div className="flex-1 text-center">
                    <div className="text-gray-600 mb-1">Price: IDR {item.price}</div>
                    <div className="text-gray-600 mb-1">Quantity : {item.quantity}</div>
                  </div>
                  <div className="flex-1 font-bold mb-2">Sub total: IDR { item.price * item.quantity }</div>
                  <button
                    onClick={() => remove(item.id)}
                    className="bg-red-500 text-white py-1 px-2 rounded hover:bg-red-600 transition duration-200"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-4 text-right mr-80">
              <h2 className="text-xl font-bold">Total : { totalPrice }</h2>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Cart;