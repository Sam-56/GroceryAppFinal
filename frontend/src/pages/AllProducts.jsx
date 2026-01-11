import React, { useContext, useState,useEffect } from 'react'
import { AppContext } from '../context/Appcontext'
import ProductCard from '../componenets/ProductCard'

const AllProducts = () => {
    const {products,searchQuery}=useContext(AppContext)
    const [filteredProducts,setFilteredProducts]=useState([])

    useEffect(()=>{
        if(searchQuery.length>0){
            setFilteredProducts(products.filter((product)=>product.name.toLowerCase().includes(searchQuery.toLowerCase())))
        }
        else{
            setFilteredProducts(products)
        }
    },[products,searchQuery])

  return (
    <div className="mt-16 flex flex-col">
        <div className='flex flex-col items-end w-max'>
            <p className='text-2xl font-medium uppercase'>All Products</p>
            <div className='w-16 h-0.5 bg-primary rounded-full'></div>
        </div>
        <div>
            { filteredProducts.filter((product)=>product.inStock).map((product,index)=>(
                <ProductCard key={index} product={product}/>
            ))}
        </div>
    </div>
  )
}

export default AllProducts