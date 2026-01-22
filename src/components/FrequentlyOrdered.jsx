import React, { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext';
import ProductsData from './ProductsData';

const FrequentlyOrdered = () => {
  const {products} = useContext(ShopContext);
  const [freqProducts, setFreqProducts] = useState([]);

  useEffect(() => {
    const freqProductList = products.filter((item) => item.mostOrdered === 'yes' && item.inStock === 'true').slice(0,12);
    setFreqProducts(freqProductList);
  },[])

  return (
    <>
      <Title text="FREQUENTLY ORDERED" />
      <section className='grid grid-six-column gap'>
        {
            freqProducts.map((item,index) => (
                <ProductsData key={index} id={item.id} name={item.name} price={item.price} image={item.images} quantity={item.quantity} />
            ))
        }
      </section>
    </>
  )
}

export default FrequentlyOrdered

