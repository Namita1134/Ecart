import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { Badge, Button } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToWishlist } from '../Slices/WishlistSlice'
import { addToCart } from '../Slices/CartSlice'








function View() {
  const {id}=useParams()
  console.log(id);


  const [products,setProducts]=useState({})
  console.log(products);

  const Dispatch=useDispatch()
  
  useEffect(()=>{
    if(localStorage.getItem("products")){

      const products=JSON.parse(localStorage.getItem("products"))
      setProducts(products.find(pro=>pro.id==id))
    }
  },[])
  
  return (
    <>
    <Header />
    <div className='row d-flex '>
        <div className='col-lg-6 ps-5 '>
            <img src={products?.thumbnail} alt="" width={300} />

        </div>
        <div className='col-lg-6'>
            <h2>product ID:{products.id}</h2>
            <h5></h5>
            <h4>${products.price}</h4>
            <p className='text-danger'>{products.description}</p>
            <button  onClick={()=>Dispatch(addToWishlist(products))} className='btn border '><i  style={{color:"red"}}  class="fa-solid fa-heart fs-3
         "></i><Badge bg="secondary"></Badge></button>
<button onClick={()=>Dispatch(addToCart(products))} className='btn border ms-5' ><i  style={{color:"green"}}  class="fa-solid fa-cart-shopping fs-3"></i></button>         
        </div>

    </div>

    
    </>
  )
}

export default View