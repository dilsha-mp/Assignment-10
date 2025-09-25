import React from 'react'

const ProductCard = ({product}) => {
  return (
    <div className='border rounded-xl bg-white rounded-2xl p-4 card-shadow'>
      <img
        src={product.image}
        alt={product.name}
        className='w-full h-42 object-cover mb-4 rounded-xl'
      />
      <div className='flex flex-col w-full pl-2'>
        <h2 className='text-lg font-semibold text-gray-800 mb-1'>{product.name}</h2>
        <p className='text-sm text-gray-500 mb-2'>{product.category}</p>
        <p className='text-md font-bold text-green-600'>${product.price}</p>
      </div>
      <div>
        <button className=' bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 mt-3 cursor-pointer'>Add to Cart</button>
      </div>
    </div>
  )
}

export default ProductCard
