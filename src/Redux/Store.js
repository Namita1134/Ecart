import { configureStore, createReducer } from "@reduxjs/toolkit";
import productReducer from "../Slices/ProductSlice";
import wishlistReducer from "../Slices/WishlistSlice"
import CartReducer from "../Slices/CartSlice"


const shopystore= configureStore({
    reducer:{

        productReducer:productReducer,
        wishlistReducer:wishlistReducer,
        Cart:CartReducer

    }
})
export default shopystore