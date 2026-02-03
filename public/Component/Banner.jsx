import React from 'react'
import bimg from '../../src/assets/Images/bimg.webp'


function Banner() {
  return (
    <>
    <div className='banr'>
    <div className='content'>
      <h1>My First React App</h1>
      <p className='paracon'>This is a simple React app. I am learning React.</p>

      <button>Click Me</button>
    </div>
    <div className='hrtag'>
       <hr />
    </div>
    
    <div className='image_first'>
      <img src={bimg} alt="" />
    </div>
    </div>
    </>
  )
}

export default Banner