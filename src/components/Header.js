import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from "react-icons/fa";

export default function Header() {
  return (
    <header className='header'>
      <nav className='navbar'>
        <a className='logo'>EduBridge</a>
        <ul className='nav-links'>
          <li><a >Home</a></li>
          <li><a >Courses</a></li>
          <li><a >About Us</a></li>
          <li><a >Contact</a></li>
        </ul>
        <div className='account'>
          <a  className='login'>Login</a>
          <a  className='joinus'>Join us <FaArrowRight /></a>
        </div>
      </nav>
    </header>
  )
}
