import Amazon1 from './AmazonPicters/Amazon1.png';
import { FaGlobe } from 'react-icons/fa';
import { FaRupeeSign } from 'react-icons/fa';
import India from '../assets/images/India.png';

export default function AmazonFooter() {
  return (
    <div className='pt-[58%] w-full'>
      <footer>
        <div className="bg-gray-700 h-[55px]">
            <h1 className="text-2xl flex p-2 justify-center">Back to top</h1>
        </div>
        <div className="bg-gray-950 gap-[50px] justify-between leading-7 text-white flex">
            <div className="border-2 m-5 p-5 border-green-600 bg-gradient-to-b from-pink  to-orange">
                <h1 className="text-2xl font-blod pb-3">Get to know us</h1>
                <p>Careers</p>
                <p>Blog</p>
                <p>About Amazon</p>
                <p>Investor Relations</p>
                <p>Amazon Devices</p>
                <p>Amazon Science</p>
            </div>
            <div className="border-2 m-5 p-5  border-green-600 bg-gradient-to-b from-pink  to-orange">
                <h1 className="text-2xl pb-3 font-blod">Make money with us </h1>
                <p>Sell Products on Amazon</p>
                <p>Sell on Amazon Bussiness</p>
                <p>Self publish with us </p>
                <p>Host an Amazon Hub</p>
                <p>Become an Affiliate </p>
                <p>Advertise your product</p>
            </div>
            <div className="border-2 m-5 p-5 border-green-600 bg-gradient-to-b from-pink  to-orange">
                <h1 className="text-2xl pb-3 font-blod">Amazon Payment Products</h1>
                <p>Amazon Business Card</p>
                <p>Shop with Points</p>
                <p>Reload Your Balance</p>
                <p>Amazon Currency Converter</p>
            </div>
            <div className="border-2 m-5 p-5 border-green-600 bg-gradient-to-b from-pink  to-orange">
                <h1 className="text-2xl pb-3 font-blod">Let Us Help You</h1>
                <p>Amazon and COVID-19</p>
                <p>Your Account</p>
                <p>Your Orders</p>
                <p>Shipping Rates & Policies</p>
                <p>Returns & Replacements</p>
                <p>Manage Your Content and Devices</p>
                <p>Help</p>
            </div>
        </div>
        <hr/>
        <div className='bg-gray-950 flex p-3   gap-5' >
            <div className='max-w-[35rem] w-full   mx-auto  justify-between flex'>
                      <div className='flex mt-3 justify-center'>
                          <img src={Amazon1} height="67" width="89" alt="HEllo" className='text-white' />
                      </div>
                      <div className='flex gap-2 border-2 h-[50px] w-[150px] justify-center rounded border-white'>
                          <FaGlobe className=' text-2xl text-white my-2' />
                          <select className='h-[30px] my-2 '> 
                              <option>Tamil</option>
                              <option>English</option>
                              <option>French</option>
                              <option>Japanese</option>
                          </select>
                      </div>
                      <div className='flex gap-2 border-2 h-[50px] w-[100px] rounded border-white justify-center '>
                          <FaRupeeSign className='text-white  text-1xl pt-1' />
                          <p className='text-white '>INR-Rupees</p>
                      </div>
                      <div className='flex gap-2 h-[50px]  justify-center w-[90px] rounded border-2 border-white'>
                          <img src={India} height="10" width="25" />
                          <h1 className='text-white pt-2'>India</h1>
                      </div>
                </div>

            </div>
        </footer>
    </div>
  )
}
