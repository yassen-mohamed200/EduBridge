import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
export default function Footer() {
return (
    <div className='footer-container'>
        <div className='cols'>
                    <div className='col col-1'>
            <h2>Get in touch</h2>
            <p><a href="#">About Us</a></p>
            <p><a href="#">Contact Us</a></p>
            <p className='social-media'> 
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            </p>
        </div>
        <div className='col col-2'>
            <h2>Company info</h2>
            <p><a href="#">About Us</a></p>
            <p><a href="#">Carrier</a></p>
            <p><a href="#">We are hire</a></p>
            <p><a href="#">Blog</a></p>

        </div>
        <div className='col col-3'>
            <h2>Features</h2>
            <p><a href="#">Business</a></p>
            <p><a href="#">Marketing</a></p>
            <p><a href="#">Live chat</a></p>
            <p><a href="#">Support</a></p>
        </div>
        <div className='col col-4'>
            <h2>Resources</h2>
            <p><a href="#">android & ios</a></p>
            <p><a href="#">Watch</a></p>
            <p><a href="#">Demo</a></p>
            <p><a href="#">Customers</a></p>
        </div>
        </div>
        <strong>copyright &copy; 2025 . All right reserved</strong>
    </div>
)
}
