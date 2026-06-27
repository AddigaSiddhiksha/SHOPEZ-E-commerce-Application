import {assets} from '../assets/assets'
const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700'>
        <div>
            <img src={assets.exchange_icon} className='w-12 m-auto md-5' alt="Exchange Icon" />
            <p className='font-semibold'>Easy Exchange Policy</p>
            <p className='text-gray-400'>We offer hassle free exchange policy.</p>
        </div>
        <div>
            <img src={assets.quality_icon} className='w-12 m-auto md-5' alt="Quality Icon" />
            <p className='font-semibold'>7 Days Return Policy</p>
            <p className='text-gray-400'>We offer 7-day return policy.</p>
        </div>
        <div>
            <img src={assets.support_img} className='w-12 m-auto md-5' alt="Support Icon" />
            <p className='font-semibold'>24/7 Customer Support</p>
            <p className='text-gray-400'>Our support team is available round the clock.</p>
        </div>
    </div>
  )
}

export default OurPolicy