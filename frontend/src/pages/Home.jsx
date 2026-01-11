import React from 'react'
import Banner from '../componenets/Banner'
import Categories from '../componenets/Categories'
import BestSeller from '../componenets/BestSeller'
import BottomBanner from '../componenets/BottomBanner'
import NewsLetter from '../componenets/NewsLetter'

const Home = () => {
  return (
    <div className='mt-10'>
        <Banner/>
        <Categories/>
        <BestSeller/>
        <BottomBanner/>
        <NewsLetter/>
    </div>
  )
}

export default Home