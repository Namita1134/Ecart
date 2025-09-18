import React, { useEffect } from 'react'
import Header from '../Components/Header'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../Slices/ProductSlice';
import { useDispatch, useSelector } from 'react-redux';
import Spinner from 'react-bootstrap/Spinner';
import { Col, Row } from 'react-bootstrap';








function Home() {
  const{allproducts,loading,error}=useSelector(state=>state.productReducer)
  console.log(allproducts,loading,error);
  
  
  const dispatch=useDispatch()

  useEffect(()=>{
    dispatch(fetchProducts())

  },[])
   return (
   <>
      <Header insideHome={true} />

      {loading ?
        <div className='d-flex justify-content-center  mt-5'>
          <Spinner animation="border" variant="danger">
          </Spinner>
        </div>
        :
        allproducts.length > 0 ?
          <Row className='p-2 ms-3'>
            {
             allproducts.map(pro => (
                <Card style={{ width: '18rem' }} className='m-5 shadow ml-3 '>
                  <Card.Img variant="top" src={pro.thumbnail} />
                  <Card.Body style={{ textAlign: "center" }}>
                    <Card.Title className='text-danger'>{pro.title}</Card.Title>
                    <Link to={`/View/product/${pro.id}`} className="text-danger" style={{ textDecoration: "none" }}>View more...</Link>
                  </Card.Body>
                </Card>

              ))

            }



          </Row>
          :
          <h1>No Products Found</h1>
      }



    </>

  )
}



export default Home