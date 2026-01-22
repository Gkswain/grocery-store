import React, { useContext, useEffect, useState } from 'react'
import Title from './Title';
import { ShopContext } from '../context/ShopContext'
import ProductsData from './ProductsData';

const RecentProducts = () => {
  const {products} = useContext(ShopContext);
  const [recentProducts,setRecentProducts] = useState([]);
  useEffect(() => {
    const filterRecentProducts = products.filter((item) => (item.recent === 'yes') && (item.inStock === 'true')).slice(0,6);
    setRecentProducts(filterRecentProducts);
  },[])
  return (
    <>
      <Title text="RECENT ADDED PRODUCTS" />
      <section className="grid grid-six-column gap">
        {
           recentProducts.map((item,index) => (
            <ProductsData key={index} id={item.id} name={item.name} price={item.price} image={item.images} quantity={item.quantity} />
           )) 
        }
      </section>
    </>
  )
}

export default RecentProducts
