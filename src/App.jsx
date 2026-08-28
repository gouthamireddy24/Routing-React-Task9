import React from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import "./App.css"

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import WebDevelopment from './pages/WebDevelopment';
import AppDevelopment from './pages/AppDevelopment';
import UIUXDesign from './pages/UIUXDesign';
import Products from './pages/Products'
import Contact from './pages/Contact'


export default function App() {
  return (
  
    <BrowserRouter>
    <nav className='navbar'>
            <div className='logo'>
                <span>◆</span> IT Solutions
            </div>
            <div className='nav-links'>
                <NavLink to = "/" className="nav-link">
                    Home
                </NavLink>
                <NavLink to = "/about" className="nav-link">
                    About
                </NavLink>
                <NavLink to = "/services" className="nav-link">
                    Services
                </NavLink>
                <NavLink to = "/products" className="nav-link">
                    Products
                </NavLink>
                <NavLink to = "/contact" className="nav-link">
                    Contact
                </NavLink>
            </div>
        </nav>

      <main className='page-container'>
        <Routes>
          <Route path ="/" element={<Home />} />
          <Route path ="/about" element={<About />} />
          <Route path ="/services" element={<Services />} >
          <Route 
              path ="web-development" 
              element={<WebDevelopment />} 
          />
          <Route 
              path ="app-development" 
              element={<AppDevelopment />} 
          />
          <Route 
              path ="ui-ux-design" 
              element={<UIUXDesign />} 
          />
        </Route>

          <Route path ="/products" element={<Products />} />
          <Route path ="/contact" element={<Contact />} />
        </Routes>

      </main>
      </BrowserRouter>
  
    
  )
}
