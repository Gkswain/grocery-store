import React from 'react'
import Header from '../components/Header'
import Policy from '../components/Policy'
import Category from '../components/Category'
import FrequentlyOrdered from '../components/FrequentlyOrdered'
import Banners from '../components/Banners'
import RecentProducts from '../components/RecentProducts'

const Home = () => {
  return (
    <>
      <Header />
      <Category />
      <FrequentlyOrdered />
      <Banners />
      <RecentProducts />
      <Policy />
    </>
  )
}

export default Home
