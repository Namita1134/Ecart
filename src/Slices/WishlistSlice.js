import { createSlice } from "@reduxjs/toolkit";


const WishlistSlice=createSlice({
    name:'Wishlist',
    initialState:[],
    reducers:{

        addToWishlist:(state,action)=>{

            const existingproduct=state.find(pro=>pro.id==action.payload.id)
            if(existingproduct){
                alert("product already in your wishlist...")
            }
            else{
                state.push(action.payload)

            }

        },

        deleteFromWishlist:(state,action)=>{

            return state.filter(pro=>pro.id!=action.payload)
        }

    }

})
export const{addToWishlist,deleteFromWishlist}=WishlistSlice.actions
export default WishlistSlice.reducer
