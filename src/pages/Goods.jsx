import { useContext, useState } from "react";
import Navbar from "../component/Navbar";
import { CartContext } from "../context/CartContext";

const Goods = () => {
  const { add } = useContext(CartContext);
  const goodsList = [
    {
      id: 1,
      name: 'Emeron',
      price: 8000
    },
    {
      id: 2,
      name: 'Pentene',
      price: 12000
    },
    {
      id: 3,
      name: 'Sunsilk',
      price: 10000
    },
    {
      id: 4,
      name: 'Head & Shoulders',
      price: 13000
    },
    {
      id: 5,
      name: 'Lifebuoy',
      price: 8000
    },
    {
      id: 6,
      name: 'Zinc',
      price: 8000
    },
    {
      id: 7,
      name: 'Tresemme',
      price: 15000
    },
    {
      id: 8,
      name: 'Kerastase',
      price: 17000
    },
  ]

  const [quantity, setQuantity] = useState(
    goodsList.reduce((qty, item) => {
      qty[item.id] = 1;
      return qty;
    }, {})
  )

  const quantityChange = (id, value) => {
    setQuantity({
      ...quantity,
      [id]: value < 1 ? 1 : value
    });
  }

  const handleSubmit = (e, item) => {
    e.preventDefault();
    add(item, quantity[item.id])
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        { goodsList.map((item) => (
        <div key={item.id} className="mx-w-sm rounded overflow-hidden shadow-lg bg-white">
          <div className="p-4">
            <h2 className="text-xl font-semibold mb-2">{ item.name }</h2>
            <p className="text-gray-500 text-base mb-4">IDR { item.price }</p>
            <form onSubmit={(e) => handleSubmit(e, item)}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                <input
                  type="number"
                  name="qty"
                  min="1"
                  value={ quantity[item.id] }
                  onChange={(e) => quantityChange(item.id, parseInt(e.target.value))}
                  className="border border-gray-300 rounded px-2 py-1 w-16"
                />
              </div>
                <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors duration-200">Add to Cart</button>
            </form>
          </div>
        </div>
      )) }
      </div>
    </>
  )
}

export default Goods;