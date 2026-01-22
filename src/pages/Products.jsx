import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import ProductsData from '../components/ProductsData';

const Products = () => {
  const {products} = useContext(ShopContext);
  const [allProducts, setAllProducts] = useState([]);
  const [category,setCategory] = useState([]);
  const [price,setPrice] = useState([]);
  const [sortProduct,setSortProduct] = useState('relevance');

  const selectCategory = (e) => {
    if(category.includes(e.target.value)){
        setCategory(prev => prev.filter(item => item !== e.target.value))
    }
    else{
        setCategory(prev => [...prev, e.target.value])
    }
  }

  const selectPrice = (e) => {
    if(price.includes(e.target.value)){
        setPrice(prev => prev.filter(item => item !== e.target.value))
    }
    else{
        setPrice(prev => [...prev,e.target.value])
    }
  }

  useEffect(() => {
    let filteredProducts = products.filter((item) => (item.inStock));
    // categoty filter 
    if (category.length > 0) {
        filteredProducts = filteredProducts.filter(item => category.includes(item.category));
    }
    // price filter 
    if (price.length > 0) {
        filteredProducts = filteredProducts.filter(item =>
            price.some(range => {
                const [min, max] = range.split('-').map(Number);
                return item.price >= min && item.price <= max;
            })
        );
    }
    // sorting 
    if (sortProduct === 'low-high') {
        filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
    }
    if (sortProduct === 'high-low') {
        filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
    }
    setAllProducts(filteredProducts);
  }, [products, category, price, sortProduct]);

  return (
    <>
      <section className="grid all-product-grid gap">
        <div className='all-product-left'>
            <div><h5>FILTERS</h5></div>
            <div className='filter-box'>
                <h6>CATEGORIES</h6>
                <div>
                    <p><input type="checkbox" onChange={selectCategory} value={'Fruits'} />Fruits</p>
                    <p><input type="checkbox" onChange={selectCategory} value={'Vegetables'} />Vegetables</p>
                    <p><input type="checkbox" onChange={selectCategory} value={'Beverages'} />Beverages</p>
                    <p><input type="checkbox" onChange={selectCategory} value={'Daily-Products'} />Daily Products</p>
                </div>
            </div>
            <div className='filter-box'>
                <h6>PRICE</h6>
                <div>
                    <p><input type="checkbox" onChange={selectPrice} value='0-50' /> ₹0 - ₹50</p>
                    <p><input type="checkbox" onChange={selectPrice} value='50-100' />₹50 - ₹100</p>
                    <p><input type="checkbox" onChange={selectPrice} value='100-200' />₹100 - ₹200</p>
                    <p><input type="checkbox" onChange={selectPrice} value='200-400' />₹200 - ₹400</p>
                    <p><input type="checkbox" onChange={selectPrice} value='400-600' />₹400 - ₹600</p>
                    <p><input type="checkbox" onChange={selectPrice} value='600-800' />₹600 - ₹800</p>
                </div>
            </div>
        </div>
        <div>
            <div className='all-product-right'>
                <div><h5>ALL PRODUCTS</h5></div>
                <div>
                    <select onChange={(e) => setSortProduct(e.target.value)} name="" id="" className='select-box'>
                        <option value="relevance">Sort : Relevance</option>
                        <option value="high-low">Price - High to Low</option>
                        <option value="low-high">Price - Low to High</option>
                    </select>
                </div>
            </div>
            <div className='grid-five-column'>
                {
                    allProducts.map((item,index) => (
                        <ProductsData key={index} id={item.id} name={item.name} price={item.price} image={item.images} quantity={item.quantity} description={item.description} category={item.category} />
                    ))
                }
            </div>
        </div>
      </section>
    </>
  )
}

export default Products
