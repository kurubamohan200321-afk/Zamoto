import { useMemo, useState } from 'react'
import './App.css'

const categories = [
  { name: 'All', icon: '✦' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Indian', icon: '🍛' },
  { name: 'Burgers', icon: '🍔' },
  { name: 'Asian', icon: '🍜' },
  { name: 'Healthy', icon: '🥑' },
  { name: 'Desserts', icon: '🍰' },
]

const dishes = [
  {
    id: 1,
    name: 'Truffle mushroom pizza',
    restaurant: 'Dough & Co.',
    category: 'Pizza',
    description: 'Wild mushrooms, truffle cream, mozzarella',
    price: 18.5,
    rating: '4.9',
    time: '20–30 min',
    badge: 'Bestseller',
    image: 'photo-1579751626657-72bc17010498',
  },
  {
    id: 2,
    name: 'Green goddess bowl',
    restaurant: 'Good Roots',
    category: 'Healthy',
    description: 'Avocado, edamame, greens, sesame tahini',
    price: 14.25,
    rating: '4.8',
    time: '15–25 min',
    badge: 'Fresh pick',
    image: 'photo-1546069901-ba9599a7e63c',
  },
  {
    id: 3,
    name: 'Crispy chicken burger',
    restaurant: 'Sunday Club',
    category: 'Burgers',
    description: 'Buttermilk chicken, slaw, house pickles',
    price: 16.0,
    rating: '4.7',
    time: '20–30 min',
    badge: 'Popular',
    image: 'photo-1568901346375-23c9450c58cd',
  },
  {
    id: 4,
    name: 'Salmon avocado roll',
    restaurant: 'Little Tokyo',
    category: 'Asian',
    description: 'Eight pieces, fresh salmon, ripe avocado',
    price: 15.75,
    rating: '4.9',
    time: '25–35 min',
    badge: 'Chef’s pick',
    image: 'photo-1579871494447-9811cf80d66c',
  },
  {
    id: 5,
    name: 'Butter chicken & naan',
    restaurant: 'Masala House',
    category: 'Indian',
    description: 'Slow-simmered tomato curry, warm garlic naan',
    price: 17.25,
    rating: '4.8',
    time: '25–35 min',
    badge: 'Comfort food',
    image: 'photo-1603894584373-5ac82b2ae398',
  },
  {
    id: 6,
    name: 'Pistachio tiramisu',
    restaurant: 'Dolce Room',
    category: 'Desserts',
    description: 'Espresso-soaked sponge, silky pistachio cream',
    price: 9.5,
    rating: '4.9',
    time: '15–25 min',
    badge: 'Sweet treat',
    image: 'photo-1571877227200-a0d98ea607e9',
  },
]

const imageUrl = (photo, width = 720) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=85`

const money = (amount) => `$${amount.toFixed(2)}`

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [orderType, setOrderType] = useState('Delivery')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const visibleDishes = useMemo(() => {
    const query = search.trim().toLowerCase()
    return dishes.filter((dish) => {
      const matchesCategory = activeCategory === 'All' || dish.category === activeCategory
      const matchesSearch =
        !query ||
        `${dish.name} ${dish.restaurant} ${dish.category} ${dish.description}`
          .toLowerCase()
          .includes(query)
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce((total, item) => {
    const dish = dishes.find((entry) => entry.id === item.id)
    return total + dish.price * item.quantity
  }, 0)
  const deliveryFee = subtotal > 0 && orderType === 'Delivery' ? 2.5 : 0
  const serviceFee = subtotal > 0 ? 1.25 : 0

  function updateQuantity(id, change) {
    setOrderPlaced(false)
    setCart((items) => {
      const existing = items.find((item) => item.id === id)
      if (!existing && change > 0) return [...items, { id, quantity: 1 }]
      return items
        .map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item)
        .filter((item) => item.quantity > 0)
    })
  }

  function placeOrder() {
    setCart([])
    setOrderPlaced(true)
    setCartOpen(false)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Zamoto home">zamoto<span>.</span></a>
        <button className="address-button" type="button">
          <span className="pin-icon" aria-hidden="true">⌖</span>
          <span className="address-copy"><small>Delivering to</small><strong>Brooklyn, NY <span>⌄</span></strong></span>
        </button>
        <label className="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
          <input
            aria-label="Search dishes and restaurants"
            placeholder="Dishes, restaurants, cravings..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <kbd>⌘ K</kbd>
        </label>
        <button className="account-button" type="button"><span>J</span><strong>Jamie</strong></button>
      </header>

      <main className="page-layout" id="home">
        <div className="discovery-column">
          <div className="delivery-row">
            <div className="order-toggle" aria-label="Order type">
              {['Delivery', 'Pickup'].map((type) => (
                <button
                  className={orderType === type ? 'selected' : ''}
                  key={type}
                  onClick={() => setOrderType(type)}
                  type="button"
                >{type}</button>
              ))}
            </div>
            <p><span className="open-dot" /> {orderType === 'Delivery' ? 'Delivering in 20–35 min' : 'Pickup ready in 15–25 min'}</p>
          </div>

          <section className="hero-banner" aria-label="Featured offer">
            <div className="hero-text">
              <span className="eyebrow">A GOOD DAY STARTS HERE</span>
              <h1>Your next<br />great meal<span>.</span></h1>
              <p>Local favorites, made with love and at your door in a few taps.</p>
              <button className="hero-cta" onClick={() => document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' })} type="button">
                Find your favorite <span aria-hidden="true">↗</span>
              </button>
            </div>
            <div className="hero-photo-wrap">
              <img src={imageUrl('photo-1565299624946-b28f40a0ae38', 1100)} alt="Freshly baked pizza topped with basil" />
              <div className="hero-sticker"><span>GOOD<br />FOOD</span><b>☺</b></div>
            </div>
            <div className="hero-scribble" aria-hidden="true">made for<br />your mood</div>
          </section>

          <section className="category-section" aria-labelledby="category-title">
            <div className="section-heading compact-heading">
              <div><span className="eyebrow">FOLLOW YOUR CRAVING</span><h2 id="category-title">What sounds good?</h2></div>
            </div>
            <div className="category-list">
              {categories.map((category) => (
                <button
                  className={`category-button ${activeCategory === category.name ? 'active' : ''}`}
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  type="button"
                  aria-pressed={activeCategory === category.name}
                >
                  <span className="category-icon" aria-hidden="true">{category.icon}</span>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="popular-section" id="popular" aria-labelledby="popular-title">
            <div className="section-heading">
              <div><span className="eyebrow">HAND-PICKED FOR YOU</span><h2 id="popular-title">Popular near you</h2></div>
              <button className="text-button" onClick={() => { setActiveCategory('All'); setSearch('') }} type="button">See everything <span aria-hidden="true">→</span></button>
            </div>
            {visibleDishes.length ? (
              <div className="dish-grid">
                {visibleDishes.map((dish) => {
                  const quantity = cart.find((item) => item.id === dish.id)?.quantity ?? 0
                  return (
                    <article className="dish-card" key={dish.id}>
                      <div className="dish-image-wrap">
                        <img src={imageUrl(dish.image)} alt={dish.name} loading="lazy" />
                        <span className="dish-badge">{dish.badge}</span>
                        {quantity > 0 ? (
                          <div className="quantity-control" aria-label={`${dish.name} quantity`}>
                            <button onClick={() => updateQuantity(dish.id, -1)} type="button" aria-label={`Remove one ${dish.name}`}>−</button>
                            <span>{quantity}</span>
                            <button onClick={() => updateQuantity(dish.id, 1)} type="button" aria-label={`Add one ${dish.name}`}>+</button>
                          </div>
                        ) : (
                          <button className="add-button" onClick={() => updateQuantity(dish.id, 1)} type="button" aria-label={`Add ${dish.name} to cart`}>+</button>
                        )}
                      </div>
                      <div className="dish-details">
                        <div className="dish-title-row"><h3>{dish.name}</h3><span className="rating"><span>★</span> {dish.rating}</span></div>
                        <p className="dish-restaurant">{dish.restaurant} <span>·</span> {dish.time}</p>
                        <p className="dish-description">{dish.description}</p>
                        <div className="dish-footer"><strong>{money(dish.price)}</strong><span>Free cancellation</span></div>
                      </div>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="empty-results"><span>⌕</span><h3>No bites found just yet</h3><p>Try another dish, restaurant, or category.</p></div>
            )}
          </section>

          <footer className="page-footer"><span className="wordmark small-wordmark">zamoto<span>.</span></span><span>Good food, good mood.</span><span>© 2025 Zamoto</span></footer>
        </div>

        <aside className={`cart-panel ${cartOpen ? 'mobile-open' : ''}`} aria-label="Your order">
          <div className="cart-heading">
            <div><span className="eyebrow">THE GOOD STUFF</span><h2>Your order <span>{cartCount}</span></h2></div>
            <button className="close-cart" onClick={() => setCartOpen(false)} type="button" aria-label="Close cart">×</button>
          </div>
          <div className="cart-delivery"><span className="delivery-icon">⌖</span><div><strong>{orderType} to Brooklyn</strong><small>Williamsburg, 11211</small></div><button type="button" aria-label="Change delivery address">Edit</button></div>
          {cart.length ? (
            <>
              <div className="cart-items">
                {cart.map((item) => {
                  const dish = dishes.find((entry) => entry.id === item.id)
                  return (
                    <div className="cart-item" key={item.id}>
                      <img src={imageUrl(dish.image, 180)} alt="" />
                      <div className="cart-item-info"><strong>{dish.name}</strong><small>{dish.restaurant}</small><div className="mini-quantity"><button onClick={() => updateQuantity(dish.id, -1)} type="button" aria-label={`Remove one ${dish.name}`}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(dish.id, 1)} type="button" aria-label={`Add one ${dish.name}`}>+</button></div></div>
                      <strong className="cart-item-price">{money(dish.price * item.quantity)}</strong>
                    </div>
                  )
                })}
              </div>
              <button className="add-more-button" onClick={() => setCartOpen(false)} type="button"><span>+</span> Add something else</button>
              <div className="cart-summary">
                <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                <div><span>{orderType === 'Delivery' ? 'Delivery' : 'Pickup'} fee</span><strong>{deliveryFee ? money(deliveryFee) : 'Free'}</strong></div>
                <div><span>Service fee</span><strong>{money(serviceFee)}</strong></div>
                <div className="total-row"><span>Total</span><strong>{money(subtotal + deliveryFee + serviceFee)}</strong></div>
              </div>
              <button className="checkout-button" onClick={placeOrder} type="button">Continue to checkout <span aria-hidden="true">→</span></button>
            </>
          ) : (
            <div className="empty-cart">
              <span className="empty-bag" aria-hidden="true">♡</span>
              <h3>{orderPlaced ? 'Order received!' : 'Your bag is taking a nap'}</h3>
              <p>{orderPlaced ? 'Your demo order is confirmed. Something delicious is on its way.' : 'Add something delicious and it’ll show up here.'}</p>
              <button onClick={() => { setCartOpen(false); document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' }) }} type="button">Explore the menu <span aria-hidden="true">→</span></button>
            </div>
          )}
          <div className="cart-note"><span>✦</span> Good things are made fresh, just for you.</div>
        </aside>
      </main>

      <nav className="mobile-nav" aria-label="Main navigation">
        <button className="mobile-nav-link selected" type="button"><span aria-hidden="true">⌂</span>Home</button>
        <button className="mobile-nav-link" onClick={() => document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' })} type="button"><span aria-hidden="true">⌕</span>Explore</button>
        <button className="mobile-cart-button" onClick={() => setCartOpen(true)} type="button"><span aria-hidden="true">▱</span><span>Cart{cartCount > 0 ? ` · ${cartCount}` : ''}</span>{cartCount > 0 && <strong>{money(subtotal)}</strong>}</button>
        <button className="mobile-nav-link" type="button"><span aria-hidden="true">♡</span>Saved</button>
      </nav>
      {cartOpen && <button className="cart-scrim" onClick={() => setCartOpen(false)} type="button" aria-label="Close cart" />}
    </div>
  )
}

export default App
