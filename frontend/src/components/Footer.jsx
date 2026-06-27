import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='my-10 mt-40'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 text-sm text-gray-600'>

        <div>
          <img src={assets.Shopezz} className='mb-5 w-32' alt="Logo" />
          <p className='w-full md:w-2/3 leading-relaxed'>
            Shopez is your premier destination for modern fashion, dedicated to delivering quality apparel, flawless fits, and elevated everyday designs.
          </p>
        </div>
        <div>
          <p className='text-xl font-medium mb-5 text-gray-800'>COMPANY</p>
          <ul className='flex flex-col gap-1.5'>
            <li><Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className='hover:text-black transition-colors'>Home</Link></li>
            <li><Link to="/about" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className='hover:text-black transition-colors'>About Us</Link></li>
            <li><Link to="/orders" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className='hover:text-black transition-colors'>Delivery</Link></li>
            <li><Link to="/about" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className='hover:text-black transition-colors'>Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <p className='text-xl font-medium mb-5 text-gray-800'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1'>
            <li>+1-414-456-0987</li>
            <li>contact@shopezz.com</li>
          </ul>
        </div>

      </div>
      <div>
        <hr className='mt-10 border-gray-300' />
        <p className='py-5 text-sm text-center text-gray-500'>
          Copyright 2026 @ Shopezz.com - All Rights Reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer