import './App.css'

import Footer from '../public/Component/Footer'
import Header from '../public/Component/Header'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Aboutus from './Pages/Aboutus' 
import Home from './Pages/Home'

import Serviceus from './Pages/Serviceus';
import Contactus from './Pages/Contactus';
function App() {
  

  return (
    <>
<BrowserRouter>
<Header/>
<Routes>

<Route path='/' element={<Home/>}/>
<Route path='/about' element={<Aboutus/>}/>
<Route path='/services' element={<Serviceus/>}/>
<Route path='/contact' element={<Contactus/>}/>


      </Routes>
<Footer/>
</BrowserRouter>






   
    
    </>
  )
}

export default App