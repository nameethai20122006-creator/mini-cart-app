import { useState } from 'react'
import './App.css'

function App() {
  // 1. Static Product List - API ku badhil ippo static use panrom
  const products = [
    { id: 1, name: "Wireless Mouse", price: 799, image: "🖱️" },
    { id: 2, name: "Keyboard", price: 1499, image: "⌨️" },
    { id: 3, name: "USB-C Cable", price: 299, image: "🔌" },
    { id: 4, name: "Laptop Stand", price: 999, image: "💻" }
  ]

  // 2. Cart State
  const [cart, setCart] = useState([])

  // 3. Add to Cart - qty management included
  const addToCart = (product) => {
    const exist = cart.find(item => item.id === product.id)
    if (exist) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ))
    } else {
      setCart([...cart, { ...product, qty: 1 }])
    }
  }

  // 4. Increase Qty
  const increaseQty = (id) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    ))
  }

  // 5. Decrease Qty
  const decreaseQty = (id) => {
    setCart(cart.map(item => 
      item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
    ))
  }

  // 6. Remove from Cart
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  // 7. Total Price Calculation
  const totalPrice = cart.reduce((total, item) => total + item.price * item.qty, 0)
  const totalItems = cart.reduce((total, item) => total + item.qty, 0)

  return (
    <div className="app">
      <h1>Mini E-Commerce Cart</h1>
      
      {/* Product List */}
      <div className="products">
        <h2>Products</h2>
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-img">{product.image}</div>
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="cart">
        <h2>Cart ({totalItems} items)</h2>
        {cart.length === 0 ? <p>Cart is empty</p> : 
          cart.map(item => (
            <div key={item.id} className="cart-item">
              <span>{item.name} - ₹{item.price} x {item.qty}</span>
              <div>
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span> {item.qty} </span>
                <button onClick={() => increaseQty(item.id)}>+</button>
                <button onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          ))
        }
        <h3>Total: ₹{totalPrice}</h3>
      </div>
    </div>
  )
}

export default App