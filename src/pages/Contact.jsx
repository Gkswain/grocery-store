import React from 'react'
import {assets} from '../assets/assets'

const Contact = () => {
  return (
    <section className='about-grid'>
      <div>
        <img src={assets.aboutImage} alt="about-image" className='about-image' />
      </div>
      <div className='contact-right'>
        <h4>Our Store</h4>
        <p>House/building details, village name, post office, sub-district (Tehsil/Taluka), district, state, and PIN/postal code,</p>
        <p>Tel : +2349632587412</p>
        <p>Email : storegrocery@gmail.com</p>
        <div><button className='btn-one'>Contact Us</button></div>
      </div>
    </section>
  )
}

export default Contact
