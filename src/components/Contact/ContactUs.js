import React from 'react'

export default function ContactUS () {
  return (
    <div className='contact-us'>
      <h1>Contact Us</h1>
      <p>If you have any questions or need further information, please feel free to reach out to us.</p>
      <form className='contact-form'>
        <input type='text' className='form-input' placeholder='Your Name' />
        <input type='email' className='form-input' placeholder='Your Email' />
        <textarea className='form-input' placeholder='Your Message'></textarea>
        <button type='submit' className='form-button'>Send Message</button>
      </form>
    </div>
  )
}
