import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cart from './pages/Cart'
import CheckOut from './pages/CheckOut'
import Goods from './pages/Goods'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={ <Goods /> } />
          <Route path="/cart" element={ <Cart /> } />
          <Route path="/checkout" element={ <CheckOut /> } />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
