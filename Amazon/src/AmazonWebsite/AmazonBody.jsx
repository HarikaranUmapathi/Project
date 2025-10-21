import { useState } from 'react';
import Background1 from './AmazonPicters/BackgroundImg1.png';
import Background2 from './AmazonPicters/BackgroundImg2.png';
import Background3 from './AmazonPicters/BackgroundImg3.png';
import Background4 from './AmazonPicters/BackgroundImg4.png';
import { BiSkipPrevious, BiSkipNext } from 'react-icons/bi';

export default function AmazonBody() {
  const images = [Background1, Background2, Background3, Background4];
  const [index,setindex]=useState(0);
  function HandlePrev(){
    setindex((index)=>
      index===0?images.length-1:index-1
    );
  }

   function HandleNext(){
    setindex((index)=>index==images.length-1?0:index+1);
  }
  return (
    <div className="w-full h-screen overflow-hidden bg-opacity-75">
      <div className="relative w-full h-full">
        <img className="w-full h-full opacity-68" src={images[index]} alt={`images ${index}` }/>

        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-white/60 to-transparent pointer-events-none z-10"></div>


        <div className='absolute top-1/2 left-0 right-0 flex justify-between '>
          <button onClick={HandlePrev} className='bg-black/50 text-white p-3 rounded-full hover:bg-black'>
            <BiSkipPrevious size={32}/>
          </button>
          <button onClick={HandleNext} className='bg-black/50 text-white p-3 rounded-full hover:bg-black'>
            <BiSkipNext size={32}/>
          </button>
        </div>
      </div>
    </div>
  )
}