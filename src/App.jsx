import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import HotDeals from './components/HotDeals.jsx'
import SpecialOffers from './components/SpecialOffers.jsx'
import Like from './components/Like.jsx'
import Cookware from './components/Cookware.jsx'
import Benefits from './components/Benefits.jsx'
import Footer from './components/Footer.jsx'
import useCart from "./components/useCart.jsx"


function App() {


  const { cart, setCart, addToCart, increaseQuantity, decreaseQuantity, deleteItem, clearCart} = useCart()

  const [isCartOpen, setCartOpen] = useState(false);
  const toggleCart = () => {
    setCartOpen(!isCartOpen)
  }

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    if (saved) {
      return (
        JSON.parse(saved)
      )
    }
    return []
  })

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])



  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id)
      } else {
        return [...prev, id]
      }
    })
  }


  return (
    <div className="wrapper">
      <Header cart={cart} toggleCart = {toggleCart} isCartOpen = {isCartOpen}  increaseQuantity = {increaseQuantity} decreaseQuantity = {decreaseQuantity} deleteItem = {deleteItem} clearCart = {clearCart}/>
      <Hero />
      <HotDeals favorites={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart}  />
      <SpecialOffers />
      <Like favorites={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart} />
      <Cookware />
      <Benefits />
      <Footer />
    </div>
  )
}

export default App
