import React from 'react'
import Card from 'react-bootstrap/Card';
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux';
import { Button, Col, Row } from 'react-bootstrap';
import { deleteFromWishlist } from '../Slices/WishlistSlice';
import { addToCart } from '../Slices/CartSlice';









function Wishlist() {
  const wishlist = useSelector(state => state.wishlistReducer)
  const Dispatch = useDispatch()
  const handlecart=(products)=>{

    Dispatch(addToCart(products))
    Dispatch(deleteFromWishlist(products.id))

  }

  return (
    <>
      <Header />

      <div div className='container'>

        <h1 className='text-danger my-3 '>Wishlist</h1>
        {
          wishlist.length > 0 ?
            <Row className='mt-4 de-flex justify-content-center'>
              {
                wishlist.map(pro => (
                  <Col xl={3} lg={4} md={6} xs={12} className='mb-5 me-2'>
                    <Card style={{ width: '16rem' }}>
                      <Card.Img variant="top" src={pro.thumbnail} />
                      <Card.Body>
                        <Card.Title style={{ fontFamily: "Playfair Display", color: "#2C2C2C", fontSize: "1.3rem", textAlign: "center" }}>{pro.title}</Card.Title>



                      </Card.Body>
                      <div className='d-flex' style={{ justifyContent: "space-between" }}>
                        <Button onClick={() => Dispatch(deleteFromWishlist(pro.id))} variant="primary" style={{ color: "red" }}><i class="fa-solid fa-heart-circle-xmark"></i></Button>
                        <Button onClick={()=>handlecart(pro)} variant="primary" style={{ color: "green" }}><i class="fa-solid fa-cart-plus"></i></Button>
                      </div>



                    </Card>

                  </Col>
                ))
              }
            </Row>
            :
            <div className='text-center'>
              <img src="https://cdn-icons-png.flaticon.com/512/6820/6820663.png" alt="" width={280} />
              <h4 className='text-danger text-align-center mt-5'>Nothing in your wishlist..!!!</h4>
            </div>
        }



      </div>
    </>


  )
}

export default Wishlist