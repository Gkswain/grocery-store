import React, { useContext } from 'react'
import {Link} from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { CiShoppingCart } from "react-icons/ci";

const ProductsData = ({id,name,price,image,quantity}) => {
  const {currency}  = useContext(ShopContext);
  return (
      <div className='product-data-box'>
        <div className='flex-center-column'>
          <div className='product-sub-box'>
            <img src={image[0]} alt="image" className='product-image' />
          </div>
          <h6 className='color'>{name}</h6>
          <h6 className='product-data-quantity'>{quantity}</h6>
        </div>
        <div className='product-flex'>
          <p className='product-data-price'>{currency} {price}</p>
          <p className='icon-size'><CiShoppingCart /></p>
        </div>
      </div>
  )
}

export default ProductsData
