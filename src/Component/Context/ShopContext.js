import React, { Children, useEffect, useState } from "react";
// import { toast } from "react-toastify"
// import "react-toastify/dist/ReactToastify.css"
import axios from 'axios'




export const shopContext = React.createContext();



export const ShopContextProvider = ({ children }) =>{
    const[products,setProduct]=useState([]);

    const [cartItems, setCartItems] = useState({});
    const backendUrl = process.env.REACT_APP_BACKEND_URL;

    const delivery_fee = 10;
    const [token, setToken] = useState('')

   const getProductData = async () => {
    try {
        const response = await axios.get("http://localhost:5000/product/list");
        if(response.data.success){
            console.log(response.data);
            // Use the correct key: 'products'
            setProduct(response.data.products.reverse());
        } else {
            // toast.error(response.data.message)
        }
    } catch (error) {
        console.error("Error fetching products:", error);
    }
};
    // const addToCart = async(itemId, size) => {
    //     if (!size) {
    //         // toast.error('Select the Size')

    //         console.log("size is not selected")
    //         return;
    //     }

    //     let cartData = structuredClone(cartItems)
    //     if (cartData[itemId]){
    //         if (cartData[itemId][size]) {
    //             cartData[itemId][size] +=1;
    //         }else{
    //             cartData[itemId][size]=1
    //         }
    //     }else{
    //         cartData[itemId]={}
    //         cartData[itemId][size] =1;
    //     }
    //     setCartItems(cartData)
    // if(token){
    //     try{
    //         await axios.post('http://localhost:8000/cart/add-cart',{itemId,size},{headers:{token}})
    //         console.log(token)
    //         // toast.success("product Added To The Cart")
    //     }catch(error){
    //         console.log(error)
    //         // toast.error(error.message)
    //     }
    // }  
    // }


    // const getUsetCart = async (token) => {
    //     try{
    //         const response = await axios.post ('http://localhost:8000/cart/get-cart',{},{Headers:{token}})
    //         if(response.data.success){
    //             setCartItems(response.data.cartData)
    //         }
    //     }catch(error){
    //         console.log(error)
    //         // toast.error(error.message)
    //     }
    // }

    // const getCartCount =() =>{
    //     let totalCount=0;
    //     for(const items in cartItems){
    //         for(const item in cartItems[items]){
    //             try{
    //                 if(cartItems[items][item]>0){
    //                     totalCount +=cartItems[items][item]
    //                 }
    //             }catch(error){

    //             }
    //         }
    //     }
    //     return totalCount;
    // }


    // const getCarAmount = () => {
    //     let totalAmount = 0;
    //     for (const items in cartItems) {
    //         let itemInfo = products.find((product) => product._id === items);
    //         if (itemInfo) {
    //             for(const item in cartItems[items]){
    //                 if(cartItems[items][item] >0){
    //                     totalAmount += itemInfo.price * cartItems[items][item];
    //                 }
    //             }
    //         }
    //     }
    //     return totalAmount;
    // };

    // const updateQuantity = async (itemId,size,quantity) =>{
    //     let cartData = structuredClone(cartItems)
    //     cartData[itemId][size] = quantity;
    //     setCartItems(cartData)
    //     if(token){
    //         try{
    //             await axios.post('http://localhost:8000/cart/update-cart',{itemId,size,quantity},{headers:{token}})
    //         }catch(error){
    //             console.log(error);
    //             // toast.error(error.message)
    //         }
    //     }
    // }

    // const removeCartItem = (itemId, size) => {
    //     setCartItems((prevCart) => {
    //         alert(`Do you want to delete this ${itemId}?`)
    //         const newCart = {...prevCart };
    //         delete newCart[itemId][size];

    //         return newCart
    //     });
    // };


    // useEffect(() => {
    //     console.log(cartItems, "cartitems");
    // },[cartItems]);

    useEffect(() =>{


        getProductData();
    },[]);

    useEffect(() => {
        if(!token && localStorage.getItem('token')){
            setToken(localStorage.getItem('token'))
            // getUsetCart(localStorage.getItem("token"))
        }
        if(token){
            // getUsetCart(token)
        }
    },[token])

    const value = { products,backendUrl,token,setToken}

    return <shopContext.Provider value={value}>{children}</shopContext.Provider>
}