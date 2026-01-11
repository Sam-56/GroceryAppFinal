import React, { useContext } from 'react'
import { categories } from '../assets/assets'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/Appcontext'
import ProductCard from '../componenets/ProductCard'

const CategoryPage = () => {
    const {products}=useContext(AppContext)
    const {category}=useParams();
    const searchCategory=categories.find((cat)=>cat.path.toLowerCase()===category)
    const filteredProducts=products.filter((product)=>product.category.toLowerCase()===category)
  return (
    <div>
        <div>
            {searchCategory && (
                <div>
                    <p>{searchCategory.text}</p>
                    <div></div>
                </div>
            )}
        </div>
        <div>
            {filteredProducts.length>0 ?(
                <div>
                    {filteredProducts.map((product)=>(
                        <ProductCard key={product._id} product={product}/>
                    ))}
                </div>
            ):(
                <div>

                </div>
            )}
        </div>
    </div>
  )
}

export default CategoryPage