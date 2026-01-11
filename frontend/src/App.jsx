import React, { useContext } from 'react'
import Navbar from './componenets/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import {Toaster} from 'react-hot-toast'
import Footer from './componenets/Footer'
import { AppContext } from './context/Appcontext'
import Login from './componenets/Login'
import AllProducts from './pages/AllProducts'
import CategoryPage from './pages/CategoryPage'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import AddAddress from './pages/AddAddress'
import MyOrders from './pages/MyOrders'
import SellerLogin from './componenets/seller/sellerLogin'
import SellerLayout from './pages/seller/SellerLayout'
import AddProduct from './pages/seller/AddProduct'
import ProductList from './pages/seller/ProductList'
import Order from './pages/seller/Order'
const App = () => {
  const isSellerPath=useLocation().pathname.includes("seller")
  const {showUserLogin,isSeller}=useContext(AppContext)
  return (
    <div>
      {isSellerPath ? null:<Navbar/>}
      {showUserLogin ? <Login/> : null}
      <Toaster/>
      <div className={`${isSellerPath ? "":"px-6 md:px-16 lg:px-24 xl:px-32"}`}>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/allproducts' element={<AllProducts/>}/>
          <Route path='/allproducts/:category' element={<CategoryPage/>}/>
          <Route path='/allproducts/:category/:id' element={<ProductDetails/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/add-address' element={<AddAddress/>}/>
          <Route path='/myorders' element={<MyOrders/>}/>
          <Route path='/seller' element={isSeller?<SellerLayout/>:<SellerLogin/>}>
            <Route index element={isSeller?<AddProduct/>:null}/>
            <Route path='product-list' element={<ProductList/>}/>
            <Route path='orders' element={<Order/>}/>
          </Route>
        </Routes>
      </div>
      {!isSellerPath && <Footer/>}
    </div>
  )
}

export default App