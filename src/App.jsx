import React from 'react'
import Navbar from './Components/Navbar'
import {Routes, Route} from 'react-router-dom'
import Home from './Pages/Home/Home'
import Coin from './Pages/Coin/Coin'
import Footer from './Components/Footer'
import Signup from './Components/Signup'


function App() {
  return (
    <>
      <div className='App'>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/coin/:coinId'  element={<Coin/>}/>          
          <Route path='/signup' element={<Signup/>}/>
        </Routes>
        <Footer/>
      </div>
   
    </>
  )
}

export default App
