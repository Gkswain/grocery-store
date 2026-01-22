import React from 'react'
import {Link} from 'react-router-dom'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer>
        <div className="grid footer-grid">
            <div>
                <img src={assets.logo} alt="logo" className='logo' />
                <div className='mt-3'>
                    <p>Address : Los Angeles, Figueroa Street, Wilshire Boulevard, CA 90012</p>
                    <p>Tel : +23478963214</p>
                    <p>Email : website@gmail.com</p>
                </div>
            </div>
            <div>
                <h5 className='footer-header'>Company</h5>
                <div className='footer-top'><Link>About Us</Link></div>
                <div className='footer-top'><Link>Contact Us</Link></div>
                <div className='footer-top'><Link>Career</Link></div>
                <div className='footer-top'><Link>Affiliate</Link></div>
                <div className='footer-top'><Link>Blogs</Link></div>
            </div>
            <div>
                <h5 className='footer-header'>Quick Links</h5>
                <div className='footer-top'><Link>Privacy Policy</Link></div>
                <div className='footer-top'><Link>Terms & Conditions</Link></div>
                <div className='footer-top'><Link>Refund Policy</Link></div>
                <div className='footer-top'><Link>Customer Service</Link></div>
                <div className='footer-top'><Link>Gift Card</Link></div>
            </div>
            <div>
                <h5>Download App</h5>
                <div><img src={assets.play} alt="playStore" className='play-store' /></div>
                <div><img src={assets.app} alt="appStore" className='app-store' /></div>
            </div>
        </div>
        <div className='grid'>
            <hr />
        </div>
        <div className="grid footer-flex">
            <div>
                <p>&#169; Copyright {new Date().getFullYear()} | All Rights Reserved | Created By Ganesh Kumar</p>
            </div>
            <div>
                <img src={assets.payment} alt="payment-image" />
            </div>
        </div>
    </footer>
  )
}

export default Footer
