import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


  export const fetchProducts=createAsyncThunk('products/fetchProducts',async()=>{

   const result=await axios.get('https://dummyjson.com/products')
   localStorage.setItem("products",JSON.stringify(result.data.products))

   return result.data.products

})


const ProductSlice=createSlice({

    name:'products',
   
    initialState:{
        allproducts:[],
         dummyallproducts:[],
        loading:false,
        error:""

    },
    reducers:{

        searchProducts:(state,action)=>{

            state.allproducts=state.dummyallproducts.filter(pro=>pro.title.toLowerCase().includes(action.payload))

        }
      
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{

            state.allproducts=action.payload
            state.dummyallproducts=action.payload
            state.loading=false
            state.error=""
        })
         builder.addCase(fetchProducts.rejected,(state,action)=>{

            state.allproducts=[]
            state.loading=false
            state.error="Api call failed"
        })
         builder.addCase(fetchProducts.pending,(state,action)=>{

            state.allproducts=[]
            state.loading=true
            state.error=""
        })

    }
})

export default ProductSlice.reducer
export const {searchProducts}=ProductSlice.actions