import { Navigate, Route, Routes } from 'react-router'
import './App.css'
import Home from './Pages/Home'
import Wishlist from './Pages/Wishlist'
import Cart from './Pages/Cart'
import Footer from './Components/Footer'
import View from './Pages/View'


function App() {
  

  return (
    <>
      <Routes>
         <Route path="/" element={ <Home/>}/>
         <Route path="/Cart" element={ <Cart/>}/>
         <Route path="/Wishlist" element={ <Wishlist/>}/>
         <Route path="/View/product/:id" element={ <View/>}/>
         <Route path='/*' element={<Navigate to={'/'}/>} />

      </Routes>
       <Footer/>
    </>
  )
}

export default App