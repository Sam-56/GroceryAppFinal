import { createContext, useContext, useEffect, useState } from "react";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";
import axios from "axios"




axios.defaults.withCredentials = true;


axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;


export const AppContext=createContext();

const AppProvider=({children})=>{
    const [user,setUser]=useState(null);
    const [isSeller,setIsSeller]=useState(false);
    const [showUserLogin,setShowUserLogin]=useState(true);
    const [products,setProducts]=useState([])
    const [cartItems,setCartItems]=useState({})
    const [searchQuery,setSearchQuery]=useState({})

    const fetchSeller= async ()=>{
        try {
            const {data}=await axios.get('/api/seller/is-auth')
            if(data.success){
                setIsSeller(true)
            }
            else{
                setIsSeller(false)
            }
        } catch (error) {
            setIsSeller(false)
        }
    }

    const AddToCart=(itemId)=>{
        let cartData= structuredClone(cartItems);
        if(cartData[itemId]){
            cartData[itemId]+=1;
        }
        else{
            cartData[itemId]=1
        }
        setCartItems(cartData)
        toast.success("Item added to cart")
    }

    const UpdateCart=(itemId,quantity)=>{
        let cartData=structuredClone(cartItems)
        cartData[itemId]=quantity
        setCartItems(cartData)
        toast.success("Cart Updated")
    }

    const RemoveFromCart=(itemId)=>{
        let cartData=structuredClone(cartItems)
        if(cartData[itemId]){
            cartData[itemId]-=1;
            if(cartData[itemId]===0){
                delete cartData[itemId]
            }
        }
        toast.success("Item Removed From Cart")
        setCartItems(cartData)
    }

    const GetCartCount=()=>{
        let totalCount=0
        for(const items in cartItems){
            totalCount+=cartItems[items]
        }
        return totalCount
    }

    const GetCartAmount=()=>{
        let totalAmount=0;
        for(const items in cartItems){
            let findItem=products.find((item)=>item._id===items)
            totalAmount+=findItem.offerPrice * cartItems[items]
        }
        return Math.floor(totalAmount*100)/100
    }

    const fetchProducts=async ()=>{
        setProducts(dummyProducts)
    }

    

    useEffect(()=>{
        fetchSeller()
        fetchProducts();
    },[])
    
    const value={
        GetCartAmount,GetCartCount,searchQuery,setSearchQuery,products,user,setUser,isSeller,setIsSeller,showUserLogin,setShowUserLogin,AddToCart,UpdateCart,RemoveFromCart,cartItems,axios
    }
    return(
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}
export default AppProvider


