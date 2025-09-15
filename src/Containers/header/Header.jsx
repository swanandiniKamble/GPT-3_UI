import React from 'react';
import './header.css';
import people from '../../assets/people.png';
import ai from '../../assets/ai.png';

const Header = () => {
  return (
    <div className='gpt_header section_padding' id="home">
      <div className='gpt_header-content'>
        <h1 className='gradient_text'>
          Let's Build Something Amazing With GPT-3 OpenAI
        </h1>
        <p>
          GPT-3 by OpenAI unlocks endless possibilities for innovation and creativity.
          From building intelligent chatbots and virtual assistants to generating human-like text,
          summarizing information, or even helping with code, GPT-3 empowers developers and businesses
          to create smarter applications.
        </p>

        <div className='gpt_header-content-input'>
          <input type='email' placeholder='Your Email Address' />
          <button type='button'>Get Started</button>
        </div>

        <div className='gpt_header-content-people'>
          <img src={people} alt="People using GPT-3" />
          <p> 1,600 people requested access a visit in last 24 hours</p>
        </div>
      </div>

      <div className='gpt_header-image'>
        <img src={ai} alt="AI illustration" />
      </div>
    </div>
  );
};

export default Header;
