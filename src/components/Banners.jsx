import React from 'react'
import { assets } from '../assets/assets'

const Banners = () => {
  return (
    <section className="banners">
      <img src={assets.banner2} alt="banner1" className='banner-1' />
    </section>
    // <section className='grid banners gap'>
    //     <div>
    //         <img src={assets.banner1} alt="banner1" className='banner-1' />
    //     </div>
    //     <div className='banners-gap'>
    //         <img src={assets.banner2} alt="banner2" className='banner-2' />
    //         <img src={assets.banner3} alt="banner3" className='banner-3' />
    //     </div>
    // </section>
  )
}

export default Banners
