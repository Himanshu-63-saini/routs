import React from 'react'

function Card({cardimage,cardheading,cardpara}) {
  return (
    <>
    <div className='cardparentnew'>
    <div className='card'>
        <div className='imagedata'>
            <img src={cardimage} alt="" />
        </div>

        <h2>{cardheading}</h2>
        <p>{cardpara}</p>
    </div>
   </div>
    </>
  )
}

export default Card