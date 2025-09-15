import React from 'react'
import './feature.css';
const Feature = ({title,text}) => {
  return (
    <div className='gpt_feature-container_feature'>
      <div className='gpt_feature-container_feature-title'>
        <h1>{title}</h1>
      </div>
      <div className='gpt_feature-container_feature-text'>
        <p>{text}</p>
      </div>
      
    </div>
  )
}

export default Feature
