import React from 'react'
import Card from './Card'
import pho from '../../src/assets/Images/bimg.webp'
function Cardresult() {
  return (
   <>
   <div className='card_parent'>
   <Card
   
    cardimage={pho}
    cardheading="First Page"
    cardpara="This is my first pagee."

   />

    <Card
   
    cardimage={pho}
    cardheading="Second Page"
    cardpara="This is my second pagee."

   />

    <Card
   
    cardimage={pho}
    cardheading="Third Page"
    cardpara="This is my third pagee."

   />
   </div>
   </>
  )
}

export default Cardresult