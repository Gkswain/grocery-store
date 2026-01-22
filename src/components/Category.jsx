import React, { useEffect, useState , useContext } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext'
import {Link, useNavigate} from 'react-router-dom'

const Category = () => {
  const navigate = useNavigate();
  const {categories} = useContext(ShopContext);
  const [categoriesList, setCategoriesList] = useState([]);

  useEffect(() => {
    setCategoriesList(categories);
  },[])

  return (
    <>
      <Title text="SHOP BY CATEGORY" />
      <section className='caterogies-grid grid-five-column'>
        {
          categoriesList.map((item,index) => (
            <div className='categories-box flex-center-column' key={index} style={{backgroundColor: item.bgColor}} onClick={() => {navigate(`/products/${item.name.toLowerCase()}`); scrollTo(0,0); }}>
              <div className='categories-sub-box'>
                <img src={item.image} alt='categories-image' className='categories-image' />
              </div>
              <h6>{item.name}</h6>
            </div>
          ))
        }
      </section>
    </>
  )
}

export default Category
