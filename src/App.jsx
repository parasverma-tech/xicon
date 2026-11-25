import { useState } from 'react'
import {
  Home, Search, Heart, Star, User, Settings, Camera, Music, Bell, Cloud, Sun, Mail,
  Download, Copy, Share2, Menu, X, Plus, Minus, Trash2, Pencil,
  File, Folder, Image, Video, Play, Pause, Volume2, Wifi, Smartphone,
  Laptop, Monitor, Code, Terminal, Database, Globe, Lock, Unlock, Key,
  Calendar, Clock, MapPin, Phone, MessageCircle, Send, Bookmark, Tag,
  ShoppingCart, CreditCard, Briefcase, GraduationCap, BookOpen, Calculator
} from 'lucide-react'
import './App.css'

const icons = [
  { name: 'Home', symbol: <Home size={28} />, category: 'General' },
  { name: 'Search', symbol: <Search size={28} />, category: 'General' },
  { name: 'Heart', symbol: <Heart size={28} />, category: 'Social' },
  { name: 'Star', symbol: <Star size={28} />, category: 'General' },
  { name: 'User', symbol: <User size={28} />, category: 'People' },
  { name: 'Settings', symbol: <Settings size={28} />, category: 'General' },
  { name: 'Camera', symbol: <Camera size={28} />, category: 'Media' },
  { name: 'Music', symbol: <Music size={28} />, category: 'Media' },
  { name: 'Bell', symbol: <Bell size={28} />, category: 'General' },
  { name: 'Cloud', symbol: <Cloud size={28} />, category: 'Weather' },
  { name: 'Sun', symbol: <Sun size={28} />, category: 'Weather' },
  { name: 'Mail', symbol: <Mail size={28} />, category: 'General' },
  { name: 'Download', symbol: <Download size={28} />, category: 'General' },
{ name: 'Copy', symbol: <Copy size={28} />, category: 'General' },
{ name: 'Share', symbol: <Share2 size={28} />, category: 'Social' },
{ name: 'GitHub', symbol: <Code size={28} />, category: 'Technology' },
{ name: 'Menu', symbol: <Menu size={28} />, category: 'General' },
{ name: 'Close', symbol: <X size={28} />, category: 'General' },
{ name: 'Plus', symbol: <Plus size={28} />, category: 'General' },
{ name: 'Minus', symbol: <Minus size={28} />, category: 'General' },
{ name: 'Trash', symbol: <Trash2 size={28} />, category: 'General' },
{ name: 'Edit', symbol: <Pencil size={28} />, category: 'General' },
{ name: 'File', symbol: <File size={28} />, category: 'General' },
{ name: 'Folder', symbol: <Folder size={28} />, category: 'General' },
{ name: 'Image', symbol: <Image size={28} />, category: 'Media' },
{ name: 'Video', symbol: <Video size={28} />, category: 'Media' },
{ name: 'Play', symbol: <Play size={28} />, category: 'Media' },
{ name: 'Pause', symbol: <Pause size={28} />, category: 'Media' },
{ name: 'Volume', symbol: <Volume2 size={28} />, category: 'Media' },
{ name: 'WiFi', symbol: <Wifi size={28} />, category: 'Technology' },
{ name: 'Smartphone', symbol: <Smartphone size={28} />, category: 'Technology' },
{ name: 'Laptop', symbol: <Laptop size={28} />, category: 'Technology' },
{ name: 'Monitor', symbol: <Monitor size={28} />, category: 'Technology' },
{ name: 'Code', symbol: <Code size={28} />, category: 'Technology' },
{ name: 'Terminal', symbol: <Terminal size={28} />, category: 'Technology' },
{ name: 'Database', symbol: <Database size={28} />, category: 'Technology' },
{ name: 'Globe', symbol: <Globe size={28} />, category: 'Technology' },
{ name: 'Lock', symbol: <Lock size={28} />, category: 'Technology' },
{ name: 'Unlock', symbol: <Unlock size={28} />, category: 'Technology' },
{ name: 'Key', symbol: <Key size={28} />, category: 'Technology' },
{ name: 'Calendar', symbol: <Calendar size={28} />, category: 'General' },
{ name: 'Clock', symbol: <Clock size={28} />, category: 'General' },
{ name: 'Location', symbol: <MapPin size={28} />, category: 'General' },
{ name: 'Phone', symbol: <Phone size={28} />, category: 'Social' },
{ name: 'Message', symbol: <MessageCircle size={28} />, category: 'Social' },
{ name: 'Send', symbol: <Send size={28} />, category: 'Social' },
{ name: 'Bookmark', symbol: <Bookmark size={28} />, category: 'General' },
{ name: 'Tag', symbol: <Tag size={28} />, category: 'Business' },
{ name: 'Cart', symbol: <ShoppingCart size={28} />, category: 'Business' },
{ name: 'Credit Card', symbol: <CreditCard size={28} />, category: 'Business' },
{ name: 'Briefcase', symbol: <Briefcase size={28} />, category: 'Business' },
{ name: 'Graduation', symbol: <GraduationCap size={28} />, category: 'Education' },
{ name: 'Book', symbol: <BookOpen size={28} />, category: 'Education' },
{ name: 'Calculator', symbol: <Calculator size={28} />, category: 'Education' },
]

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const [selectedIcon, setSelectedIcon] = useState(null)
  const [copyMessage, setCopyMessage] = useState("");
  const categories = ['All', 'General', 'Social', 'People', 'Media', 'Weather','Technology', 'Business', 'Education']

  const filteredIcons = icons.filter(icon =>
    icon.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || icon.category === category)
  )
const copySvg = async () => {
  const svg = document.querySelector('.modal-icon svg');

  if (!svg) {
    setCopyMessage("SVG not found!");
    return;
  }

  try {
    await navigator.clipboard.writeText(svg.outerHTML);
    setCopyMessage("SVG copied successfully!");

    setTimeout(() => {
      setCopyMessage("");
    }, 2500);

  } catch (error) {
    setCopyMessage("Unable to copy SVG!");
  }
};

  return (
    <div className="app">
      {copyMessage && (
  <div className="copy-toast">
    <span>✓</span> {copyMessage}
  </div>
)}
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
              <div className="icon-card" key={icon.name} onClick={() => setSelectedIcon(icon)}
              style={{ cursor: 'pointer' }}>
                <div className="icon-symbol">{icon.symbol}</div>
                <span>{icon.name}</span>
              </div>
            ))}
          </div>
          {selectedIcon && (
  <div className="icon-modal">
    <div className="modal-content">
      <div className="modal-actions">
  <button
    className="modal-action-btn"
    onClick={copySvg}
    title="Copy SVG"
  >
    <svg width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="8" y="8" width="13" height="13" rx="2"/>
      <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>
    </svg>
  </button>

  <button
    className="modal-action-btn"
    onClick={() => setSelectedIcon(null)}
    title="Close"
  >
    ×
  </button>
</div>

      <h2>{selectedIcon.name}</h2>

      <div className="modal-icon">
        {selectedIcon.symbol}
      </div>
      

      <p>Customize your icon</p>
    </div>
  </div>
)}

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