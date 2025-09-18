import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
    name: 'Cart',
    initialState: [],
    reducers: {

        addToCart: (state, action) => {

            const existingProduct = state.find(pro => pro.id == action.payload.id)

            if (existingProduct) {
                const remaingProducts = state.filter(pro => pro.id == action.payload)
                existingProduct.quatity++
                existingProduct.totalprice = existingProduct.quatity * existingProduct.price
                state={...remaingProducts,existingProduct}
                alert("product Quantity increamented")




            } else {
                state.push({ ...action.payload, quatity: 1, totalprice: action.payload.price })

            }



        },
        removefromcart:(state,action)=>{
            return state .filter(pro=>pro.id!=action.payload)
        },
        incrementQuantity:(state,action)=>{

              const existingProduct = state.find(pro => pro.id == action.payload)

                const remaingProducts = state.filter(pro => pro.id == action.payload)

                existingProduct.quatity++

                existingProduct.totalprice = existingProduct.quatity * existingProduct.price

                state=[...remaingProducts,existingProduct]

        },
         decrementQuantity:(state,action)=>{

              const existingProduct = state.find(pro => pro.id == action.payload)

                const remaingProducts = state.filter(pro => pro.id == action.payload)

                existingProduct.quatity--

                existingProduct.totalprice = existingProduct.quatity * existingProduct.price

                state=[...remaingProducts,existingProduct]

        }
      
        , emptyCart:(state,action)=>{
            return[]
         }
    
         }

})



export const { addToCart,removefromcart, incrementQuantity,emptyCart, decrementQuantity} = CartSlice.actions
export default CartSlice.reducer