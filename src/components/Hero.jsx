   "use client"
import { useRouter } from 'next/navigation';
import React from 'react';

const Hero = () => {
    const Router = useRouter()
    const handleBtn =()=>{
        const password = prompt('Please enter your password')

        if(password === '1234'){
            Router.push('/dashboard')
        }

        alert('Button Clicked')
    }
    return (
     <div className='bg-linear-60 from-sky-100 to-sky-200 text-black p-3 rounded space-y-8 text-center'>
      <h2 className='text-5xl font-bold'>
        Welcome to our Story Sharing Platform
      </h2>
      <button onClick={handleBtn} className='btn bg-sky-500 px-4 py-6 cursor-pointer hover:bg-amber-200 text-white rounded '>Share Story</button>
    </div>
  );
};
export default Hero;