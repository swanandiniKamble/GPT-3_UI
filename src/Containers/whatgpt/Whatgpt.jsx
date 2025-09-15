import React from 'react'
import './whatgpt.css';
import Feature from '../../components/feature/Feature';  // ✅ Use Feature, not Features

const Whatgpt = () => {
  return (
    <div className='gpt_whatgpt section_margin' id='wgpt'>

      <div className='gpt_whatgpt-feature'>
        <Feature 
          title="What Is GPT-3" 
          text="GPT-3 (Generative Pre-trained Transformer 3) is an advanced artificial intelligence language model developed by OpenAI. It has been trained on vast amounts of text data, enabling it to understand context, generate human-like text, answer questions, write code, create stories, translate languages, and even engage in natural conversations."
        />
      </div>

      <div className='gpt_whatgpt-heading'>
        <h1 className='gradient_text'> 
          The Possibilites are beyond your imagination
        </h1>
        <p>Explore The Library</p>
      </div>

      <div className='gpt_whatgpt-container'>
        <Feature title="Chatbots" text="Chat smarter with GPT-3 — AI that understands you" />
        <Feature title="Knowledgebase" text="Your instant knowledge companion, powered by GPT-3" />
        <Feature title="Education" text="Learn smarter with GPT-3 — your AI study buddy" />
      </div>

    </div>
  )
}

export default Whatgpt;
