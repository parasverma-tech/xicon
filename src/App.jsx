import { useState } from 'react'
import './App.css'

const icons = [
  { name: 'Home', symbol: '⌂', category: 'General' },
  { name: 'Search', symbol: '⌕', category: 'General' },
  { name: 'Heart', symbol: '♡', category: 'Social' },
  { name: 'Star', symbol: '☆', category: 'General' },
  { name: 'User', symbol: '♙', category: 'People' },
  { name: 'Settings', symbol: '⚙', category: 'General' },
  { name: 'Camera', symbol: '◎', category: 'Media' },
  { name: 'Music', symbol: '♫', category: 'Media' },
  { name: 'Bell', symbol: '♧', category: 'General' },
  { name: 'Cloud', symbol: '☁', category: 'Weather' },
  { name: 'Sun', symbol: '☀', category: 'Weather' },
  { name: 'Mail', symbol: '✉', category: 'General' },
]

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categories = ['All', 'General', 'Social', 'People', 'Media', 'Weather']

  const filteredIcons = icons.filter(icon =>
    icon.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || icon.category === category)
  )

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">X<span>ICON</span>.</h2>
        <div className="nav-links">
          <a href="#icons">Icons</a>
          <a href="#about">About</a>
          <button className="github-btn">GitHub ↗️</button>
        </div>
      </nav>

      <main>
        <section className="hero">
          <span className="tag">✦ THE ICON LIBRARY FOR EVERYONE</span>
          <h1>Beautiful icons.<br />
            <span>Unlimited creativity.</span>
          </h1>
          <p>Discover simple, beautiful icons for your next creative project.</p>

          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search thousands of icons..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <kbd>⌘ K</kbd>
          </div>
        </section>

        <section className="library" id="icons">
          <div className="section-heading">
            <div>
              <h2>Explore icons</h2>
              <p>Find the perfect icon for your project.</p>
            </div>
            <span>{filteredIcons.length} icons</span>
          </div>

          <div className="categories">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? 'active' : ''}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="icon-grid">
            {filteredIcons.map(icon => (
              <div className="icon-card" key={icon.name}>
                <div className="icon-symbol">{icon.symbol}</div>
                <span>{icon.name}</span>
              </div>
            ))}
          </div>

          {filteredIcons.length === 0 && (
            <p className="empty">No icons found. Try another search.</p>
          )}
        </section>
      </main>

      <footer id="about">
        <h2>XICON.</h2>
        <p>Made for creators. Built for creativity.</p>
        <span>©️ 2026 XICON. All rights reserved.</span>
      </footer>
    </div>
  )
}

export default App