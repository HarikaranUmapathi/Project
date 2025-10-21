
import AmazonImage from '../assets/images/Amazon.png';
import India from '../assets/images/India.png';

import { FaMapMarkerAlt } from 'react-icons/fa';

import AmazonHeader2 from './AmazonHeader2';

export default function AmazonHeader1() {
  const All = ["All", "All Department", "Art and craft", "Books", "Babies"];
  const country = ["EN", "FR", "RU", "TA"];
  const Images=["Background1.png","Background3.png","Background3.png","Background4.png"]
  return (
    <div className='w-full'>
      <div className='bg-black w-full h-[80px] gap-8 flex  fit-content' >
        <div className=' p-4 hover:border-2  hover:border-white pl-3'>
          <img src={AmazonImage} alt="Amazon" className='h-[60px] w-[75px] pl-6' />
        </div>
        <div className='flex hover:border-2 m-2 hover:border-white fit-content'>
          <div className=" w-7 h-6 p-1 pb-3 mt-5 flex ">
            <FaMapMarkerAlt className='bg-black text-white text-3xl ' />
          </div>
          <div className='text-white  mt-4 pl-2 '>
            <h3 className='p-0 m-0 leading-none'>Deliver to</h3>
            <p className="p-0 m-0 leading-none">India</p>
          </div>
        </div>
        <div className='mt-5 mr-4  '>
          <select className='p-2 h-10 w-14 bg-gray-200 rounded-l'>
            {All.map((product, index) => (
              <option key={index}>{product}</option>
            ))}
          </select>
          <input type='text' placeholder="Search Amazon" className=' rounded-r w-[500px] p-2'></input>
        </div>
        <div className="flex items-center m-2">
          <img src={India} alt="India Flag" className="w-[30px] h-[30px] object-cover" />
          
          <select className="h-[30px] w-[70px] rounded text-sm ">
            {country.map((Country, id) => (
              <option key={id}>{Country}</option>
            ))}
          </select>
        </div >
        <div className='flex  flex-col text-1xl m-2 leading-5 pt-3 text-white'>
          <p> Hello,Sign in</p>
          <h3 className='text-2xl semi-bold flex'>Account&List
            <svg className="w-4 h-4 mt-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.25 7.5L10 12.25L14.75 7.5H5.25Z" />
          </svg></h3>
        </div>
        <div className=' text-white pt-3 m-2'>
          <p>Returns</p>
          <h1>&Orders</h1>
        </div>
        <div className='m-2 flex  text-white pt-3'>
          <svg width="44" height="44" viewBox="0 0 24 24 " className=" text-white pt-2 " fill="currentColor" xmlns="http://www.w3.org/2000/svg">
           <path d="M7 4V2H3v2H1v2h2l3.6 7.59-1.35 2.44C5.16 16.37 5 16.68 5 17c0 .55.45 1 1 1h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 14h7.45c.75 0 1.42-.41 1.75-1.03l3.58-6.49c.08-.14.12-.3.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 14c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
          </svg>
          <h1 className='mt-3 ml-2 text-xl'>Cart</h1>
        </div>
      </div>
      
    </div>
  )
}
