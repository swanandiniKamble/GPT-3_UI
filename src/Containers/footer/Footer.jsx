import React from 'react'
import './footer.css'
import gpt3Logo from '../../assets/logo.svg'
const Footer = () => {
  return (
    <div className='gpt_footer section_padding'>
      <div className='gpt_footer-heading'>
        <h1 className='gradient_text'>
         Do You Want To Step In To Future Before Other
        </h1>

      </div>
      <div className='gpt_footer-btn'>
        <p>Request Early Access</p>
      </div>

      <div className='gpt_footer-links'>
        <div className='gpt_footer-links_logo'>
          <img src={gpt3Logo} alt='logo' />
        </div>
        <div className='gpt_footer-links_div'>
          <h4>
            Links
          </h4>
          <p>
            Overons
          </p>
          <p>Social Media</p>
          <p>Counters</p>
          <p>Contact</p>

        </div>
        <div className='gpt_footer-links_div'>
          <h4>Company</h4>
          <p>Terms And Condition</p>
          <p>Privacy & Poilicies</p>
          <p>Contact</p>
         
        </div>
        <div className='gpt_footer-links_div'>
          <h4>Get in Touch</h4>
          <p>Pune , Maharashtra</p>
          <p>0525-9852</p>
          <p>info@payme.net</p>
        </div>

      </div>
      <div className='gpt_footer-copyright'>
        <p>
          2025 GPT-3. ALL rights reserved.
        </p>
      </div>
      
    </div>
  )
}

export default Footer
