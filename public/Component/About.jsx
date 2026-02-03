
import abimg from  '../../src/assets/Images/abimg.png'
import abimg1 from '../../src/assets/Images/abimg1.jpg'
import abimg2 from '../../src/assets/Images/abimg2.png'
import abimg3 from '../../src/assets/Images/abimg3.jpeg'
function About() {
  return (
    <>
    <div className='ab'>
        <h1>About</h1>
    </div>
    <div className='main_ab'>
    <div className='ab_cont'>
      <p>React.js, commonly known as React, is a free and open-source JavaScript library for building user interfaces for web and native applications. It was developed by Facebook and is maintained by Meta and a community of individual developers and companies. React encourages building UIs using reusable, self-contained components. These components are essentially JavaScript functions or classes that receive data and return what should JavaScript functions.</p> 
    </div>

    <div className='image_parent'>
    <div className='ab_img'>
      <img src={abimg} alt="" />
      <img src={abimg1} alt="" />
      </div>
      <div className='ab_img1'>
      <img src={abimg2} alt="" />
      <img src={abimg3} alt="" />
      </div>

    </div>
    
    </div>
    </>
  )
}

export default About