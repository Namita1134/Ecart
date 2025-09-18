import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>

    <div className='row bg-warning mt-5' style={{marginTop:"60px"}}>
      <div className='col-lg-4  ps-5 text-light mt-4'>
       <div className='d-flex '>  <i class="fa-solid fa-cart-shopping fs-xl ms-5"></i>
        <h5 className='ps-2 text-danger'>Shopify</h5>
        </div>
        <div className='mt-4 text-danger'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi quidem quasi nihil rem dolores hic inventore quam dignissimos fugit, est nemo, sapiente, voluptatem nobis mollitia ullam. Tempora nostrum accusamus officia.</p>
        </div>
       
      </div>
      <div className='col-lg-2'>

        <div className='mt-4'>
          <h5 className='text-danger'>Links</h5>
          <div className='mt-4 '>
          <Link className='text-decoration-none text-secondary d-block text-danger' to={'/Cart'}>Cart</Link>
           <Link className='text-decoration-none text-secondary d-block ' to={'/'}>Home</Link>
          <Link className='text-decoration-none text-secondary d-block ' to={'/Wishlist'}>Wishlist</Link>
          </div>

        </div>

      </div>
      <div className='col-lg-2'>

         <div>
          <h5 className='text-danger mt-4'>Guides</h5>
          <div className='mt-4'>
          <Link className='text-decoration-none text-secondary d-block ' to={'/'}>React</Link>
           <Link className='text-decoration-none text-secondary d-block ' to={'/'}>React-Router</Link>
          <Link className='text-decoration-none text-secondary d-block ' to={'/'}>React -Bootstrap</Link>
          </div>

        </div>

      </div>
      <div className='col-lg-4 mt-4'>
        <div>
          <h5 className='text-danger'>Contacts Us</h5>
          <div className='mt-4 d-flex'>
            <input type="text" placeholder='enter email' className='form-control' style={{width:"300px"}} />
            <button className='btn ms-1 btn-danger'><i class="fa-solid fa-arrow-right"></i></button>

          </div>
        </div>

        <div className='fs-1 d-flex'>
          <div className='text-danger ps-2'>
          <i class="fa-brands fa-github"></i>
          </div>
          <div className='text-danger ps-2'>
          <i class="fa-brands fa-linkedin"></i>
          </div>
          <div className='text-danger ps-2'>
          <i class="fa-brands fa-facebook"></i>
          </div>
          
        <div className='text-danger ps-2'>
          <i class="fa-brands fa-twitter"></i>
          </div>
          <div className='text-danger ps-2'>
          <i class="fa-brands fa-instagram"></i>
          </div>
          <div className='text-danger ps-2'>
          <i class="fa-solid fa-phone"></i>
          </div>

        </div>

      </div>

    </div>
    
    
    
    </>
  )
}

export default Footer