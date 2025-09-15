import React from 'react'
import './blog.css';
import Article from "../../components/article/Article";
import {blog01, blog02, blog03, blog04, blog05}from "./imports";
const Blog = () => {
  return (
    <div className='gpt_blog section_padding' id='blog'>
      <div className='gpt_blog-heading'>
        <h1 className='gradient_text'>
          A Lot Is Happening , We Are Blogging About It.
        </h1>

      </div>
      <div className='gpt_blog-container'>
        <div className='gpt_blog-container_groupA'>

         <Article imgUrl={blog01} date="sep 12,2025" title="Gpt-3 and Open AI is the future. Let us explore how it is?"/>

        </div>

        <div className='gpt_blog-container_groupB'>
         <Article imgUrl={blog02} date="sep 12,2025" title="Gpt-3 and Open AI is the future. Let us explore how it is?" />
         <Article imgUrl={blog03} date="sep 12,2025" title="Gpt-3 and Open AI is the future. Let us explore how it is?" />
         <Article imgUrl={blog04} date="sep 12,2025" title="Gpt-3 and Open AI is the future. Let us explore how it is?" />
         <Article imgUrl={blog05} date="sep 12,2025" title="Gpt-3 and Open AI is the future. Let us explore how it is?" />
        </div>
      </div>
    </div>
  )
}

export default Blog
