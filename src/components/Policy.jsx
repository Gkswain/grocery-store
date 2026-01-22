import React from 'react'
import { CiDeliveryTruck } from "react-icons/ci";
import { CiHeadphones } from "react-icons/ci";
import { CiRepeat } from "react-icons/ci";
import { CiStar } from "react-icons/ci";

const Policy = () => {
  return (
    <section className='grid grid-four-column gap'>
      <div className='policy-flex border-right'>
        <div><CiDeliveryTruck className='policy-icon' /></div>
        <div>
          <h5>Free Delivery</h5>
          <p>Free delivery on all order</p>
        </div>
      </div>
      <div className='policy-flex border-right'>
        <div><CiHeadphones className='policy-icon' /></div>
        <div>
          <h5>24/7 Support</h5>
          <p>Free delivery on all order</p>
        </div>
      </div>
      <div className='policy-flex border-right'>
        <div><CiRepeat className='policy-icon' /></div>
        <div>
          <h5>Easy Exchange</h5>
          <p>Free delivery on all order</p>
        </div>
      </div>
      <div className='policy-flex'>
        <div><CiStar className='policy-icon' /></div>
        <div>
          <h5>4.9 Ratings</h5>
          <p>Free delivery on all order</p>
        </div>
      </div>
    </section>
  )
}

export default Policy
