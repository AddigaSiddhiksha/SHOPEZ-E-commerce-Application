import { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import ProductItem from '../components/ProductItem';
import Title from '../components/Title'; 

const Collection = () => {
    const { products,search,showSearch } = useContext(ShopContext);
    const [showFilter, setShowFilter] = useState(false);
    const [filterProducts, setFilterProducts] = useState([]);
    const [category,setCategory] = useState([]);
    const [subCategory,setSubCategory] = useState([]);
    const [sortType,setSortType] = useState('relevent')
    const [maxPrice, setMaxPrice] = useState(500);

    const toggleCategory = (e) => {
        if(category.includes(e.target.value)) {
            setCategory(prev=> prev.filter(item => item !== e.target.value))
        }
        else{
            setCategory(prev => [...prev,e.target.value])
        }
    }
    const toggleSubCategory =(e) => {
        if(subCategory.includes(e.target.value)){
            setSubCategory(prev=> prev.filter(item => item !== e.target.value))
        }
        else{
            setSubCategory(prev => [...prev,e.target.value])
        }
    }

    const applyFilter = () => {
        let productsCopy = products.slice();

        if(showSearch && search){
            productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
        }

        if(category.length > 0) {
            productsCopy = productsCopy.filter(item => category.includes(item.category));
        }
        if(subCategory.length > 0){
            productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
        }

        // Apply price range filter
        productsCopy = productsCopy.filter(item => item.price <= maxPrice);

        switch(sortType){
            case 'low-high':
                setFilterProducts(productsCopy.sort((a,b)=>(a.price - b.price)));
                break;
            case 'high-low':
                setFilterProducts(productsCopy.sort((a,b)=>b.price - a.price));
                break;
            default:
                setFilterProducts(productsCopy);
                break;
        }
    }

    useEffect(()=>{
        applyFilter();
    },[products, category, subCategory, search, showSearch, sortType, maxPrice])


  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
        
        {/* Filter Options */}
        <div className='min-w-60'>
            <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>
              FILTERS
              <img className={`h-3 sm:hidden transition-transform ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="dropdown" />
            </p>
            
            {/* Category Filter Box */}
            <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
              <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
              <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
                  <p className='flex gap-2'>
                      <input className='w-3' type='checkbox' value={'Men'} onChange={toggleCategory}/> Men
                  </p>
                  <p className='flex gap-2'>
                      <input className='w-3' type='checkbox' value={'Women'} onChange={toggleCategory}/> Women
                  </p>
                  <p className='flex gap-2'>
                      <input className='w-3' type='checkbox' value={'Kids'} onChange={toggleCategory}/> Kids
                  </p>
              </div>
            </div>

            {/* Type Filter Box */}
            <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
              <p className='mb-3 text-sm font-medium'>TYPE</p>
              <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
                  <p className='flex gap-2'>
                      <input className='w-3' type='checkbox' value={'Topwear'} onChange={toggleSubCategory}/> Topwear
                  </p>
                  <p className='flex gap-2'>
                      <input className='w-3' type='checkbox' value={'Bottomwear'} onChange={toggleSubCategory}/> Bottomwear
                  </p>
                  <p className='flex gap-2'>
                      <input className='w-3' type='checkbox' value={'Winterwear'} onChange={toggleSubCategory}/> Winterwear
                  </p>
              </div>
            </div>

            {/* Price Filter Box */}
            <div className={`border border-gray-300 pl-5 pr-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
              <p className='mb-3 text-sm font-medium'>PRICE RANGE</p>
              <div className='flex flex-col gap-2 text-sm text-gray-700 font-light'>
                  <input 
                    type="range" 
                    min="0" 
                    max="500" 
                    value={maxPrice} 
                    onChange={(e) => setMaxPrice(Number(e.target.value))} 
                    className="w-full accent-black cursor-pointer" 
                  />
                  <div className="flex justify-between text-xs font-semibold mt-1">
                    <span>$0</span>
                    <span>Up to: ${maxPrice}</span>
                  </div>
              </div>
            </div>
        </div>

        {/* Right Side: Collections Grid Content */}
        <div className='flex-1'>
            <div className='flex justify-between text-base sm:text-2xl mb-4'>
                <Title text1={'ALL'} text2={'COLLECTIONS'}/>

                <select onChange={(e)=>setSortType(e.target.value)}className='border-2 border-gray-300 text-sm px-2'>
                    <option value="relevent">Sort by: Relevant</option> 
                    <option value="low-high">Sort by: Low to High</option>
                    <option value="high-low">Sort by: High to Low</option>
                </select>
            </div>

            {/* Products Display Grid */}
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
                {
                    filterProducts.map((item, index) => (
                        <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
                    ))
                }
            </div>
        </div>
    </div>
  )
}

export default Collection;