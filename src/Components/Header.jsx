import React from 'react'
import { Badge } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router';
import { searchProducts } from '../Slices/ProductSlice';
import { useDispatch, useSelector } from 'react-redux';




function Header({insideHome}) {
  const dispatch=useDispatch()
  const Wishlist=useSelector(state=>state.wishlistReducer)
    const Cart=useSelector(state=>state.Cart)


  return (
    <div>
       <Navbar expand="lg" className="bg-warning">
      <Container fluid >
        <img src="https://logos-world.net/wp-content/uploads/2020/11/Shopify-Emblem.png" alt="" width={70} />
        <Navbar.Brand href="#" className='text-danger fw-bold fs-3' style={{fontFamily:"Dancing Script"}}>Shopify</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
         
          <Form className="d-flex ms-auto">
             {insideHome &&
            <Form.Control onChange={(e)=>dispatch(searchProducts(e.target.value.toLowerCase()))}
              type="search"
              placeholder="Search by product name"
              className="me-2"
              aria-label="Search"
            />}
          </Form>


          
         <div className='ms-auto'>
          <Link to={'/Wishlist'}>
           <i class="fa-solid fa-heart fa-xl ms-2" style={{color:'red'}}></i>
           <Badge bg="light">{Wishlist?.length}</Badge></Link>
           <Link to={'/Cart'}>
           <i class="fa-solid fa-cart-shopping fs-xl ms-5" style={{color:'green'}}></i>
            <Badge bg="light">{Cart?.length}</Badge></Link>
         </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header