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
      <div>
        { goodsList.map((item) => (
          <div key={item.id}>
            <div>Product name : { item.name }</div>
            <div>Product price : { item.price }</div>
            <div>
              <form onSubmit={(e) => handleSubmit(e, item)}>
                <div>
                  <input
                    type="number"
                    name="qty"
                    min="1"
                    value={ quantity[item.id] }
                    onChange={(e) => quantityChange(item.id, parseInt(e.target.value))}
                  />
                </div>
                <button type="submit">Buy</button>
              </form>
            </div>
          </div>
        )) }
      </div>
    </>
  )
}

export default Goods;