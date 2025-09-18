import React from 'react'
import Header from '../Components/Header'
import Table from 'react-bootstrap/Table';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {  decrementQuantity, emptyCart, incrementQuantity, removefromcart } from '../Slices/CartSlice';
import { Button } from 'react-bootstrap';








function Cart() {

  const Cart=useSelector(state=>state.Cart)
  const dispatch=useDispatch()

  const handleDecrement=(pid)=>{
    const product=Cart.find(pro=>pro.id == pid)
    if(product.quatity>1){
      dispatch( decrementQuantity(pid))
    }
    else{
      dispatch(removefromcart(pid))
    }
  }
  const checkout=()=>{
    alert("your order placed succesfully!!...Thankyou for purchasing with us")
    dispatch(emptyCart())
  }
  return (
    <>
     <Header/>
          <h2 className='mt-3 text-danger text-center' >Cart Summary</h2>

     {Cart?.length>0?
     <div>
       <div className='row d-flex'>
      <div className='col-lg-8'>
         <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Image</th>
          <th>Quantity</th>
          <th>Price</th>
          <th>...</th>
        </tr>
      </thead>
      <tbody>
       { 
         Cart?.map((pro,index)=>(
          <tr>
          <td>{index+1}</td>
          <td>{pro.title}</td>
          <td><img src={pro?.thumbnail} alt="" width={50} /></td>

          <td><button className='btn fw-bold' onClick={()=>handleDecrement(pro?.id)}>-</button> <button className='btn'>{pro.quatity}</button>
               <button onClick={()=>dispatch(incrementQuantity(pro?.id))} className='btn ms-2 fw-bold' >+</button></td>
          <td>{pro.totalprice}</td>

          <td onClick={()=>dispatch(removefromcart(pro?.id))}><i class="fa-solid fa-trash" style={{color:'red'}}></i></td>
        </tr>
         ))
        }
      </tbody>
    </Table>
      </div>
      <div className='col-lg-4'>
          <Card style={{ width: '22rem' }}>
      <Card.Body>
       
       <h3>Total Items: <span className='text-danger'>{Cart?.length}</span></h3>
       <h2>Total Amount: <span className='text-danger'>{Cart?.reduce((sum,p)=>sum+p.totalprice,0)}</span></h2>
        <button onClick={checkout} className='btn text-dark' style={{backgroundColor:"yellow"}}>CheckOut</button>
      </Card.Body>
    </Card>
      </div>
     </div>

     
     <div className='my-3'>
      <button className='btn text-dark ms-3' style={{backgroundColor:"red"}} onClick={()=>dispatch(emptyCart())} >Empty Cart</button>
    <Link to={'/'} style={{textDecoration:'none'}}>  <button className='btn text-dark ms-3' style={{backgroundColor:"green"}}>Shop More</button></Link>
     </div>
     </div>
     :
     <div className='text-center'>
         <img src="https://static.vecteezy.com/system/resources/previews/016/462/240/large_2x/empty-shopping-cart-illustration-concept-on-white-background-vector.jpg" width={350} alt="" />
         <h5 className='text-danger'>Your cart is empty...!!</h5>
     </div>
     }
    </>

  )
}

export default Cart