import React from 'react'

function Contact() {
  return (
    <>
    <div className='parent_alll'>
    <div className='contact'>
        <h1>Contact</h1>
    </div>
    <div className='both_pa'>
    <div className='form'>
    <form>

      <label for="fname">First Name :</label>
      <input type="text" name="firstname" placeholder="Your name.." /><br /><br />
      
      <label for="lname">Last Name :</label>
      <input type="text" name="lastname" placeholder="Your last name.." /><br /><br />

      <label for="country">Country :</label>
      <select name="country" >
        <option value="australia">Australia</option>
        <option value="canada">Canada</option>
        <option value="usa">USA</option>
      </select><br /><br />

      <label for="subject">Subject :</label>
      <textarea name="subject" placeholder="Write something.."></textarea><br /><br />

      <button type="submit" value="Submit"> Submit</button>
    </form>
    </div>
     <div className='map'>
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3438.1708106255646!2d75.76081867529375!3d26.882992376664827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db459ad239133%3A0xd1ed2b07066140fa!2sReact%20Native%20Android%20App%20Development%20Training!5e1!3m2!1sen!2sin!4v1759465771664!5m2!1sen!2sin" 

frameborder="0"></iframe>
</div>
</div>

</div>

    </>
  )
}

export default Contact