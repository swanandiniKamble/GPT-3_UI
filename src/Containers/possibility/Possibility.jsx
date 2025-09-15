import React from 'react'
import './possibility.css';
import possibilityImage from '../../assets/possibility.png';
const Possibility = () => {
  return (
    <div className='gpt_possibility section_padding' id='possibility'>
      <div className='gpt_possibility-image'>
        <img src={possibilityImage} alt='possibility'/>
      </div>
      <div className='gpt_possibility-content'>
        <h4>Request Early Access To Get Started</h4>
        <h1 className='gradient_text'>
          The Possibilites are beyond your imagination
        </h1>
        <p>With GPT-3, the possibilities are limitless — from creating intelligent chatbots to generating content, solving problems, and unlocking new ideas. It empowers you to explore innovation in ways you never imagined before</p>
        <h4>Request Early Access To Get Started</h4>      
      </div>
      
    </div>
  )
}

export default Possibility
