import images from '../../src/assets/Images/images.jpeg'
import images1 from '../../src/assets/Images/images1.jpeg'
import images2 from '../../src/assets/Images/image2.jpg'
function services() {
  return (
    <>
    <div className='all_parent'>
      <div className='mid_parent'>
    <div className='ser'>
        <h1>Services</h1>
        <h3>Our Palette of Expertise</h3>
    </div>
    <div className='boxes'>
    <div className='box'>
        <div className='image'>
            <img src={images} alt="" />
        </div>
        <div className='content'>
            <h2>Web Design</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, officiis.</p> 
        </div>
    </div>
    <div className='box'>
        <div className='image'>
            <img src={images1} alt="" />
        </div>
        <div className='content'>
            <h2>Web Design</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, officiis.</p> 
        </div>
    </div>
    <div className='box'>
        <div className='image'>
            <img src={images2} alt="" />
        </div>
        <div className='content'>
            <h2>Web Design</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, officiis.</p> 
        </div>
    </div>
    </div>



    <div className='boxes'>
    <div className='box'>
        <div className='image'>
            <img src={images2} alt="" />
        </div>
        <div className='content'>
            <h2>Web Design</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, officiis.</p> 
        </div>
    </div>
    <div className='box'>
        <div className='image'>
            <img src={images1} alt="" />
        </div>
        <div className='content'>
            <h2>Web Design</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, officiis.</p> 
        </div>
    </div>
    <div className='box'>
        <div className='image'>
            <img src={images} alt="" />
        </div>
        <div className='content'>
            <h2>Web Design</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, officiis.</p> 
        </div>
    </div>
    </div>
    </div>
    </div>
    </>
  )
}

export default services