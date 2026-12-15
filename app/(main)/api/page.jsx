"use client";

import React from 'react'
import { useState, useEffect } from 'react';

const page = () => {


    const [ideas, setIdeas] = useState("Loading...")
    const [ideasBody, setIdeasBody] = useState("Loading...")
    const [ideasContent, setIdeasContent] = useState("Loading...")
 

useEffect(()=>{
    fetch(process.env.NEXT_PUBLIC_URL).then(res => res.json()).then(data => {
        // console.log(data);
        setIdeas(data.message);
        setIdeasBody(data.timestamp);
        setIdeasContent(data.content);
    })
}, [])

  return (
    <main className='min-h-dvh bg-white overflow-hidden'>

      <div className='flex items-center justify-center flex-col gap-8 mt-10 top-0'>
        <h1 className='text-4xl font-black gap-8 max-md:text-xl max-md:text-center bg-green-800 p-2' style={{color: "azure"}}>{ideas}</h1>
        <p className='text-sm text-green-400 font-extrabold italic'>{ideasBody}</p>
        <p className='text-sm text-black font-extrabold italic'>{ideasContent}</p>
      </div>
      
    </main>
  )
}

export default page
